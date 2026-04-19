---
applyTo: "src/**/*.ts,tests/**/*.ts,*.ts"
excludeAgent: "explorer"
---

For TypeScript changes in BudgetManager:

- Keep UI logic in `src/sections` and pure domain logic in `src/engine` whenever practical.
- Respect strict typing. Prefer fixing the data shape instead of suppressing the type error.
- If a type requires `currency`, include it rather than weakening the type.
- Remove unused imports and dead constants instead of broadening lint exceptions.
- For tests, default to Node. Add `// @vitest-environment happy-dom` only when the file truly needs DOM APIs.
- Avoid timer leaks in tests. Clean up intervals, listeners, and long-lived globals.
- When changing shared tooling or config entry points, keep `package.json`, config files, and `.github` docs aligned.
- Use `crypto.randomUUID()` for all ID generation — never `Math.random()` or sequential integers.
- Call `offAction(...)` in `unmount()` for every `onAction(...)` registered in the same section.
- Zero runtime dependencies: all third-party packages belong in `devDependencies`.