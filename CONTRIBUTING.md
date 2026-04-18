# Contributing

## Setup

1. Clone the repo into `MyScripts/BudgetManager/`
2. Run `npm install` from the parent `MyScripts/` directory
3. Run `npm run dev` from `BudgetManager/`

## Code Style

- TypeScript strict mode — no `any`, no `@ts-ignore`
- ESLint 0-warning policy
- Stylelint for CSS
- HTMLHint for HTML

## Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` new feature
- `fix:` bug fix
- `docs:` documentation
- `style:` formatting
- `refactor:` code change that neither fixes a bug nor adds a feature
- `test:` adding/updating tests
- `chore:` tooling, CI, dependencies

## Pull Requests

1. Create a feature branch from `main`
2. Ensure `npm run check` passes
3. Submit PR with a clear description
