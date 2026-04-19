# GitHub Workflows

BudgetManager currently uses a single CI/CD workflow: [ci.yml](./ci.yml).

## What The Workflow Does

1. Runs unit tests with Vitest.
2. Checks i18n parity with `scripts/check-i18n-parity.mjs`.
3. Builds the production bundle with Vite.
4. Uploads the built site as an artifact.
5. Deploys to GitHub Pages when the run is on `main`.

## Why The Workflow Bootstraps Tools Explicitly

Local development for this repository uses shared tooling installed in the parent `MyScripts` workspace. GitHub Actions runners do not have that parent directory, so workflows must install the tools they need inside the job.

## Workflow Design Rules

- Use least-privilege `GITHUB_TOKEN` permissions.
- Use workflow-level `concurrency` to cancel superseded runs on the same ref.
- Support both automatic triggers and `workflow_dispatch` for manual runs.
- Prefer explicit job names, timeouts, and stable runner labels.
- Document any new workflow file here.

## Known Repository Validation Status

- Unit tests pass.
- Typecheck and some lint steps currently fail because of pre-existing repository issues.
- The CI workflow therefore focuses on the validations that are currently reliable in automation for this repo.