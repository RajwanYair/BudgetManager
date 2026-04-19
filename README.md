# 💰 BudgetManager

> Best-in-class budget manager for newbies, students & teenagers.

[![CI](https://github.com/rajwanyair/BudgetManager/actions/workflows/ci.yml/badge.svg)](https://github.com/rajwanyair/BudgetManager/actions/workflows/ci.yml)
[![CodeQL](https://github.com/rajwanyair/BudgetManager/actions/workflows/codeql.yml/badge.svg)](https://github.com/rajwanyair/BudgetManager/actions/workflows/codeql.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Release](https://img.shields.io/github/v/release/rajwanyair/BudgetManager?label=release)](https://github.com/rajwanyair/BudgetManager/releases/latest)
[![Tests](https://img.shields.io/badge/tests-304%20passing-brightgreen)](https://github.com/rajwanyair/BudgetManager/actions)

## Features

- **Gamified budgeting** — XP, levels, streaks, achievements
- **Visual envelopes** — drag-and-drop budget allocation
- **Savings goals** — animated jar progress with confetti milestones
- **Smart insights** — auto-generated spending tips
- **Hebrew RTL-first** — with English support
- **Offline-first PWA** — works without internet
- **$0 hosting** — GitHub Pages + Google Sheets backend
- **Zero runtime dependencies** — vanilla TypeScript + CSS

## Quick Start

```bash
# Clone
git clone https://github.com/rajwanyair/BudgetManager.git
cd BudgetManager

# Install (from parent MyScripts workspace)
cd .. && npm install && cd BudgetManager

# Dev server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## Tech Stack

| Tool | Purpose |
| --- | --- |
| Vite 8 | Build + dev server |
| TypeScript 5.9 | Type-safe source |
| Vitest 4 | Unit tests |
| Playwright | E2E tests |
| ESLint 10 | Linting (0 warnings) |
| Google Sheets | Backend (via Apps Script) |
| GitHub Pages | Hosting |

## License

[MIT](LICENSE)
