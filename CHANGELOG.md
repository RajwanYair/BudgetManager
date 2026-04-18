# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] — 2026-04-18

### Added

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
