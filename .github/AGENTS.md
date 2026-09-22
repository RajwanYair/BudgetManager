# BudgetManager Agent Guide

This file is for repository-aware coding agents working in BudgetManager.

## Primary Goal

Implement the requested change with the smallest coherent diff that preserves the existing architecture and validation expectations.

## Specialized Agents

Seven purpose-built agents are defined in `.github/agents/`:

| Agent             | File                                                                         | Use When                                          |
| ----------------- | ---------------------------------------------------------------------------- | ------------------------------------------------- |
| `implement`       | [`.github/agents/implement.agent.md`](agents/implement.agent.md)             | Adding or changing features                       |
| `test-specialist` | [`.github/agents/test-specialist.agent.md`](agents/test-specialist.agent.md) | Writing or fixing tests                           |
| `reviewer`        | [`.github/agents/reviewer.agent.md`](agents/reviewer.agent.md)               | Reviewing a PR or diff                            |
| `docs-writer`     | [`.github/agents/docs-writer.agent.md`](agents/docs-writer.agent.md)         | Updating docs or instructions                     |
| `explorer`        | [`.github/agents/explorer.agent.md`](agents/explorer.agent.md)               | Mapping the codebase without changing it          |
| `ci-debugger`     | [`.github/agents/ci-debugger.agent.md`](agents/ci-debugger.agent.md)         | Diagnosing CI or build failures                   |
| `i18n-checker`    | [`.github/agents/i18n-checker.agent.md`](agents/i18n-checker.agent.md)       | Auditing translation parity and hardcoded strings |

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

- The repository intentionally checks in `.vscode/mcp.json`; keep it free of credentials and keep its rationale aligned with `.github/mcp-servers.md`.
- For repo-specific Copilot guidance, use `.github/copilot-instructions.md` and `.github/instructions/*.instructions.md`.
- GitHub MCP authentication must be verified through the signed-in VS Code account, not an unauthenticated HTTP probe.

## Stop Conditions

Stop and report instead of guessing when:

- a requested change conflicts with the repo’s shared-tooling layout,
- a GitHub workflow would depend on files unavailable in a standalone checkout,
- or a validation failure appears unrelated to the current change and would require broad repair.
