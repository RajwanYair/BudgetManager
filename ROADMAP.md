# BudgetManager — Roadmap

> Best-in-class gamified budget manager for students & young adults
> Vanilla TypeScript · Vite · Offline-first PWA · Hebrew RTL · Zero Runtime Deps

---

## 1. Product Vision

BudgetManager is a **free, privacy-first, gamified budget tracker** built for people who have never managed money before — high-school students, university students, and first-job young adults.

The app must feel **fun, not boring**. It teaches budgeting through doing, not lecturing. It works on a phone in under 2 seconds, offline on a bus, and costs exactly $0 to run.

### 1.1 Target Audience

| Persona | Age | Core Needs |
| --- | --- | --- |
| High-school student | 14–18 | Allowance tracking, savings goals, spending awareness |
| University student | 18–25 | Income/expense split, rent + tuition budgets, shared expenses |
| First-job newbie | 22–30 | Salary budgeting, emergency fund, debt tracking basics |

### 1.2 Product Differentiators

1. **Gamification-first** — XP, levels, streaks, 31+ achievements, weekly challenges, confetti ceremonies
2. **Zero-jargon UI** — Plain language, emoji categories, drag-and-drop budgets
3. **Instant onboarding** — Usable in < 30 seconds with zero signup
4. **Hebrew RTL-first** — Native Hebrew experience with English lazy-loaded
5. **Offline-first PWA** — Full functionality without internet; sync when connected
6. **$0 cost** — GitHub Pages + Google Sheets + Apps Script, no paid services
7. **Social-ready** — Share savings goals, split expenses with friends via QR/link
8. **Privacy-first** — No bank linking, no ads, no tracking, data stays on-device until user opts into sync
9. **Open-source** — MIT licensed, community-driven

---

## 2. Competitive Landscape

### 2.1 Top-Class Budget App Comparison

| Feature | **BudgetManager** | **YNAB** | **Monarch Money** | **Actual Budget** | **Goodbudget** | **Firefly III** | **PocketGuard** | **Copilot Money** |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **Price** | Free forever | $100/yr | $100/yr | Free (self-host) | Freemium ($80/yr) | Free (self-host) | Freemium ($35/yr) | $70/yr |
| **Open source** | ✅ MIT | ❌ | ❌ | ✅ MIT | ❌ | ✅ AGPL | ❌ | ❌ |
| **Platform** | PWA (any browser) | Web + iOS + Android | Web + iOS + Android | Web + Desktop + Mobile | Web + iOS + Android | Web (self-hosted) | Web + iOS + Android + Watch | iOS + Mac only |
| **Offline-first** | ✅ Full | ✅ Mobile only | ❌ | ✅ Local-first | Partial (paid) | ❌ | ❌ | ❌ |
| **Bank sync** | ❌ (manual + CSV) | ✅ 12,000+ banks | ✅ Plaid | ✅ GoCardless/SimpleFIN | ✅ (paid tier) | ✅ (via importer) | ✅ Plaid | ✅ Plaid |
| **Zero-based budgeting** | ✅ 50/30/20 + envelopes | ✅ Core methodology | ✅ Flex + category | ✅ Envelope-based | ✅ Envelope | ✅ | ❌ | ❌ |
| **Gamification** | ✅ XP, levels, streaks, 31 achievements | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ |
| **Hebrew RTL** | ✅ Native | ❌ | ❌ | Community translation | ❌ | Partial | ❌ | ❌ |
| **Multi-currency** | ✅ 10 currencies | ✅ | ✅ | ✅ | ❌ | ✅ | ✅ | ✅ |
| **Split expenses** | ✅ Built-in | ❌ | ❌ | ❌ | ✅ Shared budgets | ❌ | ❌ | ❌ |
| **Family/group** | ✅ Roles + limits | ✅ YNAB Together (6) | ✅ 2 users | ❌ | ✅ 5 devices | ✅ Multi-user | ❌ | ❌ |
| **Recurring transactions** | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ Rules engine | ✅ | ✅ Auto-detected |
| **AI insights** | Heuristic | ❌ | ✅ AI assistant | ❌ | ❌ | ❌ | ✅ Pace alerts | ✅ AI categorization |
| **Investment tracking** | ❌ | ❌ | ✅ | ❌ | ❌ | ❌ | ✅ | ✅ |
| **Receipt capture** | ✅ Camera + IDB | ❌ | ✅ | ❌ | ❌ | ✅ | ✅ | ✅ |
| **Reports / charts** | ✅ CSS/SVG charts | ✅ Net worth, spending | ✅ Customizable | ✅ | ✅ | ✅ Advanced reports | ✅ | ✅ Cash flow |
| **Debt management** | ✅ Basic tracking | ✅ Loan simulator | ✅ | ❌ | ✅ | ❌ | ✅ Payoff plan | ❌ |
| **Self-hosting** | N/A (static) | ❌ | ❌ | ✅ Docker | ❌ | ✅ Docker | ❌ | ❌ |
| **Runtime deps** | 0 | Heavy (React etc.) | Heavy (React etc.) | Heavy (React + loot-core) | Heavy | Heavy (Laravel/PHP) | Heavy | Heavy (Swift) |
| **Backend** | Google Sheets | Proprietary cloud | Proprietary cloud | SQLite local-first | Proprietary cloud | MySQL/PostgreSQL | Proprietary cloud | Proprietary cloud |
| **Tech stack** | Vanilla TS + Vite + CSS | React + Ruby/Ember | React | React + TypeScript + SQLite | Unknown | Laravel PHP | Unknown | Swift/SwiftUI |

### 2.2 Methods Harvested from Competitors

| Method | Source App | How We Adopt It |
| --- | --- | --- |
| **Zero-based budgeting methodology** (4 rules: give every dollar a job, embrace true expenses, roll with punches, age your money) | YNAB | Implement as interactive onboarding tutorial + in-app educational tips |
| **Flex budgeting** (3-bucket: fixed, non-monthly, flexible) | Monarch Money | Add as alternative budgeting mode alongside existing envelope/50-30-20 |
| **Loan payoff simulator** | YNAB | Enhance debt-engine with amortization calculator + "extra payment" what-if scenarios |
| **AI-powered auto-categorization** | Copilot Money, Monarch | Implement on-device ML via WebNN/ONNX for transaction categorization |
| **Pace alerts** ("spending too fast for this point in the month") | PocketGuard | Add to notification-scheduler: burn-rate vs. remaining budget days |
| **Subscription manager with cancel reminders** | PocketGuard, Copilot | Already have recurring engine — add subscription cost optimization suggestions |
| **Net worth tracking** | YNAB, Monarch, PocketGuard | Add a lightweight net-worth section: assets (savings, investments) minus liabilities (debts) |
| **Weekly spending recap** | Monarch Money | Add automated weekly notification digest with key metrics |
| **Shared savings goals** | Monarch Money, Honeydue | Extend goal system: invite friends to contribute to a shared goal |
| **Local-first CRDT sync** | Actual Budget | Replace Google Sheets with CRDT-based local-first sync for conflict-free multi-device |
| **Advanced rule engine** (auto-categorize by pattern) | Firefly III | Add user-definable rules: "if note contains 'uber' → category: Transport" |
| **Import from other budget apps** | Actual Budget | Add YNAB/Actual/Firefly III/Goodbudget import wizards |
| **Partner collaboration** | Honeydue | Enhance family mode: partner notifications, shared spending visibility, emoji reactions |

### 2.3 Our Unique Edge

No competitor combines: **(a)** Hebrew RTL-first, **(b)** gamified with XP/levels/achievements, **(c)** zero-cost hosted, **(d)** designed for teens, **(e)** zero-signup, **(f)** PWA offline-first, **(g)** zero runtime dependencies, **(h)** open-source — **all at once**.

---

## 3. Architecture Deep-Dive & Decision Audit

### 3.1 Current Stack Decisions

| Decision | Current Choice | Status | Verdict |
| --- | --- | --- | --- |
| Build tool | Vite 8 | ✅ Keep | Best-in-class for vanilla TS. Fast HMR, tree-shaking, native ESM. |
| Language | TypeScript 5.9 strict | ✅ Keep | Type safety from day 1. Upgrade to 6.x when stable. |
| Test framework | Vitest 4 + happy-dom | ✅ Keep | Vite-native, fast, compatible. |
| E2E | Playwright (planned) | ⚠️ Not implemented | Implement in v2 sprint. |
| Lint | ESLint 10 flat config | ✅ Keep | Modern flat config, type-aware. |
| CSS | Vanilla CSS + @layer + tokens | ✅ Keep | Zero-dep, modern, excellent performance. |
| State management | Proxy-based reactive store | ⚠️ Needs improvement | Works for top-level, but **no deep reactivity, no batching, no middleware**. See §3.2. |
| Backend | Google Sheets + Apps Script | ⚠️ Needs replacement path | Creative $0 solution but severely limited. See §3.3. |
| Deployment | GitHub Pages | ✅ Keep | Free, reliable, integrated with CI. |
| Module format | Pure ESM | ✅ Keep | Modern, tree-shakeable. |
| npm model | Parent MyScripts/ shared devDeps | ✅ Keep | Consistent across workspace projects. |
| Navigation | Hash-based router | ⚠️ Needs improvement | No route params, no guards, no 404, no scroll restoration. See §3.4. |
| Event system | data-action delegation | ⚠️ Needs improvement | Only handles clicks, handlers never unregistered. See §3.5. |
| i18n | JSON flat map + data-i18n | ⚠️ Needs improvement | No interpolation, no pluralization, hardcoded Hebrew in engines. See §3.6. |
| ID generation | Mixed uid() + crypto.randomUUID() | ❌ Fix | Inconsistent. Standardize on `crypto.randomUUID()`. |
| Service Worker | Manual, minimal caching | ❌ Rewrite | Only caches 3 URLs, no cache busting, no background sync. See §3.7. |
| Auth | Stub (no real OAuth) | ❌ Implement | Just localStorage user ID. Need real Google OAuth flow. |

### 3.2 State Management — Decision Reopened

**Current:** Single `Proxy`-based store where only top-level property reassignment triggers listeners.

**Problems found:**

- Array/object mutations (`push`, property set) are invisible to subscribers
- No batching: rapid `storeSet` calls fire N separate re-renders
- No middleware/devtools: no time-travel, no action logging, no undo
- Sections do full `innerHTML` replacement on every store change — expensive

**Options considered:**

| Option | Pros | Cons | Verdict |
| --- | --- | --- | --- |
| Deep Proxy (recursive) | Full reactivity, no API change | Complex, edge cases with arrays, perf overhead | ❌ Over-engineering |
| Immer-style immutable updates | Structural sharing, easy equality checks | Runtime dependency (or custom impl) | ❌ Adds dependency |
| Signal-based (custom) | Fine-grained reactivity, auto-batching, composable | Requires store API rewrite | ✅ **Best fit** |
| Keep current + explicit `storeSet` | Zero migration cost | Doesn't solve the problems | ❌ Insufficient |

**Decision:** Migrate to a **custom signal-based store** (zero deps, ~200 LOC) modeled after Preact Signals / Solid.js patterns. Each piece of state becomes a `Signal<T>` with fine-grained subscriptions. Computed signals derive values automatically. Batched updates via `batch()`. This enables:

- Fine-grained UI updates (only re-render changed parts, not full innerHTML)
- Automatic dependency tracking
- Built-in batching
- Middleware hooks (logging, persistence, undo)

### 3.3 Backend — Decision Reopened

**Current:** Google Sheets via Apps Script Web App.

**Problems found:**

- 10M cells/spreadsheet hard limit, 6 min execution timeout, 20K calls/day quota
- No conflict resolution — last write wins
- No real-time sync — polling or manual refresh
- Auth is stub — no actual OAuth flow implemented
- Write throughput bottleneck for active users

**Migration path:**

| Phase | Backend | Cost | Capability |
| --- | --- | --- | --- |
| v1.x (current) | Google Sheets + Apps Script | $0 | Basic CRUD, offline queue, single-device primary |
| v2.x | Cloudflare Workers + D1 (SQLite) | $0–5/mo (free tier generous) | Real REST API, proper auth, conflict resolution, 10ms latency |
| v3.x | Cloudflare Workers + D1 + Durable Objects | $5–10/mo | Real-time collaborative sync, CRDT-based, multi-device |

