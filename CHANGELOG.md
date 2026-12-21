# Changelog

All notable changes to this project will be documented in this file.

## [1.12.0] — 2026-12-21

### Changed — UI/UX and release polish

- Improved the RTL-first shell, dashboard hierarchy, dark theme surfaces, navigation, and 44px touch targets.
- Reduced emoji-heavy interface chrome and added clearer balance, budget, goal, and transaction states.
- Removed obsolete GitHub Copilot VSIX recommendations and installer entries.
- Verified the weekly and developer-dispatched release workflow paths.

## [1.11.0] — 2026-12-21

### Changed — Release reliability

- Added a weekly Monday 07:00 UTC release recheck for the latest semver tag.
- Kept tag pushes and explicit developer `workflow_dispatch` releases as supported triggers.
- Added i18n parity validation and SHA-256 checksums to the release gate.
- Documented release scheduling and developer-triggered reruns in workflow documentation.

## [1.0.0] — 2025-07-12

### Added — S10: Polish + Launch

- Haptic feedback utility (Vibration API) with patterns: light/medium/heavy/success/warning/error
- Sound effects via Web Audio API: achievement unlock, level up, goal complete, click, error
- Empty state components for all 7 sections with emoji illustrations and CTAs
- Skeleton loading screens for dashboard and generic sections
- Social sharing: goal progress, achievement unlock, level up (Web Share API + clipboard fallback)
- New i18n keys: empty states, sharing, error/offline notices, loading
- Full CHANGELOG covering all 11 sprints (S0–S10)

## [0.9.1] — 2025-07-12

### Added — S9: Security + PWA + Performance

- Input sanitization enhancements: backtick/forward-slash escaping, sanitizeInput, sanitizeNumber, isValidDate, sanitizeTags
- Content-Security-Policy meta tag (strict CSP allowing only Google Apps Script for sync)
- PWA install prompt handler (beforeinstallprompt capture + user-facing install button)
- Accessibility utilities: focus trap for modals, live region announcements, arrow key navigation, a11y audit
- GitHub Actions CI workflow: test → build → bundle size check → deploy to GitHub Pages
- Lighthouse CI configuration (performance/a11y/best-practices ≥ 90)
- Vite manual chunks: onboarding, analytics, gamification, split, recurring, sync
- 18 new sanitization tests

## [0.9.0] — 2025-07-12

### Added — S8: Split Expenses + Recurring

- Split expense engine: equal/custom division, mark paid/unpaid, settlement tracking, validation
- Split section UI: create split modal, participant settlement, share via Web Share API
- Friend list management with local storage
- Recurring transaction engine: auto-scheduling, next-date calculation, processAllDue batch
- Subscription tracker: monthly cost aggregation across frequencies, upcoming renewals within 7 days
- Recurring section UI: add/pause/resume/delete, monthly total card, upcoming renewals list
- Types: SplitExpense, SplitParticipant, Friend, RecurringTransaction
- HTML templates: split.html, recurring.html
- New i18n keys: 22 keys for split/recurring features
- 23 new tests (10 split-engine + 13 recurring-engine)

## [0.8.0] — 2025-07-12

### Added — S7: Google Sheets Backend

- Google Sheets sync service: fetchTab, queueWrite (debounced 2s), flushQueue with batch POST
- Exponential backoff retry (3 attempts) for network requests
- Offline queue persistence via IndexedDB (BudgetManagerSync store)
- Online/offline event listeners with automatic flush on reconnect
- Auth service: anonymous local-only mode, Google OAuth token management, token refresh check
- Sync status indicator component: colored dot (green/yellow/red) + pending write count
- Google Apps Script (Code.gs): doGet/doPost, readTab, writeRow, deleteRow, processBatch
- Types: SheetTransaction/Budget/Goal/Config/Gamification, SyncState, QueuedWrite, SheetsConfig
- 9 new sync/auth tests

## [0.7.0] — 2025-07-12

