---
applyTo: ".github/workflows/**/*.yml,.github/workflows/**/*.yaml"
---

For GitHub Actions workflow changes:

- Use explicit `permissions` and grant only what each workflow or job needs.
- Add `workflow_dispatch` when manual invocation is useful.
- Add workflow-level `concurrency` for CI and deployment workflows to avoid duplicate in-flight runs.
- Prefer stable runner labels and intentional action versions.
- Assume GitHub runners do not have the local parent `MyScripts` workspace, even if local development does.
- Bootstrap required tools inside the workflow when the repo relies on parent-level shared tooling locally.
- Keep workflow behavior documented in `.github/workflows/README.md`.