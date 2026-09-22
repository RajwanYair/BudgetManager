[CmdletBinding()]
param(
    [switch]$NoElevation,
    [switch]$SkipExtensions,
    [switch]$SkipRepositorySettings
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$script:Failures = [System.Collections.Generic.List[string]]::new()
$script:RepoRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path

function Add-Failure {
    param([string]$Message)

    $script:Failures.Add($Message)
    Write-Host "  [FAIL] $Message" -ForegroundColor Red
}

function Write-Section {
    param([string]$Title)

    Write-Host "`n== $Title ==" -ForegroundColor Cyan
}

function Confirm-Choice {
    param([string]$Prompt)

    $answer = Read-Host "$Prompt [y/N]"
    return @('y', 'yes') -contains $answer.Trim().ToLowerInvariant()
}

function Find-Executable {
    param(
        [string]$Name,
        [string[]]$Candidates = @()
    )

    $command = Get-Command -Name $Name -CommandType Application -ErrorAction SilentlyContinue |
        Select-Object -First 1
    if ($null -ne $command) {
        if (-not [string]::IsNullOrWhiteSpace($command.Source)) {
            return $command.Source
        }
        return $command.Path
    }

    foreach ($candidate in $Candidates) {
        if (-not [string]::IsNullOrWhiteSpace($candidate) -and (Test-Path -LiteralPath $candidate)) {
            return $candidate
        }
    }

    return $null
}

function Refresh-ProcessPath {
    $machinePath = [Environment]::GetEnvironmentVariable('Path', 'Machine')
    $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
    $env:Path = "$machinePath;$userPath"
}

function Invoke-Required {
    param(
        [string]$FilePath,
        [string[]]$Arguments = @()
    )

    & $FilePath @Arguments
    if ($LASTEXITCODE -ne 0) {
        throw "Command failed with exit code ${LASTEXITCODE}: $FilePath $($Arguments -join ' ')"
    }
}

function Invoke-Optional {
    param(
        [string]$FilePath,
        [string[]]$Arguments = @(),
        [string]$FailureMessage
    )

    try {
        & $FilePath @Arguments
        if ($LASTEXITCODE -ne 0) {
            throw "exit code $LASTEXITCODE"
        }
        return $true
    }
    catch {
        Write-Host "  [WARN] $FailureMessage ($($_.Exception.Message))" -ForegroundColor Yellow
        return $false
    }
}

function Test-IsAdministrator {
    $identity = [Security.Principal.WindowsIdentity]::GetCurrent()
    $principal = [Security.Principal.WindowsPrincipal]::new($identity)
    return $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

function Get-CodeCandidates {
    $candidates = [System.Collections.Generic.List[string]]::new()
    if ($env:LOCALAPPDATA) {
        $candidates.Add((Join-Path $env:LOCALAPPDATA 'Programs\Microsoft VS Code\bin\code.cmd'))
    }
    if ($env:ProgramFiles) {
        $candidates.Add((Join-Path $env:ProgramFiles 'Microsoft VS Code\bin\code.cmd'))
    }
    if (${env:ProgramFiles(x86)}) {
        $candidates.Add((Join-Path ${env:ProgramFiles(x86)} 'Microsoft VS Code\bin\code.cmd'))
    }
    return $candidates.ToArray()
}

function Get-UvCandidates {
    param([ValidateSet('uv', 'uvx')][string]$Name)

    $candidates = [System.Collections.Generic.List[string]]::new()
    if ($env:USERPROFILE) {
        $candidates.Add((Join-Path $env:USERPROFILE ".local\bin\$Name.exe"))
    }
    if ($env:LOCALAPPDATA) {
        $candidates.Add((Join-Path $env:LOCALAPPDATA "uv\$Name.exe"))
    }
    return $candidates.ToArray()
}

if (-not $NoElevation -and -not (Test-IsAdministrator)) {
    Write-Host 'Administrator permission is required for prerequisite installation.' -ForegroundColor Yellow
    $hostPath = (Get-Process -Id $PID).Path
    if ([string]::IsNullOrWhiteSpace($hostPath)) {
        $hostCommand = Get-Command pwsh, powershell -CommandType Application -ErrorAction SilentlyContinue |
            Select-Object -First 1
        if ($null -eq $hostCommand) {
            throw 'Could not locate PowerShell to request elevation.'
        }
        $hostPath = $hostCommand.Source
    }

    $forwardedArguments = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', $PSCommandPath, '-NoElevation')
    if ($SkipExtensions) {
        $forwardedArguments += '-SkipExtensions'
    }
    if ($SkipRepositorySettings) {
        $forwardedArguments += '-SkipRepositorySettings'
    }

    $elevatedProcess = Start-Process -FilePath $hostPath -ArgumentList $forwardedArguments -WorkingDirectory $script:RepoRoot -Verb RunAs -Wait -PassThru
    exit $elevatedProcess.ExitCode
}

Write-Host 'BudgetManager VS Code and GitHub Copilot setup' -ForegroundColor Green
Write-Host "Repository: $script:RepoRoot"
Write-Host 'This script never reads, stores, or transmits passwords, tokens, or recovery codes.'

Write-Section 'Repository prerequisites'
$node = Find-Executable 'node'
$npm = Find-Executable 'npm'
$gh = Find-Executable 'gh'
$winget = Find-Executable 'winget'

if ($null -eq $node) {
    Add-Failure 'Node.js was not found. Install Node.js 22 or newer and rerun this script.'
}
else {
    $nodeVersion = (& $node '--version' | Select-Object -First 1).ToString().Trim()
    Write-Host "  Node.js: $nodeVersion"
    if ($nodeVersion -notmatch '^v(\d+)') {
        Add-Failure 'Could not determine the Node.js major version.'
    }
    elseif ([int]$Matches[1] -lt 22) {
        Add-Failure 'Node.js 22 or newer is required.'
    }
}

if ($null -eq $npm) {
    Add-Failure 'npm was not found.'
}
else {
    Write-Host "  npm: $((& $npm '--version' | Select-Object -First 1).ToString().Trim())"
    if (Confirm-Choice 'Install repository dependencies with npm ci now?') {
        if (-not (Invoke-Optional $npm @('ci') 'Repository dependency installation failed')) {
            Add-Failure 'npm ci did not complete successfully.'
        }
    }
}

if ($null -eq $winget) {
    Write-Host '  winget: not found; automatic installation of missing tools may be unavailable.' -ForegroundColor Yellow
}
else {
    Write-Host '  winget: available'
}

Write-Section 'VS Code extensions'
$code = Find-Executable 'code' (Get-CodeCandidates)
if ($null -eq $code -and $null -ne $winget -and (Confirm-Choice 'Install Visual Studio Code with winget?')) {
    Invoke-Optional $winget @('install', '--id', 'Microsoft.VisualStudioCode', '--exact', '--accept-source-agreements', '--accept-package-agreements') 'Visual Studio Code installation failed'
    Refresh-ProcessPath
    $code = Find-Executable 'code' (Get-CodeCandidates)
}

if ($SkipExtensions) {
    Write-Host '  Extension installation skipped by parameter.' -ForegroundColor Yellow
}
elseif ($null -eq $code) {
    Add-Failure 'The VS Code CLI was not found. Install VS Code and ensure its command-line launcher is available.'
}
else {
    $extensions = @(
        'GitHub.copilot',
        'GitHub.copilot-chat',
        'GitHub.vscode-pull-request-github'
    )
    foreach ($extension in $extensions) {
        Write-Host "  Installing or updating $extension"
        $extensionOutput = (& $code '--install-extension' $extension '--force' 2>&1 | Out-String)
        $extensionExitCode = $LASTEXITCODE
        if ($extensionOutput) {
            Write-Host $extensionOutput.Trim()
        }
        $builtInCopilotChat = $extensionOutput -match 'built-in extension' -and
            $extensionOutput -match 'cannot be downgraded'
        if ($builtInCopilotChat) {
            Write-Host '  Copilot Chat is already provided by this VS Code build.' -ForegroundColor Green
            continue
        }
        if ($extensionExitCode -ne 0) {
            Add-Failure "VS Code extension failed: $extension"
        }
    }
}

Write-Section 'GitHub authentication'
if ($null -eq $gh) {
    Add-Failure 'GitHub CLI (gh) was not found. Install it from https://cli.github.com/ and rerun this script.'
}
else {
    & $gh 'auth' 'status' '--hostname' 'github.com' 2>&1
    $authenticated = $LASTEXITCODE -eq 0
    if (-not $authenticated) {
        if (Confirm-Choice 'Run GitHub CLI browser sign-in now?') {
            Invoke-Required $gh @('auth', 'login', '--hostname', 'github.com', '--git-protocol', 'https', '--web')
            & $gh 'auth' 'status' '--hostname' 'github.com' 2>&1
            $authenticated = $LASTEXITCODE -eq 0
        }
    }

    if (-not $authenticated) {
        Add-Failure 'GitHub CLI is not authenticated.'
    }
    elseif (Confirm-Choice 'Refresh GitHub CLI permissions for repository and workflow operations?') {
        if (-not (Invoke-Optional $gh @('auth', 'refresh', '--hostname', 'github.com', '--scopes', 'repo,workflow') 'GitHub CLI permission refresh failed')) {
            Add-Failure 'GitHub CLI permissions were not refreshed.'
        }
    }
}

Write-Section 'uv and Fetch MCP'
$uv = Find-Executable 'uv' (Get-UvCandidates 'uv')
$uvx = Find-Executable 'uvx' (Get-UvCandidates 'uvx')
if ($null -ne $winget -and (Confirm-Choice 'Install or update uv with winget?')) {
    $uvCommand = if ($null -eq $uv) { 'install' } else { 'upgrade' }
    Invoke-Optional $winget @($uvCommand, '--id', 'astral-sh.uv', '--exact', '--accept-source-agreements', '--accept-package-agreements') 'uv installation/update failed'
    Refresh-ProcessPath
    $uv = Find-Executable 'uv' (Get-UvCandidates 'uv')
    $uvx = Find-Executable 'uvx' (Get-UvCandidates 'uvx')
}

if ($null -eq $uv) {
    Add-Failure 'uv was not found. Install uv and rerun this script.'
}
else {
    Write-Host "  uv: $((& $uv '--version' | Select-Object -First 1).ToString().Trim())"
}

if ($null -eq $uvx) {
    Add-Failure 'uvx was not found. Install uv and rerun this script.'
}
else {
    Write-Host "  uvx: $((& $uvx '--version' | Select-Object -First 1).ToString().Trim())"
    if (-not (Invoke-Optional $uvx @('mcp-server-fetch', '--help') 'Fetch MCP package verification failed')) {
        Add-Failure 'The Fetch MCP server could not be resolved by uvx.'
    }
}

$mcpPath = Join-Path $script:RepoRoot '.vscode\mcp.json'
if (-not (Test-Path -LiteralPath $mcpPath)) {
    Add-Failure 'Missing .vscode/mcp.json.'
}
else {
    try {
        $mcp = Get-Content -LiteralPath $mcpPath -Raw | ConvertFrom-Json
        if ($null -eq $mcp.servers) {
            throw 'servers object is missing'
        }
        $serverNames = @($mcp.servers.PSObject.Properties | ForEach-Object { $_.Name })
        if ($serverNames -notcontains 'github') {
            throw 'github server is missing'
        }
        if ($serverNames -notcontains 'fetch' -or $mcp.servers.fetch.command -ne 'uvx') {
            throw 'fetch server must use uvx'
        }
        Write-Host '  .vscode/mcp.json: valid GitHub and Fetch server definitions'
        Write-Host '  Verify GitHub MCP from VS Code Agent mode after completing the VS Code account sign-in.' -ForegroundColor Yellow
    }
    catch {
        Add-Failure ".vscode/mcp.json validation failed: $($_.Exception.Message)"
    }
}

Write-Section 'VS Code account sign-in'
if ($null -ne $code) {
    Write-Host 'In VS Code, use the Accounts menu to sign in with GitHub, then open Copilot Chat and Agent mode.'
    Write-Host 'Do not paste a token into settings or .vscode/mcp.json.'
    if (Confirm-Choice 'Open this repository in VS Code now?') {
        Start-Process -FilePath $code -ArgumentList @('--reuse-window', $script:RepoRoot)
    }
    [void](Read-Host 'After completing the VS Code sign-in, press Enter to continue')
}

Write-Section 'Optional repository settings'
if ($SkipRepositorySettings) {
    Write-Host 'Repository settings skipped by parameter.' -ForegroundColor Yellow
}
elseif ($null -ne $gh -and $authenticated) {
    $repository = (& $gh 'repo' 'view' '--json' 'nameWithOwner' '--jq' '.nameWithOwner' 2>$null | Select-Object -First 1).ToString().Trim()
    if ([string]::IsNullOrWhiteSpace($repository)) {
        Write-Host '  Could not identify the GitHub repository; optional settings were skipped.' -ForegroundColor Yellow
    }
    else {
        if (Confirm-Choice 'Set GitHub Actions default workflow permissions to read-only?') {
            if (-not (Invoke-Optional $gh @('api', '--method', 'PUT', "repos/$repository/actions/permissions/workflow", '-f', 'default_workflow_permissions=read', '-F', 'can_approve_pull_request_reviews=false') 'GitHub Actions permission update failed')) {
                Add-Failure 'Repository Actions permissions were not updated.'
            }
        }
        if (Confirm-Choice 'Enable the release.yml and codeql.yml workflows?') {
            foreach ($workflow in @('release.yml', 'codeql.yml')) {
                if (-not (Invoke-Optional $gh @('workflow', 'enable', $workflow, '--repo', $repository) "Could not enable $workflow")) {
                    Add-Failure "Workflow was not enabled: $workflow"
                }
            }
        }
    }
}
else {
    Write-Host '  GitHub CLI authentication is required before repository settings can be applied.' -ForegroundColor Yellow
}

Write-Section 'Next checks'
Write-Host 'Run npm ci, npm run typecheck, npm test, and npm run build from the repository root.'
Write-Host 'Push the workflow changes before judging the remote release or CodeQL run; this script does not create commits or push code.'

if ($script:Failures.Count -gt 0) {
    Write-Host "`nSetup completed with $($script:Failures.Count) issue(s)." -ForegroundColor Yellow
    exit 1
}

Write-Host "`nSetup checks completed successfully." -ForegroundColor Green
exit 0
