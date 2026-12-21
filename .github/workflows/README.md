# GitHub Workflows

BudgetManager uses the following GitHub Actions workflows:

| Workflow                                               | Trigger                                  | Purpose                                                  |
| ------------------------------------------------------ | ---------------------------------------- | -------------------------------------------------------- |
| [ci.yml](./ci.yml)                                     | push/PR to main, dispatch                | Typecheck, test, build, deploy to GitHub Pages           |
| [codeql.yml](./codeql.yml)                             | push/PR to main, weekly Monday, dispatch | CodeQL security scan (JS/TS)                             |
| [release.yml](./release.yml)                           | tag `v*.*.*`, weekly Monday, dispatch    | Resolve tag, test, typecheck, build, archive and release |
| [dependabot-automerge.yml](./dependabot-automerge.yml) | dependabot PRs                           | Auto-merge patch + minor devDep updates                  |
| [labeler.yml](./labeler.yml)                           | PR opened/updated                        | Apply `area:` labels from changed paths                  |

## What ci.yml Does

1. Runs unit tests with Vitest.
2. Runs the strict TypeScript check.
3. Checks i18n parity with `scripts/check-i18n-parity.mjs`.
4. Installs the committed dependency graph with `npm ci`.
5. Builds the production bundle with `npm run build`.
6. Checks main bundle is under 30 KB.
7. Uploads the built site as an artifact.
8. Deploys to GitHub Pages when the run is on `main`.

## Standalone Toolchain

The repository declares its development dependencies in [package.json](../../package.json) and pins the resolved graph in [package-lock.json](../../package-lock.json). Every workflow installs from that lockfile with `npm ci`; no parent workspace or ad hoc `npm install --no-save` step is required.

## Workflow Design Rules

- Use least-privilege `GITHUB_TOKEN` permissions.
- Use workflow-level `concurrency` to cancel superseded runs on the same ref.
- Support both automatic triggers and `workflow_dispatch` for manual runs.
- Prefer explicit job names, `timeout-minutes`, and `ubuntu-24.04` runner (not `ubuntu-latest`).
- Pin action versions to major tags, not floating `@main`.
- Document any new workflow file in this README.

## Release Automation

- Pushing a semver tag such as `v1.12.0` runs the release workflow.
- A developer can rerun a release from Actions by selecting **Release** and supplying the exact tag in **workflow_dispatch**.
- The scheduled run resolves and rebuilds the latest semver tag every Monday at 07:00 UTC. It does not create a new tag or version. This is the only automatic schedule; developers can request another run explicitly with a tag push or `workflow_dispatch`.
- The release gate runs tests, strict typechecking, i18n parity, and a production build before publishing.
- GitHub Releases include both the `dist` ZIP and a SHA-256 checksum.

## Known Repository Validation Status

- Unit tests: ✅ passing (304 tests).
- i18n parity: ✅ passing.
- Build: ✅ passing.
- TypeScript strict: ✅ passing locally.
- ESLint/Stylelint: run the relevant command locally; existing lint debt may still be reported.
