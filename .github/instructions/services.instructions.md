---
applyTo: "src/services/**/*.ts"
---

For service changes in BudgetManager (`src/services/`):

- Services own all side effects: `localStorage`, `fetch`, IndexedDB, `Notification`, device APIs.
- Keep services thin: delegate business logic to engines in `src/engine/`. Services handle I/O only.
- Always handle fetch errors: catch network failures and non-OK HTTP responses separately. Never let unhandled rejections propagate.
- Respect the offline-first model: queue writes when offline and flush on reconnect. Do not assume network availability.
- IndexedDB operations must be wrapped in error-handling. Upgrade `onupgradeneeded` must handle both fresh installs and upgrades from older schema versions.
- Auth tokens must not be stored in `localStorage` in plaintext beyond what is already present. Any new token storage should use `sessionStorage` or a short-lived in-memory store.
- Currency exchange rate fetches must validate response shape before use. Cache results with a timestamp. Check `isRatesFresh()` before fetching.
- Notification permission must be explicitly requested; never assume it is granted.
