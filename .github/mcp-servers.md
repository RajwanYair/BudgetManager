# MCP Servers For BudgetManager

This repository is prepared to work well with GitHub Copilot Agent mode and MCP-enabled chat clients.

## Current Platform Guidance

- GitHub documents MCP support for Copilot Chat in Visual Studio Code 1.99 and later.
- MCP servers can be configured either per repository in `.vscode/mcp.json` or per user in VS Code `settings.json`.
- Use only one location per server to avoid conflicts.
- MCP servers can be added through the GitHub MCP Registry or configured manually.

## Recommended Servers

### GitHub MCP Server

Use for:

- pull requests,
- issues,
- workflow runs,
- repository metadata,
- release and branch context.

Best when the task depends on GitHub state that is not present in the local checkout.

### Fetch MCP Server

Use for:

- GitHub Docs,
- Vite, TypeScript, ESLint, Vitest, and Stylelint documentation,
- standards and specification pages.

Manual example from current GitHub Docs guidance:

```json
{
  "servers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    }
  }
}
```

## Recommended Toolsets

- `repo-governance`: GitHub MCP tools for issues, PRs, checks, and workflow status.
- `docs-research`: Fetch MCP tools for external documentation lookup.
- `release-ops`: GitHub MCP tools focused on Actions, releases, and deployments.

## Checked-In Repository Configuration

The repository intentionally commits [.vscode/mcp.json](../.vscode/mcp.json) so every contributor receives the same server definitions:

- `github` uses the GitHub-hosted MCP endpoint and the signed-in GitHub account from VS Code.
- `fetch` uses `uvx mcp-server-fetch`, which installs and runs the current Fetch MCP package through `uv`.

Do not put a GitHub token, password, or other credential in `.vscode/mcp.json`. An unauthenticated direct HTTP probe of the GitHub endpoint is expected to fail; verify the GitHub server from Agent mode after signing in to GitHub in VS Code.

Run `npm ci` before using repository tooling. On Windows, the interactive setup helper at [scripts/setup-vscode-copilot.ps1](../scripts/setup-vscode-copilot.ps1) can install the recommended extensions, guide sign-in, and verify `uvx mcp-server-fetch` without receiving credentials.
