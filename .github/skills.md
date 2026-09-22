# BudgetManager Skills

Reusable playbooks for humans and coding agents working in BudgetManager.

## Executable Skills (`.github/skills/`)

Five skill scripts are available for common validation tasks:

| Skill           | Script                     | What it does                                                  |
| --------------- | -------------------------- | ------------------------------------------------------------- |
| `pwa-audit`     | `skills/pwa-audit.mjs`     | Runs Lighthouse PWA audit via lighthouserc.json               |
| `bundle-size`   | `skills/bundle-size.mjs`   | Builds and reports gzip size of main JS chunk                 |
| `i18n-parity`   | `skills/i18n-parity.mjs`   | Alias for `scripts/check-i18n-parity.mjs` with colored output |
| `a11y-check`    | `skills/a11y-check.mjs`    | Runs axe-core accessibility scan against the dev server       |
| `security-scan` | `skills/security-scan.mjs` | Runs `npm audit` and reports high/critical vulnerabilities    |

Run any skill with: `node .github/skills/<name>.mjs`

## Agent Playbooks

### TypeScript Feature Skill

- Start from the affected layer.
- Keep type safety intact instead of loosening compiler rules.
- Prefer explicit domain types over anonymous object shapes.
- Add or update unit tests in `tests/unit/` for behavior changes.

### UI Section Skill

- Keep rendering, event wiring, and DOM reads in `src/sections/`.
- Move reusable calculations into `src/engine/` or `src/utils/`.
- Avoid coupling unrelated sections together.
- Register `offAction(...)` in `unmount()` for every `onAction(...)`.

### Workflow Skill

- Use GitHub Actions features that are current and broadly supported: `run-name`, `workflow_dispatch`, `concurrency`, explicit `permissions`, job `timeout-minutes`.
- Use `ubuntu-24.04` as the runner label — not `ubuntu-latest`.
- Treat the repository as standalone; GitHub runners do not have any parent workspace.
- Install the committed dependency graph with `npm ci`.

### Documentation Skill

- Keep docs command-accurate.
- Note when commands are green versus when they expose known repo debt.
- Use `.github/instructions/*.instructions.md` for path-scoped guidance.

### MCP Research Skill

- Use MCP where it shortens research or repository operations, not as a replacement for normal code reading.
- Favor GitHub MCP for GitHub artifacts and Fetch MCP for external docs.
- MCP configuration is in `.vscode/mcp.json`.
