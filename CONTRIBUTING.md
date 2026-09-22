# Contributing

## Setup

1. Clone the repository and enter its directory.
2. Use Node.js 22 or newer, then run `npm ci`.
3. Run `npm run dev`.

The repository contains its own development dependencies and `package-lock.json`; a parent workspace is not required.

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
2. Run `npm run typecheck`, `npm test`, and `npm run build`
3. Run the lint commands relevant to your change. `npm run check` is the combined command, but existing lint debt may still cause it to fail until that debt is addressed.
4. Submit PR with a clear description.
