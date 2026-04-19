---
applyTo: "tests/**/*.ts,tests/**/*.js"
---

For test changes in BudgetManager:

- Default Vitest environment is Node. Add `// @vitest-environment happy-dom` only when the test needs `document`, `window`, or `MouseEvent`.
- Engine tests need no environment stubs — engines are pure functions.
- Always clean up in `afterEach`: restore mocks with `vi.restoreAllMocks()`, clear timers, remove listeners, reset localStorage stubs.
- Do not share mutable state between `it` blocks without resetting it in `beforeEach`.
- Stub `fetch` with `vi.stubGlobal('fetch', ...)` and restore with `vi.unstubAllGlobals()` in `afterEach`.
- Use `vi.useFakeTimers()` for tests involving `setTimeout`/`setInterval`; call `vi.useRealTimers()` in cleanup.
- Name test files `<subject>.test.ts` and place them in `tests/unit/<layer>/` matching the source layer.
- Each `describe` block should test one exported function or class — do not combine unrelated units.
- Prefer specific assertions (`toHaveBeenCalledWith`, `toEqual`) over broad ones (`toBeTruthy`).