### Added — S6: i18n + Onboarding

- 40+ new i18n keys: settings, onboarding, split, recurring, sync sections
- 3-step onboarding wizard: name → income → categories (max 3), auto-budget via 50/30/20
- Achievement initialization from catalog on onboarding complete
- Skip option with minimal initialization
- Settings section: theme switcher (light/dark/AMOLED/auto), language toggle (he/en), currency selector (ILS/USD/EUR), CSV/JSON export, clear data with confirmation, stats overview
- i18n parity check script (scripts/check-i18n-parity.mjs)
- Main bootstrap: onboarding redirect for first-run users, close-modal action
- HTML templates: onboarding.html, settings.html
- 5 new tests (2 onboarding + 3 i18n parity)

## [0.6.0] — 2025-07-12

### Added — S5: Gamification System

- Gamification engine: XP system, level calculation (50 levels), streak tracking
- 30+ achievements catalog with condition-based automatic unlocking
- Achievement conditions: tx_count, budget_count, goal_count, streak, level, XP, themes
- Weekly challenge generator with 5 challenge templates and XP rewards
- Achievements section UI: unlocked/locked grid with bounce-in animations
- Level titles: 10 tiers from 🐣 beginner to 🏆 legend

## [0.5.0] — 2025-07-12

### Added — S4: Dashboard & Insights

- Insights engine: dailyAverage, spendingByCategory, topCategories, monthlyBalance, dailyTrend, forecastMonthlySpend, dailyInsight
- Dashboard section: balance card, budget health bar, goals preview, gamification strip, recent transactions (5)
- Analytics section: SVG donut chart (spending by category), 7-day trend sparkline with area fill, top categories horizontal bar chart, monthly summary stats grid

## [0.4.0] — 2025-07-12

### Added — S3: Savings Goals

- Goal engine: calcGoalProgress, fundGoal, totalGoalsProgress, getReachedMilestones
- Goals section UI: visual jar fill with progress bars
- Goal CRUD: icon picker (12 icons), name, target amount, deadline
- Fund goal modal with remaining amount display
- Milestone indicators at 25/50/75/100% with celebration
- Goal pause/resume toggle, confetti trigger on completion

## [0.3.0] — 2025-07-12

### Added — S2: Budget Envelopes

- Budget engine: calcBudgetStatus, calcAllBudgets, totalBudgetLimit, totalBudgetSpent
- 50/30/20 income allocation suggestion
- Budget section UI: envelope cards with progress bars
- Over-budget shake animation and warning indicators
- Add/delete budget modal with category picker and period toggle (weekly/monthly)

## [0.2.0] — 2025-07-12

### Added — S1: Transaction Engine

- Transaction section: full CRUD with modal form
- Emoji category grid (10 expense + 5 income categories)
- Income/expense type toggle with filter
- Search transactions by note, category name, tags
- Transaction list sorted by date descending with color-coded amounts

## [0.1.0] — 2025-07-12

### Added — S0: Project Scaffolding

- Project scaffolding: package.json, tsconfig, vite, vitest, eslint, stylelint
- App shell (index.html) with Hebrew RTL, PWA manifest, Service Worker
- Core modules: store (Proxy-based reactive), events (data-action delegation), nav (hash router), state (localStorage persistence), dom (cached refs), ui (toast, modal, theme, skeleton), template-loader, i18n, config
- CSS architecture: tokens, themes (light/dark/AMOLED), base, layout, components, animations, gamification, a11y
- Domain types: Transaction, Budget, Goal, GamificationState, AppConfig
- Utility modules: sanitize, currency formatter, date helpers, validators, uid, export
- i18n strings: Hebrew (primary), English (lazy-loaded)
- HTML templates: dashboard, transactions, budgets, goals, achievements, analytics
- Constants: categories (expense + income), XP rewards, level thresholds, storage keys
- Documentation: README, ARCHITECTURE, CONTRIBUTING, LICENSE, SECURITY, ROADMAP
