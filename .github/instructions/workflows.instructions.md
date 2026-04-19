---
applyTo: ".github/workflows/**/*.yml,.github/workflows/**/*.yaml,.github/dependabot.yml"
excludeAgent: "explorer,docs-writer,i18n-checker"
---

For GitHub Actions workflow changes:

- Use explicit `permissions` and grant only what each workflow or job needs.
- Add `workflow_dispatch` when manual invocation is useful.
- Add workflow-level `concurrency` for CI and deployment workflows to avoid duplicate in-flight runs.
- Prefer stable runner labels and pin action versions to major tag (e.g., `actions/checkout@v4`).
- Assume GitHub runners do not have the local parent `MyScripts` workspace, even if local development does.
- Bootstrap required tools inside the workflow when the repo relies on parent-level shared tooling locally.
- Keep workflow behavior documented in `.github/workflows/README.md`.
- Use `ubuntu-24.04` as the standard runner. Avoid `ubuntu-latest` to prevent unexpected runner upgrades.
- Set `timeout-minutes` on every job to prevent runaway builds.
- For release workflows, trigger on `push` to tags matching `v[0-9]+.[0-9]+.[0-9]+`.
- CodeQL analysis workflows should run on `push`, `pull_request`, and weekly `schedule`.