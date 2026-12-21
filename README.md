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

# Install the repository-local toolchain
npm ci

# Dev server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## Tech Stack

| Tool              | Purpose                          |
| ----------------- | -------------------------------- |
| Vite 8            | Build + dev server               |
| TypeScript 6.0.3+ | Type-safe source                 |
| Vitest 4          | Unit tests                       |
| ESLint 10         | JavaScript/TypeScript lint rules |
| Google Sheets     | Backend (via Apps Script)        |
| GitHub Pages      | Hosting                          |

## Releases

Stable releases are created by pushing a semver tag such as `v1.11.0`. Developers can also open **Actions > Release** and run **workflow_dispatch** with an existing tag. A read-only scheduled run rechecks the latest semver tag every Monday at 07:00 UTC; it does not publish a new version automatically.

## VS Code and Copilot

The repository includes shared MCP configuration in [.vscode/mcp.json](.vscode/mcp.json), repository instructions in [.github/copilot-instructions.md](.github/copilot-instructions.md), and current custom agents in [.github/agents/](.github/agents/). To install the recommended VS Code extensions and validate GitHub CLI, `uvx`, and MCP prerequisites, run the interactive Windows setup script:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\setup-vscode-copilot.ps1
```

The script never asks for or stores passwords, tokens, or recovery codes. Complete GitHub and Copilot sign-in in the browser and VS Code account menu when prompted.

## License

[MIT](LICENSE)
