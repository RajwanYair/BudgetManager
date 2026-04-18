# BudgetManager — Architecture (v0.1.0)

> Runtime entry: `src/main.ts` · Pure ESM · TypeScript strict · Vite 8

## Stack

| Decision | Choice | Rationale |
| --- | --- | --- |
| Build tool | Vite 8 | Fast, tree-shaking, proven in Wedding + FDB |
| Language | TypeScript 5.9 strict | Type safety from day 1 |
| Test | Vitest 4 + happy-dom | Vite-native |
| CSS | Vanilla CSS + @layer + tokens | No preprocessor |
| State | Proxy-based reactive store | Proven in Wedding |
| Backend | Google Sheets + Apps Script | $0 cost |
| Deploy | GitHub Pages | Consistent with all projects |

## Layer Overview

| Layer | Path | Responsibility |
| --- | --- | --- |
| Bootstrap | `src/main.ts` | App init, event wiring, section lifecycle |
| Core | `src/core/` | Store, events, i18n, nav, UI, DOM, config, constants |
| Sections | `src/sections/` | Feature modules with mount/unmount lifecycle |
| Engine | `src/engine/` | Budget logic, gamification, insights, forecasting |
| Services | `src/services/` | Auth, Sheets sync, currency |
| Utils | `src/utils/` | Pure helpers (sanitize, format, validate) |
| Templates | `src/templates/` | Lazy-loaded section HTML |
| Styles | `src/styles/` | @layer-ordered CSS (tokens → a11y) |

## Data Flow

```text
User Action → data-action → events.ts → section handler → store.ts (Proxy)
  → storeSubscribe → re-render UI
  → engine (budget recalc → gamification XP)
  → state.ts → localStorage persistence
  → sheets.ts → Google Sheets sync (future)
```

## Key Invariants

1. No `window.*` globals — explicit `import`/`export`
2. No `innerHTML` with unsanitized data
3. All inputs validated via `utils/validators.ts`
4. Zero runtime dependencies
5. 0 ESLint errors/warnings
6. Store is single source of truth — UI subscribes to slices
