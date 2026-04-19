---
applyTo: ".github/**/*.md,README.md,ARCHITECTURE.md,CONTRIBUTING.md,CHANGELOG.md,ROADMAP.md,SECURITY.md"
excludeAgent: "explorer,ci-debugger"
---

For documentation changes:

- Prefer current, verified commands over aspirational guidance.
- If validation commands currently fail, say so explicitly instead of implying a green pipeline.
- Use repository-relative paths and name the exact workflow, script, or config file involved.
- Keep `.github` docs aligned with current GitHub features: repository instructions, path-specific instructions, AGENTS files, MCP server guidance, and modern Actions patterns.
- Update `ROADMAP.md` sprint status rows when features are merged (change `⬜` to `✅`).
- Keep `CHANGELOG.md` entries in reverse chronological order with Conventional Commits format.
- `SECURITY.md` follows the GitHub standard security policy template.
- Link to source files using workspace-relative Markdown links — never backtick-only file names.