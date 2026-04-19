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

## Repo Policy

- Do not commit `.vscode/mcp.json` unless the team explicitly wants shared repo-level MCP server definitions.
- Prefer documenting recommended MCP usage here unless the repository itself requires shared automation behavior.
- If you add repo-level MCP config later, mirror the rationale in this file.
