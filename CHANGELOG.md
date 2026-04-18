# Changelog

All notable changes to this project will be documented in this file.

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
