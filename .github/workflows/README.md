# GitHub Workflows

BudgetManager uses the following GitHub Actions workflows:

| Workflow | Trigger | Purpose |
| --- | --- | --- |
| [ci.yml](./ci.yml) | push/PR to main, dispatch | Lint, test, build, deploy to GitHub Pages |
| [codeql.yml](./codeql.yml) | push/PR to main, weekly Monday, dispatch | CodeQL security scan (JS/TS) |
| [release.yml](./release.yml) | tag `v*.*.*`, dispatch | Build, test, create GitHub release with dist archive |
| [dependabot-automerge.yml](./dependabot-automerge.yml) | dependabot PRs | Auto-merge patch + minor devDep updates |
| [labeler.yml](./labeler.yml) | PR opened/updated | Apply `area:` labels from changed paths |

## What ci.yml Does

1. Runs unit tests with Vitest.
2. Checks i18n parity with `scripts/check-i18n-parity.mjs`.
3. Builds the production bundle with Vite.
4. Checks main bundle is under 30 KB.
5. Uploads the built site as an artifact.
6. Deploys to GitHub Pages when the run is on `main`.

## Why Workflows Bootstrap Tools Explicitly

Local development uses shared tooling installed in the parent `MyScripts` workspace. GitHub Actions runners do not have that parent directory, so workflows install the required tools inside each job.

## Workflow Design Rules

- Use least-privilege `GITHUB_TOKEN` permissions.
- Use workflow-level `concurrency` to cancel superseded runs on the same ref.
- Support both automatic triggers and `workflow_dispatch` for manual runs.
- Prefer explicit job names, `timeout-minutes`, and `ubuntu-24.04` runner (not `ubuntu-latest`).
- Pin action versions to major tags (e.g., `@v4`), not floating `@main`.
- Document any new workflow file in this README.

## Known Repository Validation Status

- Unit tests: ✅ passing (304 tests).
- i18n parity: ✅ passing.
- Build: ✅ passing.
- TypeScript strict: pre-existing errors (known debt, not blocking CI).
- ESLint/Stylelint: pre-existing warnings (known debt, not blocking CI).
