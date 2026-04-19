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
| v2.0.0 | Cloudflare Worker backend (replace Apps Script for scale) | Future | |
| v2.1.0 | Bank CSV import (Hapoalim, Leumi, Discount parsers) | Future |
| v2.2.0 | AI insights (on-device, WebNN/ONNX) — spending pattern detection | Future |
| v2.3.0 | Multi-device sync via Cloudflare KV | Future |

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