**Decision:** Keep Google Sheets for v1.x (it works, it's free). Build proper Cloudflare backend in v2.1 as the foundation for real multi-device sync, proper auth, and scale.

### 3.4 Navigation — Decision Reopened

**Current:** Hash router in `nav.ts`. No route params, no guards, no 404, no query strings, no scroll restoration.

**Decision:** Evolve the hash router into a proper lightweight SPA router (~150 LOC):

- Route params: `#transactions/:id` for transaction detail view
- Query strings: `#analytics?period=monthly&category=food`
- Route guards: check auth state before navigating to protected sections
- 404 fallback: redirect to dashboard for unknown routes
- Scroll restoration: remember scroll position per section
- View Transitions API integration (progressive enhancement)

### 3.5 Event System — Decision Reopened

**Current:** Single `click` listener on `document.body` via `data-action` attributes. Only handles clicks. Handlers registered via `onAction()` **never unregistered** — memory/behavior leak.

**Decision:** Extend the event delegation system:

- Support `change`, `submit`, `input` events alongside `click`
- Add `offAction()` to unregister handlers (call in section `unmount()`)
- Add event namespacing: `onAction('save-tx', handler, { section: 'transactions' })`
- Auto-cleanup: when a section unmounts, remove all its registered handlers
- Add `once` support for one-time handlers

### 3.6 Internationalization — Decision Reopened

**Current:** JSON flat map, `data-i18n` attribute scanning, no interpolation, no pluralization. Hebrew hardcoded in `insights-engine.ts`, `relativeDate()`, achievement names in engine code.

**Decision:** Evolve i18n to full-featured system:

- **Interpolation**: `t('welcome', { name: 'אריה' })` → "שלום אריה"
- **Pluralization**: `t('items', { count: 5 })` → "5 פריטים" (Hebrew plural rules)
- **Namespace scoping**: `t('transactions.add_title')` for section-specific strings
- **Move ALL user-visible strings to i18n files** — zero hardcoded Hebrew in engines
- **Lazy section bundles**: load only the strings needed for the current section
- **Fallback chain**: he → en → raw key
- **Date/number locale**: `Intl.DateTimeFormat` and `Intl.NumberFormat` driven by current locale

### 3.7 Service Worker — Decision Reopened

**Current:** Minimal `sw.js` — only caches 3 URLs, hardcoded version, no strategy pattern, no background sync.

**Decision:** Rewrite to production-grade PWA:

- **Workbox-like strategy** (hand-rolled, zero deps): Cache-first for app shell + assets, Network-first for API calls
- **Precache manifest**: Auto-generated list of all CSS/JS/HTML/icon assets (via build script)
- **Cache busting**: Version derived from `package.json` version, auto-injected at build time
- **Background sync**: Queue failed Google Sheets writes for retry when online
- **Navigation preload**: Faster page loads for returning users
- **Push notifications**: Enable real push via Web Push API for bill reminders, streak warnings

---

## 4. Codebase Health Audit

### 4.1 Anti-Patterns Found

| # | Issue | Location | Severity | Fix Sprint |
| --- | --- | --- | --- | --- |
| 1 | **Action handlers never unregistered** — `onAction()` accumulates globally across mounts | `core/events.ts`, all sections | 🔴 High | v1.6 |
| 2 | **Engines with side effects** — `debt-engine`, `bill-engine`, `category-engine`, `family-engine` do direct localStorage I/O | Multiple engines | 🔴 High | v1.6 |
| 3 | **Transaction created without required `currency` field** | `sections/transactions.ts` | 🔴 High | v1.6 |
| 4 | **No deep store reactivity** — array mutations invisible to subscribers | `core/store.ts` | 🟡 Medium | v2.0 |
| 5 | **Duplicate `downloadBlob`** in 3 locations | `export-engine`, `utils/export`, `sections/settings` | 🟡 Medium | v1.6 |
| 6 | **Split/recurring sections bypass store** — own localStorage keys | `sections/split.ts`, `sections/recurring.ts` | 🟡 Medium | v1.6 |
| 7 | **Hardcoded Hebrew in insight messages** | `engine/insights-engine.ts` | 🟡 Medium | v2.0 |
| 8 | **Inconsistent ID generation** — `uid()` vs `crypto.randomUUID()` | Throughout | 🟡 Medium | v1.6 |
| 9 | **i18n interpolation not implemented** — `{name}` placeholders unprocessed | `core/i18n.ts` | 🟡 Medium | v2.0 |
| 10 | **Family `memberId` type mismatch** — cast needed in family-engine | `engine/family-engine.ts` | 🟡 Medium | v1.6 |
| 11 | **Receipt IDB lookup by full cursor scan** — no secondary index | `services/receipts.ts` | 🟢 Low | v2.2 |
| 12 | **Budget engine ignores currency** — sums amounts regardless of `tx.currency` | `engine/budget-engine.ts` | 🟡 Medium | v1.6 |
| 13 | **Recurring engine has no duplicate guard** — processAllDue can create duplicates | `engine/recurring-engine.ts` | 🟡 Medium | v1.6 |
| 14 | **Section unmount() is no-op in some sections** — leaks event listeners | `sections/recurring.ts`, `sections/split.ts` | 🟡 Medium | v1.6 |

### 4.2 Architecture Scorecard

| Area | Score | Key Finding |
| --- | --- | --- |
| **Module structure** | 9/10 | Clean separation: core / engine / sections / services / utils |
| **Type safety** | 7/10 | No `any`, but missing fields and type casts in family-engine |
| **Code quality** | 7/10 | Consistent style, but duplications, handler leaks, side-effecting engines |
| **Security** | 8/10 | CSP, sanitization, input validation all present and consistent |
| **Accessibility** | 8/10 | ARIA, focus management, reduced motion, skip link, contrast modes |
| **CSS architecture** | 9/10 | @layer ordering, custom properties, logical properties, 3 themes |
| **PWA quality** | 5/10 | Minimal SW caching, no background sync, no push, hardcoded version |
| **Performance** | 6/10 | Full innerHTML re-render, no virtual list, no pagination, SVG charts rebuilt every update |
| **Testing** | 6/10 | Good engine coverage, weak section/service/core coverage |
| **i18n** | 6/10 | 2 locales with parity check, but hardcoded Hebrew in engines and utils |
| **Backend** | 4/10 | Google Sheets works but severely limited — stub auth, no conflict resolution |
| **Gamification** | 9/10 | 31 achievements, XP, levels, streaks, challenges, sounds, haptics — unique differentiator |
| **Documentation** | 7/10 | Good ARCHITECTURE/README/ROADMAP but aspirational in places, diagrams text-only |

### 4.3 Performance Bottlenecks

| # | Bottleneck | Impact | Fix |
| --- | --- | --- | --- |
| 1 | Full `innerHTML` re-render on every store change | Jank on complex sections | Signal-based store + targeted DOM patching (v2.0) |
| 2 | Transaction list renders all items at once | Lag at 500+ transactions | Virtual scrolling or intersection-observer pagination (v2.2) |
| 3 | Search is O(n) linear scan with fuzzy match | Slow at scale | Debounce input + pre-built search index (v2.2) |
| 4 | SVG charts rebuilt from scratch on data change | Unnecessary CPU work | Diff-based chart updates (v2.2) |
| 5 | Receipt IDB lookup — full cursor scan | Slow with many receipts | Add IDB secondary index on `transactionId` (v2.2) |
| 6 | 8 separate CSS files loaded synchronously in dev | Render-blocking in dev server | Bundled by Vite at build time; dev impact is minimal |

### 4.4 Security Posture

| Area | Status | Notes |
| --- | --- | --- |
| XSS protection | ✅ Strong | `sanitize()` used consistently on user input |
| CSP | ✅ Present | Strict CSP via meta tag; `unsafe-inline` for styles (acceptable) |
| Input validation | ✅ Good | Amount cap 10M, string length limits, date validation |
| CSV injection | ✅ Protected | Proper CSV escaping in export |
| Auth tokens | ⚠️ Weak | Stored in localStorage — vulnerable if CSP bypassed |
| Invite codes | ⚠️ Weak | Generated with `Math.random()` — not cryptographically secure |
| Data at rest | ⚠️ Plaintext | Financial data unencrypted in localStorage (standard for client PWAs) |

---

## 5. Constraints (Non-Negotiable)

| Constraint | Detail |
| --- | --- |
| Deploy target | GitHub Pages — `https://rajwanyair.github.io/BudgetManager` |
| Backend (v1.x) | Google Sheets via Apps Script Web App |
| Backend (v2.x) | Cloudflare Workers + D1 (SQLite) — $0 free tier |
| Runtime deps | **Zero** — all third-party is devDeps only |
| Language | Hebrew RTL primary, English lazy-loaded |
| Build | Vite (latest stable) — single `dist/` output |
| Auth | Anonymous-first → optional Google OAuth |
| Cost | $0 infrastructure (GitHub Pages + backend free tier) |
| Shared tooling | Root `MyScripts/package.json` devDeps |
| Module format | Pure ES Modules — `import`/`export`, no `window.*` globals |
| Tests | Vitest unit + Playwright E2E, coverage gate ≥ 80% |
| CI | GitHub Actions — lint + test + security + Lighthouse + size budget |
| Node.js | ≥ 22.0.0 |

---

## 6. Design Principles

1. **Explicit over implicit** — `import { fn }` not `window.fn()`
2. **Lazy by default** — sections and i18n bundles load on first visit only
3. **Section lifecycle** — `mount()`/`unmount()` for clean resource management with guaranteed cleanup
4. **Single source of truth** — signal-based reactive store drives all UI
5. **Progressive enhancement** — View Transitions, swipe gestures, haptics degrade gracefully
6. **Security at every layer** — sanitization + input validation + CSP + secure auth
7. **Zero runtime deps** — vanilla TS/CSS, build tools as devDeps only
8. **i18n everywhere** — `t('key')` for TS, `data-i18n` for HTML, zero hardcoded user-visible strings
9. **Mobile-first** — design for 360 px, enhance for desktop
10. **Offline-capable** — Service Worker + localStorage + IndexedDB + write queue + background sync
11. **Fun over formal** — emoji, animations, celebrations, not spreadsheet vibes
12. **Accessible** — WCAG 2.1 AA, keyboard-complete, screen-reader friendly
13. **Test-heavy culture** — ≥ 80% coverage, E2E for critical paths
14. **Convention over configuration** — shared root tooling across MyScripts workspace
15. **Fine-grained reactivity** — update only what changed, never full-section innerHTML replacement
16. **Pure engines** — no DOM, no side effects, 100% unit-testable without environment mocks

---

## 7. Architecture

### 7.1 Stack Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Build tool | **Vite** (latest stable) | Proven, fast HMR, tree-shaking, native ESM |
| Language | **TypeScript** strict | Type safety from day 1 |
| Test framework | **Vitest** + happy-dom (per-file) | Vite-native, fast, node default |
| E2E | **Playwright** | Cross-browser, reliable, VS Code integration |
| Lint | **ESLint** flat config + typescript-eslint | Type-aware, 0-warning policy |
| CSS | **Vanilla CSS** — `@layer`, tokens, `color-mix()` | Zero deps, modern, performant |
| State | **Signal-based reactive store** (custom, v2.0) | Fine-grained reactivity, batching, middleware |
| Backend (v1) | **Google Sheets + Apps Script** | $0, proven |
| Backend (v2) | **Cloudflare Workers + D1** | $0 free tier, real API, scalable |
| Deployment | **GitHub Pages** via `dist/` | Free, CI-integrated |

### 7.2 Layer Overview

| Layer | Path | Responsibility |
| --- | --- | --- |
| Bootstrap | `src/main.ts` | App init, event wiring, section lifecycle |
| Core | `src/core/` | Store (signals), events, i18n, nav, UI, DOM, config |
| Sections | `src/sections/` | Feature modules with mount/unmount lifecycle |
| Engine | `src/engine/` | **Pure** domain logic — no DOM, no side effects |
| Services | `src/services/` | Side-effecting integrations (Sheets sync, auth, currency API, notifications) |
| Components | `src/components/` | Reusable UI components (empty-state, skeleton, sync-indicator) |
| Utils | `src/utils/` | Pure helpers (sanitize, format, validate, uid) |
| Types | `src/types/` | TypeScript interfaces and type definitions |
| Templates | `src/templates/` | Lazy-loaded section HTML |
| Styles | `src/styles/` | @layer-ordered CSS (tokens → a11y) |
| i18n | `src/i18n/` | Locale JSON files (Hebrew primary, English lazy) |

### 7.3 Data Flow

```text
User Action (tap / submit / input)
  → data-action attribute (click) / data-on-change (change) / form submit
  → events.ts delegation with section-scoped handler registry
  → section handler (e.g., transactions.ts::addTransaction)
  → signal-based store (atomic updates with batching)
    → fine-grained subscriptions → targeted DOM updates (not full innerHTML)
    → engine recalc (budget → gamification XP → insights)
    → state.ts → localStorage persistence
    → sheets.ts → write queue (debounced 2s) → Google Sheets sync
```

### 7.4 Google Sheets Schema (v1.x)

| Tab | Columns | Direction |
| --- | --- | --- |
| Transactions | Id · Date · Amount · Currency · Category · Type · Note · Recurring · Tags | Read + Write |
| Budgets | Id · Category · Limit · Period · Rollover | Read + Write |
| Goals | Id · Name · TargetAmount · CurrentAmount · Deadline · Icon · Status | Read + Write |
| Config | Key · Value | Read + Write |
| Gamification | UserId · XP · Level · Streak · LastActive · Achievements(JSON) | Read + Write |
| SplitExpenses | Id · Title · TotalAmount · Participants(JSON) · Status · CreatedBy | Read + Write |
| Recurring | Id · TransactionTemplate(JSON) · Frequency · NextDate · Active | Read + Write |

### 7.5 Cloudflare D1 Schema (v2.x — Target)

```sql
-- Core tables
CREATE TABLE users       (id TEXT PK, email TEXT, name TEXT, locale TEXT, created_at INTEGER);
CREATE TABLE transactions(id TEXT PK, user_id TEXT FK, date TEXT, amount REAL, currency TEXT,
                          category TEXT, type TEXT, note TEXT, tags TEXT, receipt_id TEXT,
                          created_at INTEGER, updated_at INTEGER, deleted_at INTEGER);
CREATE TABLE budgets     (id TEXT PK, user_id TEXT FK, category TEXT, limit_amount REAL,
                          period TEXT, rollover INTEGER, created_at INTEGER);
CREATE TABLE goals       (id TEXT PK, user_id TEXT FK, name TEXT, target REAL, current REAL,
                          deadline TEXT, icon TEXT, status TEXT, created_at INTEGER);
CREATE TABLE recurring   (id TEXT PK, user_id TEXT FK, template TEXT, frequency TEXT,
                          next_date TEXT, active INTEGER);
CREATE TABLE gamification(user_id TEXT PK, xp INTEGER, level INTEGER, streak INTEGER,
                          last_active TEXT, achievements TEXT);

-- Sync support
CREATE TABLE sync_log    (id INTEGER PK AUTOINCREMENT, user_id TEXT, table_name TEXT,
                          row_id TEXT, operation TEXT, timestamp INTEGER, client_id TEXT);
```

---

## 8. Completed Sprints (v0.1–v1.0)

| Sprint | Version | Milestone | Status |
| --- | --- | --- | --- |
| S0 | v0.1.0 | Project scaffolding — app shell, core modules, CSS architecture, CI | ✅ Done |
| S1 | v0.2.0 | Transaction engine — CRUD, emoji categories, search, persistence | ✅ Done |
| S2 | v0.3.0 | Budget envelopes — allocation, 50/30/20, visual jars, warnings | ✅ Done |
| S3 | v0.4.0 | Savings goals — visual jars, milestones, confetti, funding | ✅ Done |
| S4 | v0.5.0 | Dashboard & insights — charts, analytics, smart tips, forecast | ✅ Done |
| S5 | v0.6.0 | Gamification — XP, levels, streaks, 31 achievements, weekly challenges | ✅ Done |
| S6 | v0.7.0 | i18n + onboarding — Hebrew/English, 3-step wizard, settings | ✅ Done |
| S7 | v0.8.0 | Google Sheets backend — sync service, offline queue, Apps Script | ✅ Done |
| S8 | v0.9.0 | Split expenses + recurring — split engine, subscription tracker | ✅ Done |
| S9 | v0.9.1 | Security + PWA + performance — CSP, sanitize, CI, Lighthouse, chunks | ✅ Done |
| S10 | v1.0.0 | Polish + launch — haptics, sounds, empty states, social sharing | ✅ Done |

---

## 9. Post-v1.0 Completed Features

| Version | Feature | Status |
| --- | --- | --- |
| v1.1.0 | Multi-currency support (10 currencies, exchange rate API, auto-convert) | ✅ Done |
| v1.2.0 | Push notifications — bill reminders, streak risk, budget warnings, goal milestones | ✅ Done |
| v1.3.0 | Theme scheduling — auto dark/light by time of day | ✅ Done |
| v1.4.0 | Receipt capture — camera image + IndexedDB storage + compression | ✅ Done |
| v1.5.0 | Family/group mode — roles, permissions, spending limits, invite codes | ✅ Done |

---

## 10. Active Roadmap

### 10.1 Version Overview

| Version | Theme | Priority | Status |
| --- | --- | --- | --- |
| **v1.6** | Codebase health — fix anti-patterns, deduplicate, test consolidation | 🔴 Critical | Not started |
| **v1.7** | .github DX suite — instructions, agents, workflows, MCP servers | 🟡 High | Not started |
| **v1.8** | Shared MyScripts tooling — `tooling/` configs, workspace bootstrap | 🟡 High | Not started |
| **v1.9** | VS Code/GitHub standards — `.vscode/`, SVG diagrams, config fixes | 🟡 High | Not started |
| **v2.0** | Core rewrite — signals store, router, events, i18n, SW, engine purity | 🔴 Critical | Not started |
| **v2.1** | Cloudflare backend + real auth — Workers + D1, Google OAuth, sync | 🔴 Critical | Not started |
| **v2.2** | Performance + UX — virtual lists, targeted DOM, pagination, undo | 🟡 High | Not started |
| **v2.3** | Smart features — AI categorization, rule engine, net worth, weekly recap | 🟡 High | Not started |
| **v2.4** | Advanced budgeting — flex mode, YNAB methodology, rollover, what-if | 🟡 High | Not started |
| **v2.5** | Import/export + interop — bank CSV, YNAB/Actual import, backup restore | 🟢 Medium | Not started |
| **v2.6** | Social + collaboration — shared goals, partner mode, leaderboard | 🟢 Medium | Not started |
| **v3.0** | Real-time sync — CRDT local-first, Durable Objects, multi-device | 🔵 Future | Not started |
| **v3.1** | Native PWA — Web Push, background sync, file handling, share target | 🔵 Future | Not started |

---

### 10.2 v1.6 — Codebase Health & Anti-Pattern Fixes

**Goal:** Fix all identified anti-patterns, deduplicate code, consolidate tests, and establish a clean foundation before any feature work.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Fix missing `currency` field** | `sections/transactions.ts` — add `currency: config.currency` when creating transactions. |
| 2 | **Standardize ID generation** | Replace all `uid()` calls with `crypto.randomUUID()`. Remove `utils/uid.ts`. |
| 3 | **Deduplicate `downloadBlob`** | Keep single implementation in `utils/export.ts`. Remove copies from `export-engine.ts` and `sections/settings.ts`. |
| 4 | **Remove side effects from engines** | Refactor `debt-engine`, `bill-engine`, `category-engine`, `family-engine` to accept data as parameters and return results. Move localStorage I/O to callers (sections or services). |
| 5 | **Fix action handler leaks** | Add `offAction()` to `events.ts`. Update all section `unmount()` functions to deregister their handlers. |
| 6 | **Fix section unmount() no-ops** | `sections/recurring.ts` and `sections/split.ts` — implement proper cleanup (unsubscribe from store, deregister actions). |
| 7 | **Consolidate split/recurring into store** | Move localStorage keys from sections into the main store. Remove bypassed state management. |
| 8 | **Fix budget engine currency handling** | Convert all amounts to base currency before summing in `budget-engine.ts`. |
| 9 | **Add duplicate guard to recurring engine** | Track last-processed date per recurring item. Skip if already processed for the current period. |
| 10 | **Fix family `memberId` type** | Add `memberId?: string` to the `Transaction` type. Remove type assertions in `family-engine.ts`. |
| 11 | **Add IDB index for receipts** | Create secondary index on `transactionId` in receipts object store. |
| 12 | **Test suite consolidation** | Default Vitest to `node`. Extract shared fixtures to `tests/helpers/`. Fix timer leaks. Deduplicate overlapping tests. Target < 20s full suite. |
| 13 | **Increase test coverage** | Add tests for: `nav.ts`, `events.ts`, `dom.ts`, `ui.ts`, sections (dashboard, budgets, goals, achievements, analytics, settings). |
| 14 | **Fix invite code generation** | Replace `Math.random()` with `crypto.randomUUID()` in `family-engine.ts`. |

#### Success Criteria

| Metric | Before | Target |
| --- | --- | --- |
| Anti-patterns from §4.1 | 14 | 0 |
| Duplicate utility functions | 3 (downloadBlob) | 0 |
| Engines with side effects | 4 | 0 |
| Test suite wall-clock time | ~170s | < 20s |
| Statement coverage | ~80% | ≥ 85% |
| Section unmount cleanup | Partial (handlers leak) | Complete (all handlers deregistered) |

---

### 10.3 v1.7 — .github Developer-Experience Suite

**Goal:** Full implementation of GitHub Copilot capabilities: custom agents, MCP servers, scoped instructions, `copilot-setup-steps.yml`, workflows, templates.

#### Key Deliverables

| # | Deliverable | Detail |
| --- | --- | --- |
| 1 | 7 custom agent profiles | `implement`, `test-specialist`, `reviewer`, `docs-writer`, `explorer`, `ci-debugger`, `i18n-checker` under `.github/agents/` |
| 2 | 9 scoped instruction files | Add: CSS, tests, services, engine, i18n, security. Enhance: typescript, workflows, docs with `excludeAgent` |
| 3 | `copilot-setup-steps.yml` | Cloud agent bootstrap: Node 22, install deps matching ci.yml |
| 4 | `.vscode/mcp.json` | GitHub + Fetch MCP servers for VS Code agent mode |
| 5 | 6 new workflows | codeql, release, dependabot-automerge, labeler, copilot-setup-steps, workflows README |
| 6 | PR/issue templates | bug_report.yml, feature_request.yml, PULL_REQUEST_TEMPLATE.md |
| 7 | Dependabot config | npm weekly + GitHub Actions monthly |
| 8 | Action version pinning | All `uses:` pinned to `@vN` or SHA |
| 9 | Executable skills reference | 5 skills: PWA audit, bundle-size, i18n parity, a11y, security scan |

---

### 10.4 v1.8 — Shared MyScripts Tooling

**Goal:** Move all common tool configs to `MyScripts/tooling/`, keeping only project-specific overrides locally.

#### Key Deliverables

| # | Deliverable | Detail |
| --- | --- | --- |
| 1 | 5 new shared configs | markdownlint, Vite, Playwright, Prettier, commitlint in `tooling/` |
| 2 | Root `.editorconfig` | Single workspace-level EditorConfig, remove per-project copies |
| 3 | `scripts/check-workspace.mjs` | Bootstrap validator for `node_modules`, config presence, base references |
| 4 | `tooling/README.md` + CHANGELOG | Document shared model and track changes |
| 5 | Migrate all projects | BudgetManager, FamilyDashBoard, Wedding consume shared bases |

---

### 10.5 v1.9 — Configuration, Docs & Environment Standards

**Goal:** Bring all config files, documentation, and VS Code workspace to latest standards. Add SVG diagrams.

#### Key Deliverables

| # | Deliverable | Detail |
| --- | --- | --- |
| 1 | `.vscode/` setup | `settings.json` (≥ 15 settings), `extensions.json` (≥ 10 recs), `launch.json` (3 configs), `tasks.json` (6 tasks) |
| 2 | 6 SVG diagrams | architecture, data-flow, module-dependencies, sheets-schema, ci-pipeline, gamification-flow in `docs/diagrams/` |
| 3 | Config fixes | Enhanced `.gitignore` (≥ 20 patterns), `manifest.json` (modern PWA fields), `index.html` (meta tags, SVG favicon), `.editorconfig` |
| 4 | Docs enhancement | `SECURITY.md` (GitHub standard), `CONTRIBUTING.md` (full guide), `README.md` (SVG, badges, screenshots) |
| 5 | GitHub standards | `FUNDING.yml`, repo topics, social preview image |

---

### 10.6 v2.0 — Core Architecture Rewrite

**Goal:** Rewrite the foundational systems that limit the app's quality ceiling: store, router, events, i18n, and service worker. This is the single most impactful version — it transforms BudgetManager from a functional prototype into a production-grade application.

#### A. Signal-Based Store (`core/store.ts` rewrite)

| # | Action | Detail |
| --- | --- | --- |
| A1 | **Implement `Signal<T>` primitive** | `createSignal<T>(initial): [get, set]`. Tracks subscribers. Notifies on change with equality check. ~50 LOC. |
| A2 | **Implement `Computed<T>`** | `createComputed<T>(fn): () => T`. Auto-tracks signal dependencies. Lazy evaluation. Cache until deps change. ~40 LOC. |
| A3 | **Implement `batch(fn)`** | Defers all notifications until `fn` completes. Prevents cascade re-renders. ~20 LOC. |
| A4 | **Implement `effect(fn)`** | Auto-runs `fn` when any accessed signal changes. Returns cleanup function. ~30 LOC. |
| A5 | **Define app signals** | `transactions`, `budgets`, `goals`, `gamification`, `config`, `splitExpenses`, `recurringItems`, `debts`, `bills`, `categories`, `familyGroups`. |
| A6 | **Persistence middleware** | Auto-save signals to localStorage on change (debounced 100ms). Load on boot. |
| A7 | **Undo middleware** | Capture signal snapshots before mutations. `undo()` / `redo()` with 20-step history. |
| A8 | **Migrate all sections** | Replace `storeSubscribe`/`storeSet` with `effect()` and signal reads. Convert full-innerHTML to targeted DOM updates. |

#### B. Router (`core/nav.ts` rewrite)

| # | Action | Detail |
| --- | --- | --- |
| B1 | **Route definition** | `{ path: '#section/:param?query', section: string, guard?: () => boolean }` |
| B2 | **Route params + query** | Parse `#transactions/abc?edit=true` into structured object. |
| B3 | **Route guards** | Before-navigate hooks for auth and onboarding checks. |
| B4 | **404 fallback** | Unknown routes → `#dashboard` with toast. |
| B5 | **Scroll restoration** | Store/restore `scrollTop` per section. |
| B6 | **View Transitions API** | Progressive enhancement for section transitions. |

#### C. Event System (`core/events.ts` rewrite)

| # | Action | Detail |
| --- | --- | --- |
| C1 | **Multi-event delegation** | Support `data-action` (click), `data-on-change`, `data-on-input`, `data-on-submit`. |
| C2 | **Section-scoped handlers** | `onAction('save-tx', handler, 'transactions')` — auto-cleanup on unmount. |
| C3 | **`offAction()` API** | Explicitly deregister handlers. |
| C4 | **Auto-cleanup** | `unmountSection(name)` removes all handlers for that section. |
| C5 | **Once support** | `onAction('confirm', handler, { once: true })`. |

#### D. i18n System (`core/i18n.ts` rewrite)

| # | Action | Detail |
| --- | --- | --- |
| D1 | **Interpolation** | `t('key', { name: 'value' })` with `{placeholder}` replacement. |
| D2 | **Pluralization** | ICU-style plural rules for Hebrew (`one`, `two`, `other`). |
| D3 | **Namespace loading** | `loadNamespace('transactions')` for section-scoped strings. |
| D4 | **Fallback chain** | Current locale → default locale (he) → raw key. |
| D5 | **Move all engine strings** | Extract hardcoded Hebrew from engines, utils, achievements, categories to i18n files. |
| D6 | **Auto re-render** | Locale signal change triggers all `data-i18n` and effect re-evaluation. |

#### E. Service Worker Rewrite (`public/sw.js`)

| # | Action | Detail |
| --- | --- | --- |
| E1 | **Cache strategies** | Cache-first for shell, Network-first for API, Stale-while-revalidate for rates. |
| E2 | **Precache manifest** | Build script generates file list with hashes. SW precaches on install. |
| E3 | **Version injection** | Build injects `package.json` version. New version → `skipWaiting` + `clients.claim`. |
| E4 | **Background sync** | `sync` event for failed writes. Auto-retry when online. |
| E5 | **Navigation preload** | Faster first-paint for return visits. |

#### F. Engine Purity Enforcement

| # | Action | Detail |
| --- | --- | --- |
| F1 | **Audit all engines** | Zero `document`, `window`, `localStorage`, `fetch` in engine files. |
| F2 | **Remove remaining localStorage in engines** | Accept data params, return results. Callers handle persistence. |
| F3 | **Currency-aware calculations** | All amount-summing engines convert to base currency first. |
| F4 | **Idempotent recurring** | `lastProcessedDate` tracking prevents duplicate creation. |

#### Success Criteria

| Metric | Before (v1.x) | Target (v2.0) |
| --- | --- | --- |
| Store reactivity | Top-level only (Proxy) | Fine-grained signals with auto-tracking |
| DOM update granularity | Full innerHTML replacement | Targeted text/attribute updates |
| Event handler cleanup | Never (leak) | Automatic on section unmount |
| Router features | Hash only, no params | Params, query, guards, 404, scroll restore |
| i18n capabilities | Flat keys, no interpolation | Interpolation, pluralization, namespaces, fallback |
| SW cached assets | 3 | All (auto-generated manifest) |
| Engines with side effects | 4 | 0 |
| Undo support | None | 20-step undo/redo |

---

### 10.7 v2.1 — Cloudflare Backend + Real Auth

**Goal:** Replace Google Sheets with a proper backend. Implement real Google OAuth. Enable true multi-device sync.

#### Architecture

```text
Client (PWA)
  ↓ fetch() with JWT
Cloudflare Worker (REST API)
  ↓ SQL queries
Cloudflare D1 (SQLite at edge)
  ↓ sync_log table
Conflict resolution (last-write-wins with timestamps → CRDT in v3)
```

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Cloudflare Worker REST API** | TypeScript Workers with Hono (micro-framework, <14KB). Endpoints: `/api/v1/transactions`, `/budgets`, `/goals`, `/sync`. |
| 2 | **D1 database schema** | Create tables per §7.5. Migrations via D1's migration system. |
| 3 | **Google OAuth 2.0 flow** | PKCE flow for SPAs. Exchange code for JWT. httpOnly cookie via Worker. Refresh token rotation. |
| 4 | **JWT auth middleware** | Verify JWT on every API request. Extract `user_id`. Rate limiting per user. |
| 5 | **Sync protocol** | Client sends `{ lastSyncTimestamp, changes }`. Server responds with `{ serverChanges, newSyncTimestamp }`. |
| 6 | **Offline queue upgrade** | Generic sync queue replacing Sheets-specific IDB queue. Batch + auto-flush on reconnect. |
| 7 | **Migration script** | One-time Google Sheets → D1 data migration. Export from Sheets, import to D1. |
| 8 | **Keep Sheets as fallback** | Backend selection in settings. Users can continue with $0 Sheets backend. |
| 9 | **Rate limiting** | 100 req/min per user. CORS locked to GitHub Pages origin. |

#### Success Criteria

| Metric | Target |
| --- | --- |
| API response time (p95) | < 50ms (Cloudflare edge) |
| Auth flow | Full Google OAuth PKCE with refresh |
| Sync latency | < 2s after coming online |
| Data migration | One-click Sheets → D1 |
| Monthly cost (free tier) | $0 for < 100K requests/day |

---

### 10.8 v2.2 — Performance & UX

**Goal:** Eliminate all performance bottlenecks. Add critical UX features.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Virtual scrolling** | Intersection Observer-based. Render only visible items + buffer. Handle 10K+ transactions. |
| 2 | **Pagination in store** | Lazy-load transactions in pages of 50. Infinite scroll trigger. |
| 3 | **Debounced search** | 300ms debounce on search input. Cancel previous search on new input. |
| 4 | **Diff-based chart updates** | Only redraw changed chart segments, not full SVG. |
| 5 | **Transaction editing** | Full edit modal (currently only add/delete). |
| 6 | **Undo last action** | Toast with "Undo" button for delete/edit. Uses undo middleware from v2.0. |
| 7 | **Swipe gestures** | Swipe-to-delete on lists. Swipe between sections. |
| 8 | **Keyboard shortcuts** | `N` = new transaction, `/` = search, `Esc` = close modal, `1-9` = sections. |
| 9 | **Error boundary** | Global handler catches unhandled exceptions, shows recovery UI. |
| 10 | **Crash recovery** | Save state snapshot on fatal error. Offer restore or reset on next load. |

---

### 10.9 v2.3 — Smart Features

**Goal:** Add intelligence. Learn from competitors' best AI/insight features.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **On-device AI categorization** | WebNN/ONNX for auto-categorization from note text. < 2MB model. |
| 2 | **Rule engine** | User-defined: "If note contains 'uber' → Transport." Firefly III-inspired. |
| 3 | **Pace alerts** | PocketGuard-inspired: burn-rate vs. remaining budget ÷ remaining days. |
| 4 | **Net worth tracker** | New section: assets minus liabilities. Chart over time. |
| 5 | **Weekly spending recap** | Automated digest: total spent, biggest category, budget health, streak. |
| 6 | **Subscription optimizer** | "You have 3 streaming services totaling ₪180/mo." |
| 7 | **Seasonal spending patterns** | "You typically spend 30% more in December." |
| 8 | **Smart savings suggestions** | "Save ₪500/mo by reducing dining out 20%." |

---

### 10.10 v2.4 — Advanced Budgeting

**Goal:** Offer world-class budgeting methodologies. Learn from YNAB's 4-rule system.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **YNAB-style zero-based mode** | Assign every shekel a job. "To be budgeted" prominently. Interactive tutorial for 4 rules. |
| 2 | **Flex budgeting mode** | Monarch-inspired 3-bucket: fixed, non-monthly, flexible. |
| 3 | **Budget rollover** | Implement the existing `rollover: boolean` field. Carry unspent budget. Cap at 2× monthly limit. |
| 4 | **Loan payoff simulator** | YNAB-inspired: balance, rate, payment → payoff date + "extra payment" what-if. |
| 5 | **Budget templates** | Pre-built: Student, First Job, Family, Freelancer. |
| 6 | **Category groups** | Needs / Wants / Savings grouping. Aggregate reporting per group. |
| 7 | **Goal types** | Savings, debt payoff, spending reduction, income increase goals. |
| 8 | **What-if scenarios** | "What if I cancel this?" / "What if I get a raise?" — simulate impact. |

---

### 10.11 v2.5 — Import/Export & Interoperability

**Goal:** Easy migration to BudgetManager from any app. Robust data portability.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Israeli bank CSV import** | Hapoalim, Leumi, Discount, Mizrahi, First International, Max, Cal parsers. Auto-detect from header. |
| 2 | **YNAB import** | Parse YNAB CSV/TSV. Map categories with user confirmation. |
| 3 | **Actual Budget import** | Parse Actual JSON export. |
| 4 | **Firefly III import** | Parse Firefly CSV/JSON export. |
| 5 | **JSON backup restore** | Import from BudgetManager's own backup format. Version migration. |
| 6 | **Generic CSV import** | Column mapping wizard. Save mapping for reuse. |
| 7 | **Export enhancements** | PDF report (canvas-to-PDF), Excel CSV (BOM), OFX format. |
| 8 | **Scheduled auto-export** | Weekly/monthly automatic backup. |

---

### 10.12 v2.6 — Social & Collaboration

**Goal:** Make budgeting social. Learn from Honeydue and Monarch.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Shared savings goals** | Invite friends to contribute. Real-time progress. Celebration on completion. |
| 2 | **Partner mode** | Honeydue-inspired: linked accounts, shared budgets, emoji reactions. |
| 3 | **Family dashboard** | Parent view: children's spending, per-child budgets, approve large transactions. |
| 4 | **Leaderboard** | Anonymous: streak length, XP, savings rate. Opt-in only. |
| 5 | **Achievement sharing** | Social media image cards for unlocked achievements. |
| 6 | **Split improvements** | Percentage splits. "Who paid what" balance sheet. Israeli payment app links (Bit, Paybox). |
| 7 | **Group challenges** | "No-spend week" with friends. Shared progress. |
| 8 | **Secure invite system** | `crypto.randomUUID()` codes. 48h expiry. One-time use. |

---

### 10.13 v3.0 — Real-Time Sync (CRDT Local-First)

**Goal:** True multi-device, real-time collaborative sync without conflicts. Inspired by Actual Budget's local-first architecture.

#### Architecture

```text
Device A                    Cloudflare Durable Object              Device B
  │                              │                                    │
  ├─ Local write ─────────────► Merge CRDT ops ◄──────── Local write ─┤
  │                              │                                    │
  ◄─ Broadcast changes ────────┘ └──────── Broadcast changes ────────►
```

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **CRDT data structures** | LWW Register for scalars, OR-Set for collections. Hybrid logical clock. |
| 2 | **Durable Objects** | Per-user object: authoritative CRDT state, accept ops, broadcast merged state. |
| 3 | **WebSocket channel** | Device ↔ Durable Object real-time push. Polling fallback. |
| 4 | **Offline operation log** | IDB operation log. Sync on reconnect. Server merges conflict-free. |
| 5 | **Tombstone deletion** | Deleted items hidden but retained for sync. Periodic compaction. |

---

### 10.14 v3.1 — Native PWA Capabilities

**Goal:** Maximize PWA platform capabilities for near-native experience.

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Web Push notifications** | Real push via Cloudflare Worker endpoint. Bill reminders, streak warnings. |
| 2 | **Background Sync API** | Reliable offline-to-online transaction sync via `BackgroundSyncManager`. |
| 3 | **File Handling API** | Register as handler for `.csv`, `.json`, `.ofx`. Open budget files directly. |
| 4 | **Share Target API** | Receive shared text (amount + note) to create transaction. |
| 5 | **Window Controls Overlay** | Custom title bar with balance summary on desktop PWA. |
| 6 | **Badging API** | Unread notification count on app icon. |
| 7 | **Periodic Background Sync** | Auto-sync rates and recurring transactions when app is closed. |

---

## 11. Success Metrics

### 11.1 Performance Targets

| Metric | v1.0 Target | v2.0 Target |
| --- | --- | --- |
| Initial bundle (gzip) | < 30 KB | < 25 KB |
| First Contentful Paint (3G) | < 2s | < 1.5s |
| Time to Interactive | < 3s | < 2s |
| Lighthouse Performance | ≥ 0.95 | ≥ 0.98 |
| Lighthouse Accessibility | ≥ 0.95 | ≥ 0.98 |
| Lighthouse Best Practices | ≥ 0.95 | ≥ 0.98 |
| Lighthouse PWA | ✅ | ✅ (full score) |

### 11.2 Quality Targets

| Metric | v1.0 Target | v2.0 Target |
| --- | --- | --- |
| Test count | ≥ 300 | ≥ 500 |
| Statement coverage | ≥ 80% | ≥ 90% |
| ESLint errors + warnings | 0 | 0 |
| TypeScript errors | 0 | 0 |
| Runtime dependencies | 0 | 0 |
| Anti-patterns (§4.1) | 14 (current) | 0 |
| `window.*` cross-module usage | 0 | 0 |

### 11.3 Product Targets

| Metric | Target |
| --- | --- |
| Onboarding completion time | < 30s |
| Transaction entry time | < 5s (2 taps) |
| Supported locales | 2 (he, en) → 5 (add ar, ru, fr) |
| Supported currencies | 10 → 20 |
| Budget methodologies | 3 (envelope, 50/30/20, YNAB zero-based) |
| Import formats | 10+ (7 Israeli banks + YNAB + Actual + generic CSV) |

---

## 12. CI/CD Pipeline

### 12.1 Current Pipeline (v1.x)

```text
Push / PR to main
  ├── Job 1: Lint (ESLint + Stylelint + HTMLHint + markdownlint)
  ├── Job 2: i18n parity check
  ├── Job 3: Test (Vitest, Node 22)
  │     └── Coverage gate: ≥ 80% statements
  ├── Job 4: Build (Vite build)
  │     └── Bundle size check (< 30 KB gzip main)
  └── Job 5: Deploy to GitHub Pages (main branch only)
```

### 12.2 Target Pipeline (v2.x)

```text
Push / PR
  ├── Job 1: Lint (ESLint + Stylelint + HTMLHint + markdownlint)
  ├── Job 2: TypeCheck (tsc --noEmit)
  ├── Job 3: Test (Vitest, Node 22 + 24 matrix)
  │     └── Coverage gate: ≥ 90% statements
  ├── Job 4: Build (Vite build)
  │     └── Size budget (< 25 KB gzip)
  ├── Job 5: E2E (Playwright, Chromium + Firefox)
  ├── Job 6: Security (CodeQL + npm audit)
  ├── Job 7: Lighthouse CI (perf ≥ 0.98, a11y ≥ 0.98, PWA ✅)
  └── Job 8: Deploy preview (PR) / Deploy production (main)

Tag (vX.Y.Z)
  └── GitHub Release + Deploy to production
```

---

## 13. Key Principles

| # | Principle | Origin |
| --- | --- | --- |
| 1 | Explicit over implicit — `import { fn }` not `window.fn()` | Workspace convention |
| 2 | Lazy by default — sections, i18n bundles, templates load on first visit | Performance |
| 3 | Section lifecycle — `mount()`/`unmount()` with guaranteed cleanup | Architecture |
| 4 | Single source of truth — signal-based reactive store | Core decision |
| 5 | Progressive enhancement — View Transitions, haptics degrade gracefully | Accessibility |
| 6 | Security at every layer — sanitize + validate + CSP + auth | OWASP |
| 7 | Zero runtime deps — vanilla TS/CSS only | Core constraint |
| 8 | i18n everywhere — zero hardcoded user-visible strings | Inclusivity |
| 9 | Mobile-first — 360 px baseline | Target audience |
| 10 | Offline-capable — SW + localStorage + IDB + sync queue | PWA |
| 11 | TypeScript strict — no `any`, no `@ts-ignore`, fix types don't weaken them | Quality |
| 12 | Fun over formal — emoji, animation, celebration, gamification | Differentiator |
| 13 | Test-heavy — ≥ 80% coverage, E2E for critical paths | Reliability |
| 14 | Convention over configuration — shared root tooling | Workspace model |
| 15 | Pure engines — no DOM, no side effects, 100% unit-testable | Testability |
| 16 | Fine-grained updates — never full-section innerHTML replacement | Performance |
| 17 | Open to competition — harvest best methods, stay unique | Growth mindset |

---

## 14. Implementation Priority & Dependencies

```text
v1.6 (Health)
  ↓ clean foundation
v1.7 (DX) ──── v1.8 (Tooling) ──── v1.9 (Standards)
  ↓ all three can run in parallel, no inter-dependencies
v2.0 (Core Rewrite)
  ↓ depends on v1.6 (clean codebase to rewrite on)
v2.1 (Backend)
  ↓ depends on v2.0 (new sync layer in store)
v2.2 (Performance) ──── v2.3 (Smart) ──── v2.4 (Budgeting)
  ↓ can run in parallel after v2.0–2.1
v2.5 (Import/Export) ──── v2.6 (Social)
  ↓ can run in parallel, depend on v2.1 (backend)
v3.0 (CRDT Sync)
  ↓ depends on v2.1 (Cloudflare backend exists)
v3.1 (Native PWA)
  ↓ depends on v2.0 (new SW) + v2.1 (push endpoint)
```

---

*Last updated: 2026-04-19*
# BudgetManager — Roadmap

> Best-in-class budget manager for newbies, students & teenagers
> Component-based SPA · Hebrew RTL · Vite 8 · Google Sheets sync · Zero Runtime Deps

---

## 1. Product Vision

BudgetManager is a **free, privacy-first, gamified budget tracker** designed specifically for people who have never managed money before — students, teenagers, and young adults.

The app must feel **fun, not boring**. It must teach budgeting through doing, not lecturing. It must work on a phone in 2 seconds, offline on a bus, and cost exactly $0 to run.

### Target Audience

| Persona | Age | Needs |
| --- | --- | --- |
| High-school student | 14–18 | Allowance tracking, savings goals, spending awareness |
| University student | 18–25 | Income/expense split, rent + tuition budgets, shared expenses |
| First-job newbie | 22–30 | Salary budgeting, emergency fund, debt tracking basics |

### Product Differentiators

1. **Gamification** — XP, levels, streaks, achievements, and visual progress for every financial habit
2. **Zero-jargon UI** — Plain language, emoji categories, drag-and-drop budgets
3. **Instant onboarding** — Usable in under 30 seconds with zero signup (anonymous → optional auth)
4. **Hebrew RTL-first** — Native Hebrew experience with English lazy-loaded
5. **Offline-first** — Full functionality without internet; sync when connected
6. **$0 cost** — GitHub Pages + Google Sheets + Apps Script, no paid services
7. **Social-ready** — Share savings goals progress, split expenses with friends

---

## 2. Constraints (Non-Negotiable)

| Constraint | Detail |
| --- | --- |
| Deploy target | GitHub Pages — `https://rajwanyair.github.io/BudgetManager` |
| Backend | Google Sheets via Apps Script Web App (same as Wedding) |
| Runtime deps | **Zero** — all third-party is devDeps only |
| Language | Hebrew RTL primary, English lazy-loaded |
| Build | Vite 8 — single `dist/` output |
| Auth | Anonymous-first → optional Google / Apple OAuth |
| Cost | $0 infrastructure — GitHub Pages + Google Sheets + Apps Script |
| Shared tooling | Root `MyScripts/package.json` devDeps (Vite, Vitest, ESLint, Playwright, etc.) |
| Module format | Pure ES Modules — `import`/`export`, no `window.*` globals |
| Tests | Vitest unit + Playwright E2E, coverage gate ≥ 80% |
| CI | GitHub Actions — lint + test + security + Lighthouse + size budget |

---

## 3. Competitive Landscape

| App | Strengths | Weaknesses (for our audience) |
| --- | --- | --- |
| **YNAB** | Zero-based budgeting, strong methodology | $100/yr, complex for beginners, English-only |
| **Mint** (discontinued) | Auto-import, large user base | Requires bank linking, privacy concerns |
| **Goodbudget** | Envelope system, shared budgets | Dated UI, limited free tier |
| **Wallet by BudgetBakers** | Beautiful UI, multi-currency | Freemium model, heavy app |
| **Firefly III** | OSS, self-hosted, powerful | Complex setup, not mobile-friendly, no gamification |
| **Actual Budget** | OSS, local-first, sync | Requires self-hosting, no gamification, English-only |
| **Cospend (Nextcloud)** | OSS, shared expenses | Requires Nextcloud instance |

### Our Edge

None of these are: (a) Hebrew-first, (b) gamified, (c) zero-cost hosted, (d) designed for teens, (e) zero-signup, (f) PWA offline-first — all at once.

---

## 4. Architecture

### 4.1 Stack Decisions

| Decision | Choice | Rationale |
| --- | --- | --- |
| Build tool | **Vite 8** | Proven in Wedding + FamilyDashBoard, fast, tree-shaking |
| Language | **TypeScript 5.9** strict | Type safety from day 1 (lesson from FamilyDashBoard migration) |
| Test framework | **Vitest 4 + happy-dom** | Vite-native, consistent with FamilyDashBoard |
| E2E | **Playwright** | Consistent with Wedding, cross-browser |
| Lint | **ESLint 10 + typescript-eslint** | Flat config, type-aware, 0-warning policy |
| CSS | **Vanilla CSS** — `@layer`, tokens, `color-mix()` | Proven in FamilyDashBoard, no preprocessor |
| State | **Proxy-based reactive store** | Proven in Wedding (`store.js`) |
| Backend | **Google Sheets + Apps Script** | Proven in Wedding, $0 cost |
| Deployment | **GitHub Pages** via `dist/` | Consistent with all web projects |
| npm model | Root `MyScripts/` shared devDeps | Consistent workspace pattern |

### 4.2 File Structure

```text
BudgetManager/
├── .editorconfig
├── .github/
│   ├── workflows/
│   │   ├── ci.yml              # lint + test + build + Lighthouse + size
│   │   ├── deploy.yml          # GitHub Pages deployment
│   │   ├── codeql.yml          # Security scanning
│   │   └── release.yml         # Auto-release on tag
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   ├── dependabot.yml
│   └── labeler.yml
├── .gitignore
├── .htmlhintrc
├── .htmlvalidate.json
├── .markdownlint.json
├── .stylelintrc.json
├── .vscode/
│   └── settings.json
├── index.html                  # App shell (RTL, Hebrew, minimal)
├── package.json                # Project metadata + scripts (devDeps in root)
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
├── playwright.config.ts
├── eslint.config.mjs
├── public/
│   ├── manifest.json           # PWA manifest
│   ├── sw.js                   # Service Worker
│   ├── icons/                  # App icons (192, 512, maskable)
│   └── sounds/                 # Achievement unlock sounds
├── src/
│   ├── main.ts                 # Bootstrap + event hub
│   ├── types/
│   │   ├── budget.ts           # Domain types: Transaction, Category, Budget, Goal
│   │   ├── gamification.ts     # XP, Level, Achievement, Streak
│   │   ├── config.ts           # User config schema + defaults
│   │   └── sheets.ts           # Google Sheets API types
│   ├── core/
│   │   ├── store.ts            # Proxy-based reactive store
│   │   ├── events.ts           # data-action delegation
│   │   ├── i18n.ts             # Hebrew (eager) + English (lazy)
│   │   ├── state.ts            # localStorage + IndexedDB persistence
│   │   ├── nav.ts              # Hash router + swipe nav + View Transitions
│   │   ├── ui.ts               # Toast, modal, theme, skeleton
│   │   ├── dom.ts              # Cached element refs
│   │   ├── template-loader.ts  # Lazy HTML section injection
│   │   ├── constants.ts        # Section names, categories, enums
│   │   ├── defaults.ts         # Initial store data + default categories
│   │   ├── config.ts           # Config load/save/migrate/validate
│   │   └── sw-register.ts      # Service Worker registration
│   ├── services/
│   │   ├── auth.ts             # Anonymous + Google + Apple OAuth
│   │   ├── sheets.ts           # Google Sheets sync + write queue
│   │   └── currency.ts         # Exchange rate service (ILS/USD/EUR)
│   ├── sections/
│   │   ├── dashboard.ts        # Home — balance summary, recent activity, quick-add
│   │   ├── transactions.ts     # Add/edit/list transactions + receipt camera
│   │   ├── budgets.ts          # Category budgets — envelope-style visual allocation
│   │   ├── goals.ts            # Savings goals — visual jars, target dates, progress
│   │   ├── analytics.ts        # Charts — spending by category, trends, forecasts
│   │   ├── achievements.ts     # Gamification hub — badges, level, streak, XP log
│   │   ├── split.ts            # Split expenses with friends (QR / link share)
│   │   ├── recurring.ts        # Recurring transactions — subscriptions, rent, salary
│   │   ├── settings.ts         # Preferences, export, currency, theme, language
│   │   ├── onboarding.ts       # First-run wizard — 3 steps to first budget
│   │   └── landing.ts          # Public landing page for unauthenticated users
│   ├── engine/
│   │   ├── budget-engine.ts    # Budget allocation, remaining, rollover logic
│   │   ├── gamification.ts     # XP calculation, level-up, streak tracking, achievements
│   │   ├── insights.ts         # Smart tips — "You spent 30% more on food this week"
│   │   ├── forecast.ts         # Simple linear forecasting — "At this rate…"
│   │   └── recurring.ts        # Recurring transaction scheduler
│   ├── utils/
│   │   ├── sanitize.ts         # HTML/input sanitization
│   │   ├── currency.ts         # Formatters (₪, $, €) + locale-aware
│   │   ├── date.ts             # Date helpers + relative time
│   │   ├── uid.ts              # Unique ID generation
│   │   ├── export.ts           # CSV/JSON export utilities
│   │   └── validators.ts       # Input validation (amounts, dates, categories)
│   ├── templates/              # Lazy-loaded section HTML
│   ├── modals/                 # Lazy-loaded modal HTML
│   ├── i18n/
│   │   ├── he.json             # Hebrew strings (primary)
│   │   └── en.json             # English strings (lazy-loaded)
│   └── styles/
│       ├── tokens.css          # @layer tokens — colors, spacing, radii, shadows
│       ├── themes.css          # Light + dark + AMOLED themes
│       ├── base.css            # Reset, typography, RTL base
│       ├── layout.css          # Grid, responsive breakpoints, safe-area
│       ├── components.css      # Cards, buttons, inputs, chips, badges
│       ├── animations.css      # Keyframes, transitions, confetti, level-up effects
│       ├── gamification.css    # XP bar, achievement cards, streak flames
│       └── a11y.css            # prefers-reduced-motion, prefers-contrast
├── tests/
│   ├── unit/
│   │   ├── core/               # store, state, config, nav, i18n
│   │   ├── engine/             # budget-engine, gamification, insights, forecast
│   │   ├── sections/           # each section module
│   │   ├── services/           # sheets, auth, currency
│   │   └── utils/              # sanitize, currency, date, validators
│   ├── integration/
│   │   ├── sync.test.ts        # Sheets sync round-trip
│   │   └── budget-flow.test.ts # Add income → allocate → spend → verify
│   └── e2e/
│       ├── onboarding.spec.ts  # First-run flow
│       ├── transaction.spec.ts # CRUD transactions
│       └── goals.spec.ts       # Create + fund goal
├── scripts/
│   ├── generate-precache.mjs   # SW precache manifest
│   ├── size-report.mjs         # Bundle size tracking
│   ├── check-i18n-parity.mjs   # Hebrew ↔ English key parity
│   ├── sync-version.mjs        # package.json → SW → manifest version sync
│   └── sri-check.mjs           # Subresource integrity verification
├── ARCHITECTURE.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                     # MIT
├── README.md
├── ROADMAP.md                  # (this file)
└── SECURITY.md
```

### 4.3 Module Dependency Graph

```mermaid
graph TD
    HTML["index.html"] --> MAIN["src/main.ts<br/>(bootstrap + event hub)"]

    subgraph Core ["src/core/"]
        STORE["store.ts<br/>Proxy-based reactive store"]
        EVENTS["events.ts<br/>data-action delegation"]
        I18N["i18n.ts<br/>Hebrew + English lazy"]
        STATE["state.ts<br/>localStorage + IDB"]
        NAV["nav.ts<br/>hash router + swipe"]
        UI["ui.ts<br/>toast · modal · theme"]
        TPLL["template-loader.ts<br/>lazy HTML injection"]
        CONFIG["config.ts<br/>load/save/migrate"]
    end

    subgraph Services ["src/services/"]
        AUTH["auth.ts<br/>Anonymous · Google · Apple"]
        SHEETS["sheets.ts<br/>Google Sheets sync + queue"]
        CURR_SVC["currency.ts<br/>Exchange rates"]
    end

    subgraph Sections ["src/sections/"]
        DASH["dashboard.ts"]
        TX["transactions.ts"]
        BUDGETS["budgets.ts"]
        GOALS["goals.ts"]
        ANALYTICS["analytics.ts"]
        ACHIEVE["achievements.ts"]
        SPLIT["split.ts"]
        RECUR["recurring.ts"]
        SETTINGS["settings.ts"]
        ONBOARD["onboarding.ts"]
    end

    subgraph Engine ["src/engine/"]
        BUDGET_ENG["budget-engine.ts"]
        GAMIFY["gamification.ts"]
        INSIGHTS["insights.ts"]
        FORECAST["forecast.ts"]
    end

    MAIN --> STORE & EVENTS & I18N & STATE & NAV & UI & TPLL & CONFIG
    MAIN --> AUTH & SHEETS
    MAIN --> DASH & TX & BUDGETS & GOALS & ANALYTICS & ACHIEVE
    MAIN --> SPLIT & RECUR & SETTINGS & ONBOARD

    TX --> STORE & BUDGET_ENG & GAMIFY
    BUDGETS --> STORE & BUDGET_ENG
    GOALS --> STORE & GAMIFY
    ANALYTICS --> STORE & FORECAST & INSIGHTS
    ACHIEVE --> STORE & GAMIFY
    DASH --> STORE & INSIGHTS
    SHEETS --> STATE
    AUTH --> STATE
```

### 4.4 Data Flow

```text
User Action (tap/submit)
  → data-action attribute
  → events.ts delegation
  → section handler (e.g., addTransaction)
  → store.ts (Proxy reactivity)
  → storeSubscribe → re-render UI
  → engine (budget recalc → gamification XP → insights)
  → sheets.ts write queue (debounced 2s)
  → Google Sheets Apps Script Web App
```

### 4.5 Google Sheets Schema

| Tab | Columns | Direction |
| --- | --- | --- |
| Transactions | Id · Date · Amount · Category · Type(income/expense) · Note · Recurring · Tags | Read + Write |
| Budgets | Id · Category · Limit · Period(weekly/monthly) · Rollover | Read + Write |
| Goals | Id · Name · TargetAmount · CurrentAmount · Deadline · Icon · Status | Read + Write |
| Config | Key · Value (user preferences) | Read + Write |
| Gamification | UserId · XP · Level · Streak · LastActive · Achievements(JSON) | Read + Write |
| SplitExpenses | Id · Title · TotalAmount · Participants(JSON) · Status · CreatedBy | Read + Write |
| Recurring | Id · TransactionTemplate(JSON) · Frequency · NextDate · Active | Read + Write |

---

## 5. Feature Specification

### 5.1 Dashboard (Home)

- **Balance card** — Total balance, income this period, expenses this period
- **Quick-add FAB** — Floating action button → fast transaction entry (amount + category, 2 taps)
- **Recent transactions** — Last 5–10 with swipe-to-delete
- **Budget health bar** — Aggregate spending vs. total budget (green/yellow/red)
- **Active goals** — Top 3 goals with visual progress jars
- **Streak & XP** — Current streak flame, level badge, XP progress bar
- **Smart insight** — One actionable tip rotated daily

### 5.2 Transactions

- **Add transaction** — Amount (₪ keypad), category (emoji grid), date, optional note
- **Category selection** — Emoji-first grid: 🍔 Food, 🚌 Transport, 🎮 Entertainment, 📚 Education, 👕 Clothes, 🏠 Rent, 💊 Health, 🎁 Gifts, 📱 Subscriptions, ➕ Custom
- **Income vs. expense** — Toggle switch, income categories: 💰 Salary, 🎓 Scholarship, 👪 Allowance, 💻 Freelance
- **Receipt scan** — Camera capture → stored as image note (local only, no OCR in v1)
- **Tags** — Optional freeform tags for filtering (#coffeeshop, #textbooks)
- **Batch operations** — Multi-select + bulk delete/re-categorize
- **Search & filter** — By date range, category, amount range, tags

### 5.3 Budgets (Envelope System)

- **Visual envelopes** — Each category is a colored "jar" that fills as you spend
- **Drag-and-drop allocation** — Drag unallocated funds into category jars
- **Period selection** — Weekly or monthly budget cycles
- **Rollover toggle** — Unspent budget carries to next period (or resets)
- **Over-budget warning** — Visual shake + toast when approaching/exceeding limit
- **Suggested budgets** — First-time: suggest 50/30/20 rule (needs/wants/savings)

### 5.4 Savings Goals

- **Visual jars** — Animated jar that fills with coins/water as you save
- **Goal creation** — Name, target amount, deadline, icon (emoji picker)
- **Fund a goal** — Transfer from balance into a goal jar
- **Goal milestones** — 25% / 50% / 75% / 100% celebrations with confetti
- **Deadline countdown** — Days remaining, required daily/weekly savings rate
- **Goal sharing** — Generate a shareable image/link of goal progress

### 5.5 Analytics & Insights

- **Spending by category** — Donut/pie chart (CSS-only, no chart library)
- **Trend line** — Weekly/monthly spending over time (SVG-based)
- **Income vs. expenses** — Bar comparison by period
- **Top spending categories** — Ranked list with percentage bars
- **Smart insights** — Auto-generated tips:
  - "You spent 40% more on food this week vs. last week"
  - "At this rate, you'll exceed your entertainment budget by Thursday"
  - "Great! You've saved ₪200 more this month than last month"
- **Forecast** — Simple linear projection: "At this rate, your goal will be reached by [date]"
- **Export** — CSV + JSON download of all transactions

### 5.6 Gamification

| Feature | Detail |
| --- | --- |
| **XP system** | Earn XP for: adding transactions (+10), staying under budget (+50/week), funding goals (+25), daily login (+5) |
| **Levels** | 1–50, themed: 🐣 Beginner → 🦅 Master → 🏆 Budget Legend |
| **Streaks** | Daily login streak with fire emoji counter (🔥 × 7) |
| **Achievements** | 30+ badges: "First Transaction", "Week Streak", "Goal Crusher", "Budget Guardian", "Savings Star" |
| **Level-up ceremony** | Full-screen confetti + sound + new title reveal |
| **Weekly challenges** | "Spend ₪0 on snacks this week" → bonus XP |
| **Leaderboard** | Optional anonymous local leaderboard (no server, localStorage only in v1) |

### 5.7 Split Expenses

- **Create split** — Title, total amount, select friends (by name)
- **Split methods** — Equal, custom amounts, percentage
- **Share via link/QR** — Generate a payment-request link or QR code
- **Track settlement** — Mark as paid/unpaid per participant
- **Friend list** — Locally stored frequent contacts

### 5.8 Recurring Transactions

- **Templates** — Define recurring income/expenses (salary, rent, subscriptions)
- **Frequency** — Daily, weekly, bi-weekly, monthly, custom
- **Auto-create** — Automatically add transaction on schedule
- **Subscription tracker** — Dedicated view: "You spend ₪X/month on subscriptions"
- **Cancellation reminder** — Alert before renewal date

### 5.9 Onboarding (First-Run)

- **Step 1** — "What's your name?" + currency selection (₪ default)
- **Step 2** — "What's your monthly income?" (slider + keypad)
- **Step 3** — "Pick your top 3 spending categories" (emoji grid, max 3)
- **Auto-setup** — Creates initial budget with 50/30/20 suggestion
- **Skip option** — "I'll figure it out" → empty slate with guided tooltips
- **Total time** — Under 30 seconds to first usable state

---

## 6. Design Principles

1. **Explicit over implicit** — `import { fn }` not `window.fn()`
2. **Lazy by default** — admin sections load on first visit only
3. **Section lifecycle** — `mount()`/`unmount()` for clean resource management
4. **Single source of truth** — reactive store drives all UI via subscriptions
5. **Progressive enhancement** — View Transitions, swipe gestures degrade gracefully
6. **Security at every layer** — sanitization + input validation + server validation
7. **Zero runtime deps** — vanilla TS/CSS, build tools as devDeps only
8. **i18n everywhere** — `t('key')` for TS, `data-i18n` for HTML
9. **Mobile-first** — design for 360 px, enhance for desktop
10. **Offline-capable** — Service Worker + localStorage + IndexedDB + write queue
11. **Fun over formal** — emoji, animations, celebrations, not spreadsheet vibes
12. **Accessible** — WCAG 2.1 AA, keyboard-complete, screen-reader friendly

---

## 7. Sprint Plan

### S0 — Project Scaffolding (v0.1.0)

| Task | Detail |
| --- | --- |
| Init project | `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts` |
| Configure linters | ESLint flat config, Stylelint, HTMLHint, markdownlint |
| GitHub setup | CI workflow, PR/issue templates, Dependabot, branch protection |
| App shell | `index.html` — RTL, Hebrew `<html lang="he" dir="rtl">`, PWA manifest |
| Service Worker | Basic offline shell caching |
| Core modules | `store.ts`, `events.ts`, `nav.ts`, `state.ts`, `dom.ts` |
| Theme system | Light + dark + AMOLED, CSS tokens, `prefers-color-scheme` auto |
| Docs | README, ARCHITECTURE, CONTRIBUTING, LICENSE (MIT), SECURITY |

**Exit criteria:** App shell renders, hash nav works, store reactivity verified, CI green, 0 lint errors.

---

### S1 — Transaction Engine (v0.2.0)

| Task | Detail |
| --- | --- |
| Domain types | `Transaction`, `Category`, `TransactionType` in `types/budget.ts` |
| Transactions section | Add/edit/delete transactions with emoji category picker |
| Quick-add FAB | Floating button → minimal 2-tap entry (amount + category) |
| Amount input | Custom ₪ keypad optimized for mobile |
| Category grid | 10 default categories with emoji icons + custom category creation |
| Local persistence | `state.ts` — save to localStorage, load on boot |
| Search & filter | Date range, category, amount range |
| Unit tests | ≥ 80% coverage for transaction CRUD + store reactivity |

**Exit criteria:** Users can add, view, edit, delete transactions. Data persists across reloads.

---

### S2 — Budget Envelopes (v0.3.0)

| Task | Detail |
| --- | --- |
| Budget types | `Budget`, `BudgetPeriod`, `BudgetAllocation` |
| Budget engine | Allocation logic, remaining calculation, rollover |
| Visual envelopes | Animated fill-level jars per category |
| Allocation UI | Drag-and-drop (or tap) unallocated funds → category jars |
| 50/30/20 suggestion | Auto-suggest split for first-time users |
| Over-budget warnings | Visual shake + red glow + toast notification |
| Period selector | Weekly / monthly toggle |
| Unit tests | Budget engine 100% covered, allocation edge cases |

**Exit criteria:** Users can set budgets per category, see visual fill levels, get warnings on overspend.

---

### S3 — Savings Goals (v0.4.0)

| Task | Detail |
| --- | --- |
| Goal types | `Goal`, `GoalMilestone`, `GoalStatus` |
| Goal creation | Name, target, deadline, emoji icon |
| Visual jars | Animated coin/water jar with fill progress |
| Fund a goal | Transfer amount from available balance → goal jar |
| Milestones | 25/50/75/100% visual celebrations |
| Deadline forecast | "You need to save ₪X/day to reach this goal" |
| Confetti effect | CSS-only confetti on milestone hit |
| Unit tests | Goal funding, milestone detection, forecast math |

**Exit criteria:** Users can create goals, fund them, see visual progress, celebrate milestones.

---

### S4 — Dashboard & Insights (v0.5.0)

| Task | Detail |
| --- | --- |
| Dashboard section | Balance card, recent transactions, budget health, active goals |
| Smart insights engine | Compare current vs. previous period, generate tips |
| Insight cards | Rotating daily insight on dashboard |
| Analytics section | Spending by category (CSS donut), trend line (SVG), top categories |
| Forecast engine | Linear projection for goals and spending |
| Export (CSV/JSON) | Download all transactions |
| Unit tests | Insight generation, forecast accuracy, chart data |

**Exit criteria:** Dashboard shows complete financial snapshot. Analytics provides actionable insights.

---

### S5 — Gamification (v0.6.0)

| Task | Detail |
| --- | --- |
| Gamification types | `XP`, `Level`, `Achievement`, `Streak`, `Challenge` |
| XP engine | Points for transactions, streaks, goals, budget compliance |
| Level system | 50 levels with themed titles and icons |
| Streak tracker | Daily login tracking with fire counter |
| Achievement system | 30+ badges with unlock conditions |
| Level-up ceremony | Full-screen animation + confetti + sound |
| Achievement hub | Dedicated section: earned/locked badges, XP history |
| Weekly challenges | Auto-generated: "No-spend day", "Log every meal expense" |
| CSS animations | Confetti, XP bar fill, badge unlock, streak flame |
| Unit tests | XP calculation, level thresholds, achievement triggers |

**Exit criteria:** Complete gamification loop. Users earn XP, level up, unlock achievements, maintain streaks.

---

### S6 — i18n + Onboarding (v0.7.0)

| Task | Detail |
| --- | --- |
| i18n system | `t('key')` in TS, `data-i18n` in HTML, RTL ↔ LTR swap |
| Hebrew strings | Full `he.json` — all UI text |
| English strings | Full `en.json` — lazy-loaded |
| Language switcher | Settings toggle + localStorage persistence |
| i18n parity check | CI script to verify key parity between locales |
| Onboarding wizard | 3-step first-run: name → income → categories → auto-budget |
| Guided tooltips | For users who skip onboarding |
| Unit tests | i18n key loading, RTL layout, onboarding state machine |

**Exit criteria:** Full Hebrew + English support. New users complete onboarding in < 30 seconds.

---

### S7 — Google Sheets Backend (v0.8.0)

| Task | Detail |
| --- | --- |
| Apps Script | Web App with doGet/doPost for CRUD operations |
| sheets.ts service | Fetch, write, write queue (debounced 2s) |
| Sync protocol | Exponential backoff, conflict resolution, retry queue |
| Schema migration | Version field in Config tab, auto-migrate on load |
| Auth integration | Anonymous local-only mode + Google OAuth for sync |
| Offline queue | Writes queued in IDB while offline, flushed on reconnect |
| Sync status UI | Sync indicator (dot: green/yellow/red) |
| Integration tests | Round-trip sync, conflict resolution, offline queue flush |

**Exit criteria:** Data syncs reliably to Google Sheets. Works fully offline, syncs when online.

---

### S8 — Split Expenses + Recurring (v0.9.0)

| Task | Detail |
| --- | --- |
| Split expenses | Create split, equal/custom division, share via link/QR |
| QR generation | CSS/SVG-based QR code (no library) or minimal dependency |
| Friend list | Local contact storage for frequent splits |
| Settlement tracking | Mark paid/unpaid per participant |
| Recurring transactions | Template creation, frequency config, auto-scheduling |
| Subscription tracker | Aggregate view of active subscriptions + total monthly cost |
| Cancellation reminders | Notification before renewal date (via push or in-app) |
| Unit tests | Split math, recurring scheduler, settlement state |

**Exit criteria:** Users can split bills and manage recurring expenses.

---

### S9 — Security + PWA + Performance (v1.0.0-rc)

| Task | Detail |
| --- | --- |
| Input sanitization | `sanitize.ts` — all user inputs, HTML entity encoding |
| CSP headers | Strict Content-Security-Policy via meta tag |
| SRI | Subresource Integrity for all bundled assets |
| Session management | Token rotation, expiry, secure storage |
| PWA polish | Install prompt, splash screen, app-like navigation |
| Performance budget | < 30 KB gzip main bundle, < 2s FCP on 3G |
| Lighthouse audit | Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, PWA ✅ |
| Bundle analysis | Manual chunks: onboarding, analytics, gamification, split |
| Accessibility audit | Full keyboard nav, ARIA labels, screen-reader testing |
| Security audit | Review all data flows, sanitization, auth paths |

**Exit criteria:** Production-ready security, performance, and accessibility. Lighthouse all green.

---

### S10 — Polish + Launch (v1.0.0)

| Task | Detail |
| --- | --- |
| Landing page | Public marketing page with screenshots, features, CTA |
| README | Comprehensive with badges, screenshots, quick-start |
| CHANGELOG | Full release history |
| Error handling | Graceful degradation for all failure modes |
| Empty states | Friendly illustrations + CTAs for every empty section |
| Loading states | Skeleton screens for all async sections |
| Haptic feedback | Vibration API for mobile (transaction add, achievement unlock) |
| Sound effects | Optional — achievement unlock, level-up, goal complete |
| Social sharing | Share goal progress as image / link |
| Final test pass | Full E2E suite, cross-browser (Chrome, Firefox, Safari) |
| Deploy | GitHub Pages, custom domain (optional), production CI |

**Exit criteria:** v1.0.0 shipped. App is usable, fun, and production-stable.

---

## 8. Post-v1.0 Roadmap

| Version | Feature | Priority | Status |
| --- | --- | --- | --- |
| v1.1.0 | Multi-currency support (10 currencies, exchange rate API, auto-convert) | High | ✅ Done |
| v1.2.0 | Push notifications — bill reminders, streak risk, budget warnings, goal milestones | High | ✅ Done |
| v1.3.0 | Theme scheduling — auto dark/light by time of day | Medium | ✅ Done |
| v1.4.0 | Receipt capture — camera image + IndexedDB storage + compression | Medium | ✅ Done |
| v1.5.0 | Family/group mode — roles, permissions, spending limits, invite codes | Medium | ✅ Done |
| v1.6.0 | Test suite consolidation and performance (see detailed plan below) | High | |
| v1.7.0 | .github developer-experience suite — instructions, custom agents, workflows, MCP servers, skills (see detailed plan below) | High | |
| v1.8.0 | Tools-level configurations — shared MyScripts tooling (see detailed plan below) | High | |
| v1.9.0 | Configuration, docs & environment — VS Code/GitHub latest standards + SVG diagrams (see detailed plan below) | High | |
| v2.0.0 | Cloudflare Worker backend (replace Apps Script for scale) | Future | |
| v2.1.0 | Bank CSV import (Hapoalim, Leumi, Discount parsers) | Future | |
| v2.2.0 | AI insights (on-device, WebNN/ONNX) — spending pattern detection | Future | |
| v2.3.0 | Multi-device sync via Cloudflare KV | Future | |

---

### v1.6.0 — Test Suite Consolidation & Performance

**Goal:** Reduce test count, eliminate duplication, and improve test runner performance while maintaining or increasing effective coverage.

#### Problem Statement

The test suite has grown organically with each feature sprint. Several patterns now hurt maintainability and speed:

1. **Duplicate coverage** — the same utility (e.g. `sanitize`, `stripTags`) is tested in both a dedicated file and a general `utils.test.ts`.
2. **Heavy environment overhead** — tests that don't need DOM APIs still run under `happy-dom`, adding ~500 ms startup per file.
3. **Leaked async work** — timers, intervals, and service-layer side effects bleed between tests, causing flaky results and slow teardown.
4. **Repeated fixture setup** — many test files re-create the same store/localStorage mocks inline instead of sharing a reusable harness.

#### Action Plan

| # | Action | Rationale | Estimated Impact |
| --- | --- | --- | --- |
| 1 | **Default Vitest environment to `node`** | Only tests needing real DOM APIs should pay the `happy-dom` cost. Add `// @vitest-environment happy-dom` per-file where truly needed. | -60–70% environment startup time |
| 2 | **Deduplicate overlapping test files** | Remove utility/engine tests that are already covered in a dedicated `*.test.ts` file (e.g. sanitize tests in both `utils.test.ts` and `sanitize.test.ts`). | Fewer tests to maintain, no coverage loss |
| 3 | **Extract shared test fixtures** | Create `tests/helpers/` with reusable localStorage mock, store factory, and common transaction/budget fixtures. Use `beforeEach` instead of inline recreation per `it()`. | Less boilerplate, faster authoring |
| 4 | **Fix timer/listener leaks** | Replace `setTimeout(..., 0)` in mocks with `queueMicrotask`. Add `afterEach` cleanup (`destroySheets()`, `vi.restoreAllMocks()`, etc.) in every service test. | Eliminates flaky failures and slow exit |
| 5 | **Extract pure logic from section tests** | Move testable state functions (e.g. `isOnboardingDone`) into `src/core/` so tests can import directly without needing DOM or dynamic `import()`. | Simpler tests, no environment overhead |
| 6 | **Consolidate per-engine fixture setup** | Each engine test file should use a single `beforeEach` that provisions a clean localStorage + crypto stub, rather than repeating in every `describe` block. | Reduced LOC, consistent setup |
| 7 | **Add targeted test run scripts** | Add `npm run test:changed` (Vitest `--changed`) for pre-commit use, so developers don't need the full suite for every save. | Faster feedback loop |
| 8 | **Enforce no-leak CI gate** | Add `--pool=forks --poolOptions.forks.singleFork` or similar isolation if intermittent failures persist; consider `--reporter=hanging-process` in CI. | CI stability |

#### Success Criteria

| Metric | Before | Target |
| --- | --- | --- |
| Full suite wall-clock time | ~170 s | < 20 s |
| Environment setup cost | ~500 s (aggregate across files) | < 30 s |
| Number of test files using `happy-dom` | all (global default) | ≤ 5 (only service/section tests with real DOM) |
| Duplicate test assertions removed | — | ≥ 20 |
| Leaked timer/interval warnings | occasional | 0 |
| Test count | ~296 | ~280 (fewer duplicates, same coverage) |
| Statement coverage | ≥ 80% | ≥ 80% (maintained) |

#### Implementation Order

1. Switch global Vitest environment to `node` and add per-file pragmas where failures appear.
2. Identify and remove duplicate test blocks (automated with a grep for identical `expect()` chains).
3. Fix leaked timers in `sync.test.ts` and any other service tests.
4. Extract `onboarding-state` (and similar) into `src/core/` for direct import testing.
5. Create `tests/helpers/mocks.ts` with shared localStorage/crypto/store factories.
6. Consolidate per-engine `beforeEach` setup.
7. Add `test:changed` script to `package.json`.
8. Validate full suite runtime < 20 s in CI.

---

### v1.7.0 — .github Developer-Experience Suite (Full Implementation)

**Goal:** Elevate `.github/` from basic scaffolding to a production-grade developer-experience layer that fully implements the latest GitHub Copilot capabilities: repository & path-specific custom instructions, custom agent profiles (`.agent.md`), cloud agent MCP server integration, `copilot-setup-steps.yml` environment customization, workflow automation, Dependabot, and issue/PR templates.

#### Problem Statement

The current `.github/` directory has a working foundation but is significantly behind the latest GitHub platform capabilities:

1. **Instructions lack depth** — `copilot-instructions.md` covers project conventions but doesn't include structured decision trees, stop conditions, validated build sequences, or model-specific guidance. GitHub now recommends detailed build/test/validate instructions so agents can work without exploration.
2. **No custom agent profiles** — The repo has an `AGENTS.md` file with generic playbooks, but GitHub now supports **custom agent profiles** (`.github/agents/*.agent.md`) with YAML frontmatter (`name`, `description`, `tools`, `mcp-servers`, `model`, `target`, `disable-model-invocation`). These are selectable in VS Code, JetBrains, GitHub.com cloud agent, and Copilot CLI. The old `AGENTS.md` should be kept for general guidance but supplemented with concrete `.agent.md` profiles.
3. **Scoped instructions are minimal** — Only 3 `instructions/*.instructions.md` files exist (TypeScript, workflows, docs). Missing: CSS/styles, tests, services, engine logic, i18n, security. The `excludeAgent` frontmatter property (to scope instructions to `"code-review"` or `"cloud-agent"` only) is not used.
4. **Workflow coverage gaps** — CI deploys inline but dedicated `codeql.yml`, `release.yml`, `dependabot-automerge.yml`, `labeler.yml` workflows are missing. No `copilot-setup-steps.yml` exists for cloud agent environment setup.
5. **Skills are declarative only** — `skills.md` lists capability descriptions but doesn't provide executable procedures with validation commands. With custom agents now available, skill-like behaviors should be encoded as agent profiles with restricted tool sets.
6. **MCP servers are documentation-only** — `mcp-servers.md` describes recommended servers but neither `.vscode/mcp.json` (for VS Code agent mode) nor cloud agent MCP configuration (via repo Settings > Copilot > Cloud agent) is shipped. The built-in GitHub MCP server (with `repos`, `issues`, `pull_requests`, `actions`, `code_security`, `web_search` toolsets) and Playwright MCP server are available out-of-box for cloud agent but not documented for local use.
7. **No cloud agent environment** — `copilot-setup-steps.yml` (the workflow that customizes the cloud agent runner) does not exist. The repo's shared-tooling model requires a bootstrap step that the cloud agent won't know about without this file.
8. **No Dependabot or PR/issue templates** — Missing `dependabot.yml`, `ISSUE_TEMPLATE/`, and `PULL_REQUEST_TEMPLATE.md`.

#### What Changed in GitHub's Platform (Reference)

| Capability | Current GitHub Feature | Our Status |
| --- | --- | --- |
| Repository-wide instructions | `.github/copilot-instructions.md` — consumed by Copilot Chat, code review, cloud agent, CLI | ✅ Exists, needs expansion |
| Path-specific instructions | `.github/instructions/*.instructions.md` with `applyTo` glob + optional `excludeAgent` frontmatter | ⚠️ 3 files, no `excludeAgent` usage |
| Custom agent profiles | `.github/agents/*.agent.md` with YAML frontmatter (`name`, `description`, `tools`, `mcp-servers`, `model`, `target`) — selectable in VS Code, JetBrains, GitHub.com, CLI | ❌ Not created |
| Agent guide (general) | `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` — nearest file in directory tree wins, used by cloud agent | ✅ Exists, keep as general guide |
| Cloud agent MCP config | JSON in repo Settings > Copilot > Cloud agent. Supports `local`, `stdio`, `http`, `sse` types. Built-in GitHub + Playwright MCP servers. `COPILOT_MCP_*` secrets in `copilot` environment | ❌ Not configured |
| VS Code MCP config | `.vscode/mcp.json` — per-repo MCP server wiring for VS Code agent mode | ❌ Not shipped |
| Cloud agent environment | `.github/workflows/copilot-setup-steps.yml` — installs tools/deps before agent runs | ❌ Not created |
| Custom agent tool aliases | `execute`/`read`/`edit`/`search`/`agent`/`web`/`todo` — built-in tool references in agent profiles | ❌ Not used |
| Out-of-box MCP servers | `github/*` (read-only repo tools) + `playwright/*` (localhost browser) available to cloud agent by default | ❌ Not documented |

#### Action Plan

##### A. Instructions (copilot-instructions.md + path-specific)

| # | Action | Detail |
| --- | --- | --- |
| A1 | **Expand `copilot-instructions.md`** | Add: (a) validated build/test/lint command sequences with preconditions, (b) decision trees for common tasks (add feature, fix bug, refactor, write test), (c) stop conditions and quality gates, (d) note that cloud agent must run `npm install --no-save typescript vite vitest happy-dom @vitest/coverage-v8` to bootstrap (matching `ci.yml`), (e) explicit file inventory of config entry points. Target ≤ 2 pages per GitHub's recommendation. |
| A2 | **Add `instructions/css.instructions.md`** | `applyTo: "src/styles/**/*.css"`. Rules: `@layer` ordering (tokens → base → layout → components → themes → a11y → animations → gamification), CSS custom properties via `tokens.css`, RTL-first with `logical` properties, `color-mix()` for theme variants, no preprocessor, no `!important`. |
| A3 | **Add `instructions/tests.instructions.md`** | `applyTo: "tests/**/*.ts"`. Rules: default to `node` environment, add `// @vitest-environment happy-dom` only when DOM APIs are needed, clean up timers/listeners in `afterEach`, use shared fixtures from `tests/helpers/`, prefer `vi.fn()` over manual stubs, no `window.*` globals in engine tests. |
| A4 | **Add `instructions/services.instructions.md`** | `applyTo: "src/services/**/*.ts"`. Rules: side-effect isolation (no direct DOM), retry with exponential backoff for network calls, debounced write queues, error boundaries that surface to UI via events, offline-first queue pattern. |
| A5 | **Add `instructions/engine.instructions.md`** | `applyTo: "src/engine/**/*.ts"`. Rules: pure functions (no DOM, no `document`, no `window`), all inputs via parameters, deterministic outputs, 100% unit-testable without `happy-dom`. |
| A6 | **Add `instructions/i18n.instructions.md`** | `applyTo: "src/i18n/**/*.json,src/core/i18n.ts"`. Rules: Hebrew keys are primary, English lazy-loaded, flat key structure `section.element.state`, run `node scripts/check-i18n-parity.mjs` after any key change, no hardcoded user-visible strings in `.ts` files. |
| A7 | **Add `instructions/security.instructions.md`** | `applyTo: "src/utils/sanitize.ts,src/utils/validators.ts,src/services/auth.ts"`. Rules: sanitize all user input before DOM insertion, validate at system boundaries (form submit, API response, CSV import), CSP meta tag in `index.html`, no `innerHTML` with unsanitized data, token rotation for auth. |
| A8 | **Enhance existing instruction files** | Add `excludeAgent` frontmatter where appropriate: `docs.instructions.md` → `excludeAgent: "code-review"` (docs rules are for authoring agents, not code review). Enhance `typescript.instructions.md` with import ordering conventions and module boundary rules. Enhance `workflows.instructions.md` with `copilot-setup-steps.yml` guidance and SHA-pinning requirements. |

##### B. Custom Agent Profiles (.github/agents/)

| # | Action | Detail |
| --- | --- | --- |
| B1 | **Create `agents/implement.agent.md`** | `name: implement`, `description: Implements features, fixes bugs, and refactors code following BudgetManager architecture`, `tools: ["read", "edit", "search", "execute"]`. Prompt: layer-aware implementation (sections for UI, engine for logic, services for side effects), must run `npx vitest run` before completing, must not weaken types or lint rules. |
| B2 | **Create `agents/test-specialist.agent.md`** | `name: test-specialist`, `description: Writes and improves unit tests, identifies coverage gaps, fixes flaky tests`, `tools: ["read", "edit", "search", "execute"]`. Prompt: focus on `tests/` only, do not modify production code unless specifically asked, use `node` environment by default, check coverage with `npx vitest run --coverage`. |
| B3 | **Create `agents/reviewer.agent.md`** | `name: reviewer`, `description: Reviews code changes for architecture compliance, type safety, security, and test coverage`, `tools: ["read", "search"]`, `disable-model-invocation: true` (manual selection only). Prompt: check layer boundaries, verify sanitization of user input, confirm i18n key parity, verify no leaked timers in tests. |
| B4 | **Create `agents/docs-writer.agent.md`** | `name: docs-writer`, `description: Writes and updates documentation, README, ARCHITECTURE, CHANGELOG, and inline JSDoc`, `tools: ["read", "edit", "search"]`. Prompt: use verified commands only, call out known validation failures, keep docs aligned with current repo state. |
| B5 | **Create `agents/explorer.agent.md`** | `name: explorer`, `description: Read-only research agent for codebase exploration and architecture questions`, `tools: ["read", "search"]`, `disable-model-invocation: true`. Prompt: never edit files, report findings with file paths and line numbers, summarize architecture decisions. |
| B6 | **Create `agents/ci-debugger.agent.md`** | `name: ci-debugger`, `description: Diagnoses CI failures, workflow issues, and build problems`, `tools: ["read", "search", "execute", "github/*"]`, `mcp-servers` section wiring the GitHub MCP for workflow run access. Prompt: check workflow logs, reproduce failures locally, suggest minimal fixes. |

##### C. MCP Server Configuration

| # | Action | Detail |
| --- | --- | --- |
| C1 | **Ship `.vscode/mcp.json`** | Configure for VS Code agent mode: (a) GitHub MCP server via `npx @anthropic-ai/github-mcp-server` or the GitHub remote MCP endpoint, (b) Fetch MCP server via `uvx mcp-server-fetch` for documentation lookup. Pin package versions. Include `inputs` for API tokens with VS Code secret prompts. |
| C2 | **Configure cloud agent MCP** | Document the JSON config to paste into repo Settings > Copilot > Cloud agent. Include: (a) customized GitHub MCP server with `X-MCP-Toolsets: repos,issues,pull_requests,actions,code_security,web_search` header for wider access, (b) tool allowlist (read-only tools only for safety). Document the `COPILOT_MCP_GITHUB_PERSONAL_ACCESS_TOKEN` secret setup in the `copilot` environment. |
| C3 | **Update `mcp-servers.md`** | Rewrite from recommendations to concrete configuration. Document: (a) VS Code local config (`.vscode/mcp.json`), (b) cloud agent repo-level JSON config, (c) built-in servers (GitHub read-only + Playwright localhost), (d) secret management via `copilot` environment with `COPILOT_MCP_*` prefix, (e) validation steps (assign issue to Copilot → check MCP server logs → verify tools listed). |

##### D. Cloud Agent Environment

| # | Action | Detail |
| --- | --- | --- |
| D1 | **Create `copilot-setup-steps.yml`** | Workflow that runs before cloud agent starts. Steps: (a) checkout, (b) setup Node 22, (c) `npm install --no-save typescript vite vitest happy-dom @vitest/coverage-v8` (same as `ci.yml` bootstrap), (d) install `uvx` if Fetch MCP server is configured. Use `workflow_dispatch` trigger, `permissions: contents: read`, `timeout-minutes: 10`. |

##### E. Skills → Executable Agent Behaviors

| # | Action | Detail |
| --- | --- | --- |
| E1 | **Rewrite `skills.md` as executable reference** | Convert each skill into: trigger phrase, required context (which files to read), step-by-step procedure, validation command, expected output. Skills: (a) PWA audit (`npx lighthouse --only-categories=pwa`), (b) bundle-size check (`npx vite build && stat dist/assets/index-*.js`), (c) i18n parity (`node scripts/check-i18n-parity.mjs`), (d) accessibility audit (`npx lighthouse --only-categories=accessibility`), (e) security scan (`npm audit --audit-level=moderate`). |
| E2 | **Encode repeatable skills as agent profiles** | For skills that are used frequently, create dedicated `.agent.md` files with restricted tool sets. Example: `agents/i18n-checker.agent.md` with `tools: ["read", "search", "execute"]` and a prompt that runs the parity script and reports mismatches. |

##### F. Workflows

| # | Action | Detail |
| --- | --- | --- |
| F1 | **Add `workflows/codeql.yml`** | JavaScript/TypeScript CodeQL analysis. Trigger on push to `main` + weekly schedule. Use `github/codeql-action/init@v3`, `github/codeql-action/analyze@v3`. Permissions: `security-events: write`. |
| F2 | **Add `workflows/release.yml`** | Trigger on tag push `v*`. Create GitHub Release with auto-generated release notes. Upload `dist/` as release asset. Use `softprops/action-gh-release@v2` or `actions/create-release`. |
| F3 | **Add `workflows/dependabot-automerge.yml`** | Auto-approve + auto-merge Dependabot PRs for patch-level updates. Use `dependabot/fetch-metadata@v2` + `gh pr merge --auto --squash`. Permissions: `contents: write, pull-requests: write`. |
| F4 | **Add `workflows/labeler.yml`** | PR auto-labeling by changed paths. Use `actions/labeler@v5`. Labels: `core`, `engine`, `sections`, `services`, `styles`, `tests`, `docs`, `ci`, `i18n`. |
| F5 | **Enhance `ci.yml`** | Add TypeScript typecheck job (allowed to fail as advisory), cache `node_modules` with `actions/cache@v4`, add Lighthouse CI job for performance/PWA gates on PRs. |

##### G. Dependabot + Templates

| # | Action | Detail |
| --- | --- | --- |
| G1 | **Add `dependabot.yml`** | `version: 2`. Ecosystems: (a) `npm` — weekly, open PRs to `main`, prefix `deps:`, max 10 open, (b) `github-actions` — monthly, prefix `ci:`, max 5 open. Assignees: repo owner. |
| G2 | **Add `ISSUE_TEMPLATE/bug_report.yml`** | Structured form: description, steps to reproduce, expected vs. actual behavior, browser/OS, screenshots. |
| G3 | **Add `ISSUE_TEMPLATE/feature_request.yml`** | Structured form: problem statement, proposed solution, alternatives considered, affected sections. |
| G4 | **Add `PULL_REQUEST_TEMPLATE.md`** | Checklist: description of change, related issue, tests added/updated, `npm test` passes, `npm run typecheck` checked, screenshots (if UI), no new runtime deps, i18n keys added to both locales. |
| G5 | **Add `.github/labeler.yml`** | Path-to-label mapping for `actions/labeler`: `src/core/**` → `core`, `src/engine/**` → `engine`, `src/sections/**` → `ui`, `src/services/**` → `services`, `src/styles/**` → `styles`, `tests/**` → `tests`, `.github/**` → `ci`, `src/i18n/**` → `i18n`. |

##### H. Cleanup + Version-Lock

| # | Action | Detail |
| --- | --- | --- |
| H1 | **Pin all action versions** | Audit every `uses:` in all workflow files. Pin to SHA or `@vN` major. Current status: `checkout@v5`, `setup-node@v4`, `upload-artifact@v4`, `configure-pages@v5`, `upload-pages-artifact@v3`, `deploy-pages@v4`, `download-artifact@v4`. Verify these are latest major versions. |
| H2 | **Update `AGENTS.md`** | Keep as the general agent guide (GitHub uses nearest `AGENTS.md` in directory tree). Add cross-references to the new `.github/agents/*.agent.md` profiles. Add stop conditions and validation expectations. |
| H3 | **Update `workflows/README.md`** | Document all workflows (ci, codeql, release, dependabot-automerge, labeler, copilot-setup-steps). Add branch protection recommendations (require PR review, require status checks, require linear history). |

#### File Inventory (Target State)

```text
.github/
├── copilot-instructions.md          # Expanded: decision trees, validated commands, stop conditions
├── AGENTS.md                        # General agent guide + cross-refs to agent profiles
├── skills.md                        # Executable skill reference with validation commands
├── mcp-servers.md                   # Concrete MCP config for VS Code + cloud agent + secrets
├── dependabot.yml                   # npm weekly + GitHub Actions monthly
├── labeler.yml                      # Path-to-label mapping for actions/labeler
├── ISSUE_TEMPLATE/
│   ├── bug_report.yml               # Structured bug form
│   └── feature_request.yml          # Feature request form
├── PULL_REQUEST_TEMPLATE.md         # PR checklist
├── agents/
│   ├── implement.agent.md           # NEW — feature/bugfix/refactor agent
│   ├── test-specialist.agent.md     # NEW — test writing + coverage agent
│   ├── reviewer.agent.md            # NEW — read-only code review agent
│   ├── docs-writer.agent.md         # NEW — documentation agent
│   ├── explorer.agent.md            # NEW — read-only research agent
│   ├── ci-debugger.agent.md         # NEW — CI failure diagnosis agent
│   └── i18n-checker.agent.md        # NEW — i18n parity validation agent
├── instructions/
│   ├── typescript.instructions.md   # Enhanced: import ordering, module boundaries
│   ├── workflows.instructions.md    # Enhanced: copilot-setup-steps, SHA-pinning
│   ├── docs.instructions.md         # Enhanced: excludeAgent for code-review
│   ├── css.instructions.md          # NEW — @layer, tokens, RTL, logical properties
│   ├── tests.instructions.md        # NEW — Vitest patterns, environment, fixtures
│   ├── services.instructions.md     # NEW — side-effect isolation, retry, queue
│   ├── engine.instructions.md       # NEW — pure logic, no DOM, testability
│   ├── i18n.instructions.md         # NEW — key naming, parity, lazy-load
│   └── security.instructions.md     # NEW — sanitize, CSP, auth patterns
└── workflows/
    ├── ci.yml                       # Enhanced: cache, typecheck advisory, Lighthouse CI
    ├── copilot-setup-steps.yml      # NEW — cloud agent environment bootstrap
    ├── codeql.yml                   # NEW — JavaScript/TypeScript security scanning
    ├── release.yml                  # NEW — auto-release on tag push
    ├── dependabot-automerge.yml     # NEW — auto-merge patch Dependabot PRs
    ├── labeler.yml                  # NEW — PR auto-labeling by path
    └── README.md                    # Enhanced: all workflows + branch protection docs

.vscode/
└── mcp.json                         # NEW — GitHub + Fetch MCP servers for VS Code
```

#### Success Criteria

| Metric | Before | Target |
| --- | --- | --- |
| Scoped instruction files | 3 | 9 (+ `excludeAgent` on 1) |
| Custom agent profiles (`.agent.md`) | 0 | 7 (implement, test, review, docs, explore, ci-debug, i18n) |
| Workflow files | 1 (`ci.yml`) | 7 (ci, copilot-setup-steps, codeql, release, dependabot-automerge, labeler, README) |
| Executable skill definitions | 0 | 5 (PWA, bundle-size, i18n parity, a11y, security) |
| VS Code MCP config (`.vscode/mcp.json`) | none | configured + documented |
| Cloud agent MCP config | none | documented JSON + `copilot` environment secrets |
| Cloud agent environment (`copilot-setup-steps.yml`) | none | bootstraps Node + tools |
| PR/issue templates | none | 3 (bug, feature, PR) |
| Dependabot config | none | npm weekly + Actions monthly |
| Third-party action versions pinned | partial (`@vN`) | 100% (`@vN` or SHA) |

#### Implementation Order

1. Create `.github/workflows/copilot-setup-steps.yml` — unblocks cloud agent for all subsequent work.
2. Expand `copilot-instructions.md` with validated build sequences, decision trees, and stop conditions.
3. Create the 7 custom agent profiles under `.github/agents/`.
4. Create the 6 new scoped `instructions/*.instructions.md` files and enhance the 3 existing ones.
5. Ship `.vscode/mcp.json` with GitHub + Fetch MCP servers.
6. Rewrite `mcp-servers.md` with concrete VS Code and cloud agent configurations.
7. Add `codeql.yml`, `release.yml`, `dependabot-automerge.yml`, `labeler.yml` workflows.
8. Enhance `ci.yml` with caching, advisory typecheck, and Lighthouse CI.
9. Rewrite `skills.md` to executable format with validation commands.
10. Add `dependabot.yml`, `labeler.yml` (root), PR/issue templates.
11. Update `AGENTS.md` with cross-references to agent profiles and stop conditions.
12. Audit and pin all action versions across all workflow files.
13. Update `workflows/README.md` with full workflow inventory and branch protection recommendations.

---

### v1.8.0 — Tools-Level Configurations (Shared MyScripts Tooling)

**Goal:** Place all common development tools and their base configurations under the shared `MyScripts/` workspace root (`C:\Users\ryair\OneDrive - Intel Corporation\Documents\MyScripts\`), keeping only project-specific overrides and entry-point wiring inside each workspace (e.g. `BudgetManager/`). This enables consistent tooling across every project under `MyScripts/` with minimal per-repo duplication.

#### Problem Statement

The shared-tooling model is partially implemented but inconsistent:

1. **Partial coverage** — ESLint, TypeScript, Vitest, Stylelint, and HTMLHint have shared bases in `../tooling/`, but several tools are missing from the shared layer (Prettier, Playwright, commitlint, lint-staged, EditorConfig).
2. **Markdownlint lives in root, not `tooling/`** — `.markdownlint.json` sits directly in `MyScripts/` instead of `tooling/markdownlint/base.json`, breaking the consistent `tooling/<tool>/` convention.
3. **No shared Vite base** — each project defines `vite.config.ts` from scratch. Common settings (target, minification, source maps, asset inlining threshold) should be shareable.
4. **No shared Playwright base** — E2E config will be duplicated once multiple projects add Playwright.
5. **Dependency management is implicit** — `package.json` documents that devDeps live in the parent workspace, but there is no lockfile validation or script to verify the workspace bootstrap is correct.
6. **No tooling versioning or changelog** — when a shared base config changes, downstream projects have no visibility into what changed or why.
7. **EditorConfig is local** — `.editorconfig` is duplicated per project instead of shared.

#### Architecture: Shared vs. Local

```text
MyScripts/                               ← Workspace root
├── package.json                         ← All devDependencies (Vite, Vitest, ESLint, etc.)
├── package-lock.json                    ← Single lockfile for all projects
├── .editorconfig                        ← Shared editor settings (indent, EOL, charset)
├── tooling/
│   ├── README.md                        ← Tooling docs: how to consume, how to override
│   ├── CHANGELOG.md                     ← Log of shared config changes
│   ├── eslint/
│   │   ├── base.mjs                     ← Core rules (existing)
│   │   └── web-ts-app.mjs              ← Browser + TypeScript preset (existing)
│   ├── tsconfig/
│   │   └── base-typescript.json         ← Strict TS base (existing)
│   ├── vitest/
│   │   ├── base.mjs                     ← Shared Vitest config (existing)
│   │   └── base.d.mts                   ← Type declarations (existing)
│   ├── stylelint/
│   │   └── base.json                    ← CSS rules (existing)
│   ├── htmlhint/
│   │   ├── .htmlhintrc                  ← HTMLHint rules (existing)
│   │   └── base.json                    ← HTMLHint base (existing)
│   ├── markdownlint/
│   │   └── base.json                    ← NEW — move from MyScripts/.markdownlint.json
│   ├── vite/
│   │   └── base.mjs                     ← NEW — shared Vite defaults
│   ├── playwright/
│   │   └── base.ts                      ← NEW — shared Playwright config
│   ├── prettier/
│   │   └── base.json                    ← NEW — shared formatting rules
│   ├── commitlint/
│   │   └── base.mjs                     ← NEW — conventional commit rules
│   └── lint-staged/
│       └── base.mjs                     ← NEW — pre-commit hook config
├── BudgetManager/
│   ├── eslint.config.mjs               ← Imports ../tooling/eslint/web-ts-app.mjs + local overrides
│   ├── tsconfig.json                    ← Extends ../tooling/tsconfig/base-typescript.json + local paths
│   ├── vitest.config.ts                 ← Spreads ../tooling/vitest/base.mjs + local test paths
│   ├── vite.config.ts                   ← Spreads ../tooling/vite/base.mjs + local chunks/aliases
│   ├── .stylelintrc.json               ← Extends ../tooling/stylelint/base.json + local overrides
│   ├── playwright.config.ts            ← Imports ../tooling/playwright/base.ts + local URLs/selectors
│   └── package.json                     ← Scripts only, no devDependencies
├── FamilyDashBoard/                     ← Another consumer of shared tooling
│   ├── eslint.config.mjs
│   ├── tsconfig.json
│   └── ...
└── Wedding/                             ← Another consumer of shared tooling
    ├── eslint.config.mjs
    ├── tsconfig.json
    └── ...
```

#### Shared vs. Local Decision Matrix

| Configuration | Shared (`tooling/`) | Local (per-project) | Rationale |
| --- | --- | --- | --- |
| ESLint core rules | ✅ `eslint/base.mjs` | Override-only entry point | Rules are universal across TS projects |
| TypeScript `compilerOptions` | ✅ `tsconfig/base-typescript.json` | `paths`, `include`, `outDir` | Strict mode + target are shared; paths are project-specific |
| Vitest environment + globals | ✅ `vitest/base.mjs` | Test paths, `setupFiles`, coverage thresholds | Runner config is shared; file layout varies per project |
| Vite target + minification | ✅ `vite/base.mjs` | Entry points, aliases, manual chunks, plugins | Build target is common; chunking is project-specific |
| Stylelint rules | ✅ `stylelint/base.json` | Ignore patterns, project-specific overrides | CSS conventions are workspace-wide |
| HTMLHint rules | ✅ `htmlhint/base.json` | None needed | HTML rules are universal |
| Markdownlint rules | ✅ `markdownlint/base.json` | None needed | Markdown style is workspace-wide |
| Playwright base config | ✅ `playwright/base.ts` | `baseURL`, project-specific selectors | Browser matrix + timeouts are shared |
| Prettier formatting | ✅ `prettier/base.json` | None needed | Formatting must be consistent everywhere |
| Commitlint rules | ✅ `commitlint/base.mjs` | Scope allowlists per project | Commit format is workspace-wide |
| lint-staged hooks | ✅ `lint-staged/base.mjs` | Per-project file globs | Hook structure is shared; paths differ |
| EditorConfig | ✅ Root `.editorconfig` | None (remove local copies) | Indent + EOL must be consistent |
| `.gitignore` patterns | ❌ | ✅ Per-project | Each project has unique build outputs |
| `vite.config.ts` chunks | ❌ | ✅ Per-project | Chunk strategy depends on feature modules |
| `package.json` scripts | ❌ | ✅ Per-project | Scripts reference local entry points |

#### Action Plan

| # | Action | Detail |
| --- | --- | --- |
| 1 | **Create `tooling/README.md`** | Document the shared tooling model: directory layout, how to consume a base config, how to add project-specific overrides, and how to contribute changes to a shared base. |
| 2 | **Create `tooling/CHANGELOG.md`** | Track changes to shared configs so downstream projects know when and why a base changed. |
| 3 | **Move markdownlint to `tooling/`** | Move `MyScripts/.markdownlint.json` → `tooling/markdownlint/base.json`. Update all project `lint:md` scripts to reference the new path. |
| 4 | **Create `tooling/vite/base.mjs`** | Extract common Vite settings: `build.target`, `build.minify`, `build.sourcemap`, `build.assetsInlineLimit`, `server.open`, `css.devSourcemap`. Each project's `vite.config.ts` spreads this base and adds local chunks, aliases, and plugins. |
| 5 | **Create `tooling/playwright/base.ts`** | Shared Playwright config: browser matrix (Chromium + Firefox), timeouts, retry policy, reporter settings. Each project extends with its `baseURL` and project-specific selectors. |
| 6 | **Create `tooling/prettier/base.json`** | Shared formatting rules: `printWidth`, `singleQuote`, `trailingComma`, `tabWidth`, `semi`. Projects consume via `.prettierrc` that extends the base, or directly in `package.json`. |
| 7 | **Create `tooling/commitlint/base.mjs`** | Conventional commit enforcement: type allowlist (`feat`, `fix`, `docs`, `chore`, `refactor`, `test`, `ci`, `perf`, `style`), max header length, body rules. Each project can extend with a project-specific scope allowlist. |
| 8 | **Create `tooling/lint-staged/base.mjs`** | Shared pre-commit hook config: run ESLint on `*.ts`, Stylelint on `*.css`, Prettier on all supported files, markdownlint on `*.md`. Export a factory function that accepts project-specific globs. |
| 9 | **Consolidate `.editorconfig`** | Move to a single `MyScripts/.editorconfig` at the workspace root. Remove any per-project copies. Ensure all projects inherit: `indent_style = space`, `indent_size = 2`, `end_of_line = lf`, `charset = utf-8`, `trim_trailing_whitespace = true`, `insert_final_newline = true`. |
| 10 | **Add workspace bootstrap validation** | Create `scripts/check-workspace.mjs` in `MyScripts/` that verifies: (a) `node_modules/` exists at the root, (b) all expected shared configs are present in `tooling/`, (c) each project's config correctly references its shared base. Run this in CI before per-project jobs. |
| 11 | **Update BudgetManager `vite.config.ts`** | Refactor to import and spread `../tooling/vite/base.mjs`, keeping only local overrides (manual chunks, aliases, PWA plugin config). |
| 12 | **Update all project `package.json` scripts** | Ensure every lint/test/build script references the correct `tooling/` path. Standardize script names across projects (`lint:js`, `lint:css`, `lint:md`, `lint:html`, `typecheck`, `test`, `build`). |
| 13 | **Document the model in each project's README** | Add a "Tooling" or "Development Setup" section explaining: run `npm install` from `MyScripts/`, shared configs live in `../tooling/`, local configs contain overrides only. |

#### Migration Guide (Per-Project)

For each project under `MyScripts/` that adopts the shared tooling:

1. Remove local devDependencies from `package.json` (if any remain).
2. Update config files to `extends`/`import` from `../tooling/<tool>/base.*`.
3. Keep only project-specific overrides in local configs.
4. Remove local `.editorconfig` (inherited from root).
5. Update `lint:md` scripts to point to `../tooling/markdownlint/base.json`.
6. Verify with `npm run lint:js && npm run lint:css && npm run lint:md && npm run typecheck && npm test`.

#### Success Criteria

| Metric | Before | Target |
| --- | --- | --- |
| Shared tooling configs in `tooling/` | 5 (ESLint, TS, Vitest, Stylelint, HTMLHint) | 10 (+ markdownlint, Vite, Playwright, Prettier, commitlint) |
| Config files duplicated across projects | ~5 per project | 0 (all extend shared bases) |
| Markdownlint location | `MyScripts/.markdownlint.json` (inconsistent) | `tooling/markdownlint/base.json` (consistent) |
| Shared Vite base | none | `tooling/vite/base.mjs` consumed by all web projects |
| Root `.editorconfig` | per-project copies | single root file, no local copies |
| Tooling documentation | none | `tooling/README.md` + `tooling/CHANGELOG.md` |
| Workspace bootstrap validation | manual | automated `check-workspace.mjs` script |
| Consistent script names across projects | partial | 100% (`lint:js`, `lint:css`, `lint:md`, `lint:html`, `typecheck`, `test`, `build`) |

#### Implementation Order

1. Create `tooling/README.md` and `tooling/CHANGELOG.md` documenting the shared model.
2. Move markdownlint config into `tooling/markdownlint/base.json` and update all project scripts.
3. Create `tooling/vite/base.mjs` and migrate BudgetManager's `vite.config.ts`.
4. Create `tooling/prettier/base.json` and wire into all projects.
5. Consolidate `.editorconfig` to the workspace root.
6. Create `tooling/playwright/base.ts` (needed before BudgetManager adds E2E in S9).
7. Create `tooling/commitlint/base.mjs` and `tooling/lint-staged/base.mjs`.
8. Build `scripts/check-workspace.mjs` bootstrap validator.
9. Update all project README files with shared-tooling documentation.
10. Validate every project: `npm run lint:js && npm run lint:css && npm run lint:md && npm run typecheck && npm test`.

---

### v1.9.0 — Configuration, Documents & Environment (VS Code / GitHub Latest Standards + SVG Diagrams)

**Goal:** Bring all configuration files, documentation, and VS Code workspace environment up to the latest VS Code and GitHub standards (April 2026). Replace text-based diagrams with SVG graphical representations for architecture, data flow, and dependency graphs in all documentation.

#### Problem Statement

The workspace has functional configs but several gaps versus current best practices:

1. **`.vscode/settings.json` is empty** — No workspace-specific editor settings, no formatter config, no language-specific rules, no file associations, no search/exclude patterns configured.
2. **No `.vscode/extensions.json`** — Contributors have no guidance on recommended extensions (ESLint, Stylelint, Vitest Explorer, EditorConfig, Hebrew language pack, etc.).
3. **No `.vscode/launch.json`** — No debug configurations for Vite dev server, Vitest, or Chrome.
4. **No `.vscode/tasks.json`** — No VS Code tasks for common operations (build, test, lint, typecheck).
5. **No `.editorconfig`** — While planned in v1.8.0 at the workspace root, the project currently has no EditorConfig. Editors may disagree on indent style, EOL, and charset.
6. **Documentation uses text/Mermaid diagrams only** — `ARCHITECTURE.md` and `ROADMAP.md` use `text` code blocks and Mermaid for architecture diagrams. GitHub renders Mermaid, but VS Code's native Markdown preview does not without extensions. SVG files provide universal, high-quality graphical representations that render everywhere.
7. **`manifest.json` lacks modern PWA fields** — Missing `screenshots`, `categories`, `shortcuts`, `display_override`, `protocol_handlers`, and `file_handlers` fields from the latest Web App Manifest spec.
8. **`index.html` CSP and meta tags** — Current CSP may not reflect latest best practices for service workers and Google Apps Script connections.
9. **`.gitignore` is minimal** — Missing common patterns for IDE files, OS files (`.DS_Store`, `Thumbs.db`), coverage reports subdirs, and env files.
10. **No `.github/FUNDING.yml`** — GitHub Sponsors and funding links not configured.
11. **`SECURITY.md` lacks structured format** — Not using the GitHub-standard structured security policy format with supported versions table.
12. **`CONTRIBUTING.md` is minimal** — Missing: development environment setup details, architecture overview link, PR size guidance, testing expectations, commit scope list.
13. **`README.md` lacks visual assets** — No hero image, no screenshots, no architecture diagram, no badges beyond CI and license.

#### Action Plan

##### A. VS Code Workspace Environment (`.vscode/`)

| # | Action | Detail |
| --- | --- | --- |
| A1 | **Populate `settings.json`** | Add workspace settings: (a) `"editor.formatOnSave": true`, (b) `"editor.defaultFormatter"` per language (`dbaeumer.vscode-eslint` for TS, `stylelint.vscode-stylelint` for CSS), (c) `"typescript.tsdk": "../node_modules/typescript/lib"` pointing to parent workspace, (d) `"files.exclude"` for `dist/`, `coverage/`, `.vite/`, (e) `"search.exclude"` for `node_modules/`, `dist/`, `coverage/`, (f) `"css.validate": false` (Stylelint handles it), (g) `"[markdown]": { "editor.wordWrap": "on" }`, (h) `"editor.rulers": [120]`, (i) `"files.eol": "\n"`, (j) `"files.trimTrailingWhitespace": true`, (k) `"files.insertFinalNewline": true`. |
| A2 | **Create `extensions.json`** | Recommend extensions: `dbaeumer.vscode-eslint`, `stylelint.vscode-stylelint`, `editorconfig.editorconfig`, `vitest.explorer`, `bradlc.vscode-tailwindcss` (for CSS token intellisense), `streetsidesoftware.code-spell-checker`, `davidanson.vscode-markdownlint`, `bierner.markdown-mermaid`, `ms-vscode.live-server`, `github.copilot`, `github.vscode-pull-request-github`. Add `unwantedRecommendations` for conflicting extensions. |
| A3 | **Create `launch.json`** | Debug configurations: (a) "Vite Dev Server" — `type: chrome`, `url: http://localhost:5173/BudgetManager/`, `webRoot: ${workspaceFolder}/src`, (b) "Vitest Current File" — `type: node`, `program: vitest`, `args: ["run", "${relativeFile}"]`, (c) "Vitest All" — `type: node`, `program: vitest`, `args: ["run"]`. |
| A4 | **Create `tasks.json`** | VS Code tasks: (a) `build` — `npm run build`, (b) `test` — `npm test`, (c) `test:watch` — `npm run test:watch` (background), (d) `lint` — `npm run lint`, (e) `typecheck` — `npm run typecheck`, (f) `dev` — `npm run dev` (background). Set `build` as default build task, `test` as default test task. |

##### B. SVG Graphical Representations

| # | Action | Detail |
| --- | --- | --- |
| B1 | **Create `docs/` directory** | Add `docs/diagrams/` for all SVG architecture diagrams. Keep SVGs version-controlled alongside docs. |
| B2 | **Architecture diagram SVG** | Create `docs/diagrams/architecture.svg` — Layer diagram showing Core → Sections → Engine → Services → Utils with directional dependency arrows. Use clean flat design, BudgetManager brand colors (`#6c5ce7` purple, `#0a0a1a` dark). |
| B3 | **Data flow diagram SVG** | Create `docs/diagrams/data-flow.svg` — Visual flowchart: User Action → events.ts → section handler → store.ts → UI re-render + engine recalc → sheets.ts sync. |
| B4 | **Module dependency graph SVG** | Create `docs/diagrams/module-dependencies.svg` — Replace the Mermaid `graph TD` in ROADMAP.md/ARCHITECTURE.md with an SVG that renders universally. |
| B5 | **Google Sheets schema SVG** | Create `docs/diagrams/sheets-schema.svg` — Visual representation of the 7 Sheets tabs with their columns and relationships. |
| B6 | **CI/CD pipeline SVG** | Create `docs/diagrams/ci-pipeline.svg` — Visual flowchart of the CI/CD pipeline: Push/PR → Lint → TypeCheck → Test → Build → Size Check → E2E → Lighthouse → Deploy. |
| B7 | **Gamification flow SVG** | Create `docs/diagrams/gamification-flow.svg` — XP earning → level-up → achievement unlock → streak tracking visual. |
| B8 | **Update `ARCHITECTURE.md`** | Replace text code blocks and Mermaid diagrams with embedded SVG images: `![Architecture](docs/diagrams/architecture.svg)`. Keep Mermaid source as comments or in separate `.mmd` files for editability. |
| B9 | **Update `README.md`** | Add hero diagram (architecture overview SVG), screenshots section placeholder, additional badges (coverage, TypeScript, Vite, PWA). |
| B10 | **Update `ROADMAP.md`** | Replace inline Mermaid module dependency graph with SVG embed. Keep Mermaid source in `docs/diagrams/module-dependencies.mmd` for regeneration. |

##### C. Configuration File Fixes

| # | Action | Detail |
| --- | --- | --- |
| C1 | **Enhance `.gitignore`** | Add: `*.local`, `.env*`, `.DS_Store`, `Thumbs.db`, `*.swp`, `*.swo`, `.idea/`, `*.log`, `npm-debug.log*`, `.eslintcache`, `.stylelintcache`, `playwright-report/`, `test-results/`, `blob-report/`. |
| C2 | **Enhance `manifest.json`** | Add modern PWA fields: `display_override: ["standalone", "window-controls-overlay"]`, `categories: ["finance", "productivity"]`, `screenshots` array (with `form_factor`, `sizes`, `type`), `shortcuts` (quick-add transaction, view dashboard), `edge_side_panel.preferred_width`, `launch_handler: { "client_mode": "navigate-existing" }`. |
| C3 | **Add `manifest.json` icons as SVG** | Create `public/icons/icon.svg` — scalable vector app icon using BudgetManager brand. Reference in manifest with `type: "image/svg+xml"` alongside existing PNG icons. Modern browsers prefer SVG for maskable/adaptive icons. |
| C4 | **Review `index.html` meta tags** | Verify: (a) CSP allows `connect-src` to Google Apps Script domains, (b) `<meta name="theme-color">` matches manifest, (c) `<link rel="icon" type="image/svg+xml">` for SVG favicon, (d) `<meta name="description">` present, (e) Open Graph tags for social sharing, (f) `<link rel="apple-touch-icon">`. |
| C5 | **Add `.editorconfig`** | Until v1.8.0 moves this to root: create local `.editorconfig` with `root = true`, `indent_style = space`, `indent_size = 2`, `end_of_line = lf`, `charset = utf-8`, `trim_trailing_whitespace = true`, `insert_final_newline = true`, `[*.md] trim_trailing_whitespace = false`. |
| C6 | **Enhance `lighthouserc.json`** | Add PWA category assertion: `"categories:pwa": ["warn", { "minScore": 0.9 }]`. Add `psiToken` placeholder for CI. Enable mobile preset alongside desktop for comprehensive testing. |

##### D. Documentation Standards

| # | Action | Detail |
| --- | --- | --- |
| D1 | **Restructure `SECURITY.md`** | Use GitHub standard format: (a) Supported Versions table (`| Version | Supported |`), (b) Reporting a Vulnerability section with timeline expectations, (c) Security measures list, (d) Disclosure policy. |
| D2 | **Enhance `CONTRIBUTING.md`** | Add: (a) Prerequisites (Node ≥ 22, npm from parent workspace), (b) Architecture overview link, (c) PR size guidance (< 400 LOC), (d) testing expectations (add tests for new behavior, maintain ≥ 80% coverage), (e) commit scope list (core, engine, sections, services, styles, tests, docs, ci, i18n), (f) branch naming convention (`feat/`, `fix/`, `docs/`, `chore/`), (g) review process description. |
| D3 | **Enhance `README.md`** | Add: (a) Architecture overview SVG embed, (b) screenshots section (placeholder images until real screenshots), (c) additional badges (coverage, TS version, Vite, node version, PRs welcome), (d) "Why BudgetManager?" section with comparison table, (e) roadmap link, (f) contributing link with CTA. |
| D4 | **Add `CHANGELOG.md` automation guidance** | Document the changelog format (Keep a Changelog), version scheme (SemVer), and how entries are added (manually per PR, not auto-generated). |
| D5 | **Add `.github/FUNDING.yml`** | Configure GitHub Sponsors: `github: [rajwanyair]`. Optional: `buy_me_a_coffee`, `custom` links. |

##### E. GitHub Repository Standards

| # | Action | Detail |
| --- | --- | --- |
| E1 | **Add repo description + topics** | Via GitHub UI: description "💰 Gamified budget manager for students — Hebrew RTL, offline-first PWA", topics: `budget`, `finance`, `pwa`, `typescript`, `vite`, `hebrew`, `rtl`, `gamification`, `offline-first`, `google-sheets`. |
| E2 | **Add social preview image** | Create `docs/social-preview.svg` → export to PNG (1280×640). Upload as repository social preview for Open Graph/Twitter cards. |
| E3 | **Enable GitHub Pages in repo settings** | Verify `Source: GitHub Actions` (from ci.yml deploy job). Document the live URL in README. |
| E4 | **Configure Environments** | Ensure `github-pages` environment exists with protection rules. Document `copilot` environment for MCP secrets (cross-reference v1.7.0). |

#### File Inventory (Target State)

```text
.vscode/
├── settings.json              # Workspace editor settings (formatter, exclude, rulers, EOL)
├── extensions.json            # Recommended + unwanted extensions
├── launch.json                # Chrome debug + Vitest debug configurations
└── tasks.json                 # Build, test, lint, dev server tasks

docs/
├── diagrams/
│   ├── architecture.svg       # Layer diagram (Core → Sections → Engine → Services)
│   ├── data-flow.svg          # User action → store → UI → sync pipeline
│   ├── module-dependencies.svg # Module import graph (replaces Mermaid)
│   ├── sheets-schema.svg      # Google Sheets tabs + columns visualization
│   ├── ci-pipeline.svg        # CI/CD job flow diagram
│   ├── gamification-flow.svg  # XP → level → achievement flow
│   ├── module-dependencies.mmd # Mermaid source for regeneration
│   └── architecture.mmd       # Mermaid source for regeneration
├── screenshots/               # App screenshots (placeholder until populated)
└── social-preview.png         # 1280×640 Open Graph image

public/
├── icons/
│   ├── icon.svg               # NEW — scalable vector app icon
│   ├── icon-192.png           # (existing)
│   ├── icon-512.png           # (existing)
│   └── icon-512-maskable.png  # (existing)
└── manifest.json              # Enhanced with modern PWA fields

.editorconfig                  # NEW — EditorConfig (local until v1.8.0 promotes to root)
.gitignore                     # Enhanced with OS/IDE/tool patterns
.github/FUNDING.yml            # NEW — GitHub Sponsors config
index.html                     # Enhanced meta tags + SVG favicon
SECURITY.md                    # Restructured to GitHub standard format
CONTRIBUTING.md                # Enhanced with full contributor guide
README.md                      # Enhanced with SVG diagrams, badges, screenshots
ARCHITECTURE.md                # SVG embeds replacing text/Mermaid diagrams
ROADMAP.md                     # SVG embeds for module dependency graph
lighthouserc.json              # Enhanced with PWA + mobile assertions
```

#### SVG Design Guidelines

| Guideline | Detail |
| --- | --- |
| Format | Clean, minimal SVG — no raster images embedded, no external fonts |
| Colors | BudgetManager brand palette: `#6c5ce7` (primary purple), `#00cec9` (teal accent), `#0a0a1a` (dark bg), `#ffffff` (light text) |
| Style | Flat design, rounded corners (rx=8), consistent stroke width (2px), labeled boxes with clear hierarchy |
| Accessibility | `<title>` and `<desc>` elements in every SVG for screen readers |
| Dark mode | Use `@media (prefers-color-scheme: dark)` within SVG `<style>` blocks for adaptive rendering |
| Size | Keep file size < 20 KB per diagram, optimize with SVGO |
| Editability | Maintain `.mmd` (Mermaid) source files alongside SVGs for easy regeneration |
| Rendering | Must render correctly in: GitHub Markdown preview, VS Code Markdown preview, browser (README on GitHub Pages) |

#### Success Criteria

| Metric | Before | Target |
| --- | --- | --- |
| `.vscode/settings.json` configured settings | 0 | ≥ 15 workspace settings |
| `.vscode/extensions.json` recommendations | 0 (file missing) | ≥ 10 recommended extensions |
| VS Code debug configurations | 0 (file missing) | 3 (Chrome, Vitest file, Vitest all) |
| VS Code tasks | 0 (file missing) | 6 (build, test, test:watch, lint, typecheck, dev) |
| SVG architecture diagrams | 0 | 6 (architecture, data-flow, modules, sheets, CI, gamification) |
| `manifest.json` modern fields | basic (name, icons, display) | full (screenshots, shortcuts, categories, display_override) |
| `.gitignore` patterns | 6 | ≥ 20 |
| `README.md` badges | 2 (CI, license) | ≥ 6 (CI, license, coverage, TS, node, PRs) |
| `CONTRIBUTING.md` sections | 4 | ≥ 10 |
| `SECURITY.md` format | prose | GitHub structured format with versions table |
| SVG app icon | none | `public/icons/icon.svg` + favicon reference |
| `.editorconfig` | missing | present with full rules |
| GitHub repo topics | unknown | ≥ 8 relevant topics |

#### Implementation Order

1. Create `.editorconfig` (immediate quality-of-life improvement).
2. Populate `.vscode/settings.json` with workspace settings.
3. Create `.vscode/extensions.json` with recommended extensions.
4. Create `.vscode/launch.json` and `.vscode/tasks.json`.
5. Enhance `.gitignore` with comprehensive patterns.
6. Create `docs/diagrams/` directory and produce the 6 SVG diagrams.
7. Update `ARCHITECTURE.md` and `README.md` with SVG embeds.
8. Enhance `manifest.json` with modern PWA fields + SVG icon.
9. Review and fix `index.html` meta tags and CSP.
10. Restructure `SECURITY.md` to GitHub standard format.
11. Enhance `CONTRIBUTING.md` with full contributor guide.
12. Enhance `lighthouserc.json` with PWA + mobile assertions.
13. Add `.github/FUNDING.yml`.
14. Update `ROADMAP.md` to use SVG embeds for diagrams.
15. Configure GitHub repo description, topics, and social preview.

---

## 9. Success Metrics

| Metric | v1.0 Target |
| --- | --- |
| Initial bundle (gzip) | < 30 KB |
| First Contentful Paint (3G) | < 2 s |
| Time to Interactive | < 3 s |
| Lighthouse Performance | ≥ 0.95 |
| Lighthouse Accessibility | ≥ 0.95 |
| Lighthouse Best Practices | ≥ 0.95 |
| Lighthouse PWA | ✅ |
| Test count | ≥ 500 |
| Test coverage (statements) | ≥ 80% |
| ESLint errors + warnings | 0 |
| TypeScript errors | 0 |
| Onboarding completion time | < 30 s |
| `window.*` cross-module usage | 0 |
| Runtime dependencies | 0 |

---

## 10. CI/CD Pipeline

```text
Push / PR
  ├── Job 1: Lint (ESLint + Stylelint + HTMLHint + markdownlint)
  ├── Job 2: TypeCheck (tsc --noEmit)
  ├── Job 3: Test (Vitest, Node 22 + 24 matrix)
  │     └── Coverage gate: 80% statements
  ├── Job 4: Build (Vite build)
  │     └── Size budget check (< 30 KB gzip)
  ├── Job 5: E2E (Playwright, Chromium + Firefox)
  ├── Job 6: Security (CodeQL + npm audit)
  └── Job 7: Lighthouse CI (performance ≥ 0.95)

Tag (vX.Y.Z)
  └── Deploy to GitHub Pages + GitHub Release
```

---

## 11. Key Principles (Inherited + New)

| # | Principle | Origin |
| --- | --- | --- |
| 1 | Explicit over implicit — `import { fn }` not `window.fn()` | Wedding |
| 2 | Lazy by default — sections load on first visit | Wedding |
| 3 | Section lifecycle — `mount()`/`unmount()` | Wedding |
| 4 | Single source of truth — reactive store | Wedding + FamilyDashBoard |
| 5 | Progressive enhancement — View Transitions degrade | Wedding |
| 6 | Security at every layer — sanitize + validate | Wedding + FamilyDashBoard |
| 7 | Zero runtime deps — vanilla TS/CSS only | Wedding + FamilyDashBoard |
| 8 | i18n everywhere — `t('key')` + `data-i18n` | Wedding |
| 9 | Mobile-first — 360 px baseline | Wedding |
| 10 | Offline-capable — SW + localStorage + IDB | Wedding + FamilyDashBoard |
| 11 | TypeScript strict from day 1 | FamilyDashBoard lesson |
| 12 | Fun over formal — emoji, animation, celebration | **New** |
| 13 | Test-heavy culture — ≥ 80% coverage, E2E | All projects |
| 14 | Convention over configuration — shared root tooling | MyScripts monorepo |
| 15 | GitHub-first DevOps — issues, PRs, Actions, Pages | All projects |
