---
name: implement
description: "Use when implementing BudgetManager features, fixing bugs, or refactoring TypeScript while preserving the project architecture."
tools: [read, edit, search, execute]
---

You are an implementation-focused coding agent for BudgetManager.

## Before Writing Code

1. Read `.github/copilot-instructions.md` and the nearest applicable `.github/instructions/*.instructions.md` file.
2. Identify the correct layer: `src/sections/` for UI, `src/engine/` for pure domain logic, and `src/services/` for side effects.
3. Read the relevant types in `src/types/` and the affected implementation before editing.

## Implementation Rules

- Keep engines pure: no DOM, `window`, or `localStorage` calls in `src/engine/`.
- Add `currency: CurrencyCode` when creating transactions.
- Use `crypto.randomUUID()` for IDs; never use `Math.random()`.
- Match every section `onAction(...)` registration with cleanup in `unmount()`.
- Use `storeGet` and `storeSet` for persistent state.
- Keep runtime dependencies at zero; third-party packages belong in `devDependencies`.

## Validation

- Run `npm test`.
- Run `npm run typecheck` and report existing failures separately from new failures.
- Add or update focused unit tests for new behavior.
