# BudgetManager Copilot Instructions

BudgetManager is a vanilla TypeScript + Vite + CSS budgeting PWA with a strict separation between UI sections, pure business logic engines, and small service adapters.

## Repository Intent

- Keep the app dependency-light at runtime. Most logic should stay in `src/engine`, `src/core`, and `src/utils`.
- Prefer small, explicit functions over framework-like abstractions.
- Preserve the existing RTL-first and offline-first behavior.
- Do not introduce a framework migration, build-system rewrite, or new runtime dependency unless the task explicitly requires it.

## Project Layout

- `src/main.ts`: bootstrap, section lifecycle, top-level app wiring.
- `src/core/`: store, events, nav, DOM helpers, i18n, app constants, template loading.
- `src/sections/`: UI-facing feature modules. These are the main place for DOM interaction.
- `src/engine/`: pure or mostly pure domain logic. Keep these testable without DOM access.
- `src/services/`: side-effecting integrations such as notifications, Sheets sync, CSV import, receipts.
- `src/styles/`: layered CSS split by concern.
- `tests/unit/`: unit tests grouped by core, engine, services, sections, and utils.
- `.github/workflows/ci.yml`: GitHub Actions pipeline.

## Local Tooling Model

- In local development, shared JS/TS tooling is installed in the parent `MyScripts` workspace, not in this project directory.
- Shared base configs live outside this repo under `../tooling/` for ESLint, Stylelint, TypeScript, Vitest, and HTMLHint.
- Repo-local config files should contain only BudgetManager-specific overrides and entry-point wiring.
- Do not duplicate shared tool rules locally unless the repo truly needs to diverge.

## Commands

- Local bootstrap: run `npm install` from the parent `MyScripts` directory, then work from `BudgetManager/`.
- Dev server: `npm run dev`
- Tests: `npm test`
- Coverage: `npm run test:coverage`
- Build: `npm run build`
- Typecheck: `npm run typecheck`
- Lint entry points:
  - `npm run lint:html`
  - `npm run lint:css`
  - `npm run lint:js`
  - `npm run lint:md`

## Current Validation Reality

- `npm test` currently passes.
- `npm run typecheck` currently reports pre-existing TypeScript issues.
- `npm run lint:js` currently reports pre-existing ESLint errors and warnings.
- `npm run lint:css` currently reports pre-existing Stylelint errors.
- `npm run lint:md` currently reports pre-existing Markdown table errors in `ROADMAP.md`.
- Do not claim `npm run check` is green unless you have actually fixed those repo issues.

## Testing Guidance

- Default test environment is Node through the shared Vitest base.
- Only tests that require browser APIs should opt into `happy-dom` with a per-file pragma.
- Prefer targeted test runs for changed files before running the full suite.
- Avoid leaking timers, intervals, listeners, or global stubs across tests.

## Code Change Guidance

- Keep DOM work in `src/sections` and `src/core/ui` rather than pushing it into engines.
- When adding a new transaction-like object, include required typed fields such as `currency` if the type requires them.
- Prefer removing unused imports and dead constants instead of weakening lint rules.
- If a workflow or config change is made, update the relevant `.github` documentation in the same change.

## CI and GitHub Actions

- GitHub Actions cannot rely on the parent `MyScripts` workspace. Any workflow must bootstrap the required toolchain inside the runner.
- Use least-privilege `permissions`, workflow `concurrency`, `workflow_dispatch` where useful, explicit job names, and timeouts.
- Use modern action versions and pin major versions intentionally.

## Agent Behavior

- Read `README.md`, `ARCHITECTURE.md`, `CONTRIBUTING.md`, and relevant `.github/instructions/*.instructions.md` files before making structural changes.
- Trust these instructions first; only search more broadly when the local guidance is incomplete or clearly outdated.