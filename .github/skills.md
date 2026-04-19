# BudgetManager Skills

This repository does not use a formal checked-in skills runtime, but the following reusable capability playbooks are expected for humans and coding agents working here.

## TypeScript Feature Skill

- Start from the affected layer.
- Keep type safety intact instead of loosening compiler rules.
- Prefer explicit domain types over anonymous object shapes.
- Add or update unit tests in `tests/unit/` for behavior changes.

## UI Section Skill

- Keep rendering, event wiring, and DOM reads in `src/sections/`.
- Move reusable calculations into `src/engine/` or `src/utils/`.
- Avoid coupling unrelated sections together.

## Workflow Skill

- Use GitHub Actions features that are current and broadly supported: `run-name`, `workflow_dispatch`, `concurrency`, explicit `permissions`, job `timeout-minutes`, and reusable job structure when warranted.
- Prefer stable runner labels and intentional action versions.
- Assume GitHub runners do not have the local `MyScripts` parent workspace.

## Documentation Skill

- Keep docs command-accurate.
- Note when commands are green versus when they expose known repo debt.
- Use `.github/instructions/*.instructions.md` for path-scoped guidance.

## MCP Research Skill

- Use MCP where it shortens research or repository operations, not as a replacement for normal code reading.
- Favor GitHub MCP for GitHub artifacts and Fetch MCP for external docs.
- Keep repo-level MCP configuration optional unless the team explicitly wants it committed.
