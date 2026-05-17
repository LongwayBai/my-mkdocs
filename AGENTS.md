# AGENTS.md

## Repository shape
- This is currently a minimal MkDocs repository.
- Verified top-level files/directories are `mkdocs.yml` and `docs/`.
- The main MkDocs config is `mkdocs.yml`, which currently contains only `site_name: My Docs`.
- The only docs page currently present is `docs/index.md`.

## Verified commands
- `docs/index.md` is still the default MkDocs starter page and lists these commands: `mkdocs serve`, `mkdocs build`, `mkdocs new [dir-name]`, and `mkdocs -h`.
- Treat those as starter-page content, not as a proven team workflow. Verify any command locally before documenting it as project process.

## Agent guardrails
- Do not assume CI, tests, linting, package management, deployment, plugins, themes, or navigation config exist unless you verify them from new files added to the repo.
- Keep future repo instructions compact and grounded in executable sources of truth such as `mkdocs.yml` and files under `docs/`.
