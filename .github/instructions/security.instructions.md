---
applyTo: "src/**/*.ts,src/templates/**/*.html,public/**/*"
---

For security-sensitive changes in BudgetManager:

- All user-supplied strings rendered into the DOM must pass through `sanitize()` from `src/utils/sanitize.ts`. Never use raw `innerHTML` with user data.
- Input validation: amounts capped at 10,000,000, strings at 200 characters, dates validated as ISO-8601. Use validators in `src/utils/validators.ts`.
- IDs must be generated with `crypto.randomUUID()` — never `Math.random()`, timestamp, or sequential counter.
- Invite codes and share tokens must use `crypto.randomUUID()` as an entropy source (slice and uppercase for display).
- CSP: the `<meta http-equiv="Content-Security-Policy">` in `index.html` must not be weakened. No `unsafe-eval`. `unsafe-inline` for styles is accepted.
- Do not log financial data to `console`. Use `console.warn` / `console.error` only for error conditions.
- `fetch` calls must validate response shape before use. Reject on non-OK status codes. Do not blindly trust API responses.
- Auth tokens in localStorage are a known limitation (documented in SECURITY.md). Do not add new token types to `localStorage` without documenting the risk.
- The OWASP Top 10 applies. Check for XSS, broken access control, and injection in all new form inputs and data rendering paths.
