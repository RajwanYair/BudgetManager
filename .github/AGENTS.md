# BudgetManager Agent Guide

This file is for repository-aware coding agents working in BudgetManager.

## Primary Goal

Implement the requested change with the smallest coherent diff that preserves the existing architecture and validation expectations.

## Specialized Agents

Seven purpose-built agents are defined in `.github/agents/`:

| Agent | File | Use When |
| --- | --- | --- |
| `implement` | `agents/implement.yml` | Adding or changing features |
| `test-specialist` | `agents/test-specialist.yml` | Writing or fixing tests |
| `reviewer` | `agents/reviewer.yml` | Reviewing a PR or diff |
| `docs-writer` | `agents/docs-writer.yml` | Updating docs or instructions |
| `explorer` | `agents/explorer.yml` | Mapping the codebase without changing it |
| `ci-debugger` | `agents/ci-debugger.yml` | Diagnosing CI or build failures |
| `i18n-checker` | `agents/i18n-checker.yml` | Auditing translation parity and hardcoded strings |

## Operating Rules

1. Read the repo-wide instructions in `.github/copilot-instructions.md` first.
2. Read the nearest applicable path-specific instruction file under `.github/instructions/` before editing.
3. Keep changes scoped. Avoid cleanup unrelated to the task unless it directly blocks the work.
4. Validate with the narrowest command set that proves the change.
5. If validation failures are pre-existing, report that clearly instead of silently broadening the task.

## Agent Playbooks

### Feature Work

- Inspect the affected layer first: `sections` for UI, `engine` for business logic, `services` for integrations.
- Add or update tests alongside behavior changes.
- Prefer extracting pure logic out of section modules when it makes testing simpler.

### Workflow Work

- Keep GitHub Actions permissions minimal.
- Add `workflow_dispatch` when manual reruns or diagnostics are useful.
- Add `concurrency` for long-running CI or deployments.
- Document any non-obvious workflow behavior in `.github/workflows/README.md`.

### Documentation Work

- Keep docs accurate to the current repo state, not an ideal future state.
- Call out known validation failures when they change contributor expectations.
- Use concrete paths and commands.

### MCP and Copilot Work

- Prefer documenting MCP server usage in `.github/mcp-servers.md` unless the task explicitly asks for checked-in `.vscode/mcp.json`.
- For repo-specific Copilot guidance, use `.github/copilot-instructions.md` and `.github/instructions/*.instructions.md`.

## Stop Conditions

Stop and report instead of guessing when:

- a requested change conflicts with the repo’s shared-tooling layout,
- a GitHub workflow would depend on files unavailable in a standalone checkout,
- or a validation failure appears unrelated to the current change and would require broad repair.
