# MkDocs + Material + Giscus Design

## Goal

Add a minimal, visible, maintainable comment integration path to this MkDocs site by switching to Material for MkDocs and wiring in Giscus through Material's documented theme override mechanism.

## Current Project Context

- The repository is currently a minimal MkDocs project.
- `mkdocs.yml` contains only `site_name: My Docs`.
- `docs/index.md` is still the default starter page.
- No theme configuration, plugin configuration, or template overrides currently exist.

## Scope

This design covers a minimal real integration skeleton:

1. Switch the site to the Material theme.
2. Add a template override for the comments partial.
3. Render a Giscus comment section only on pages that opt in.
4. Keep real Giscus identifiers as explicit placeholders for later replacement.
5. Verify the site can build with the new structure.

This design does **not** include:

- Provisioning a GitHub Discussions repository.
- Generating real Giscus `data-*` identifiers.
- Building a custom MkDocs plugin.
- Adding comments to multiple pages beyond the initial demo page.

## Recommended Approach

Use Material for MkDocs with `theme.custom_dir` and override `overrides/partials/comments.html`, following Material's documented comment integration pattern.

This is preferred over creating a custom MkDocs plugin because:

- Material already exposes an intended insertion point for comments.
- The repository is minimal, so a template-level integration is simpler and easier to understand.
- Giscus itself is configured through an embed snippet, which fits theme overrides better than a generic plugin abstraction.

## Alternatives Considered

### 1. Material override + Giscus embed (**recommended**)

Pros:

- Matches Material documentation.
- Minimal code and low maintenance burden.
- Easy to opt in per page with front matter.

Cons:

- Requires later manual replacement of Giscus placeholder values.

### 2. Custom MkDocs plugin that injects comment HTML

Pros:

- More centralized behavior.
- Could eventually support broader per-page automation.

Cons:

- Overkill for this repository.
- More moving parts than necessary.
- Harder to justify before real multi-page complexity exists.

### 3. Fake local comment mockup only

Pros:

- No external dependency shape.
- Easiest visual demo.

Cons:

- Not a real integration.
- Less useful for future production setup.

## File-Level Design

### `mkdocs.yml`

Will be expanded to:

- keep `site_name`
- set `theme.name: material`
- set `theme.custom_dir: overrides`

No extra plugins will be added unless build requirements prove necessary.

### `overrides/partials/comments.html`

Will be created as the integration point for Giscus.

Behavior:

- render nothing unless `page.meta.comments` is truthy
- render a comments heading and Giscus script block
- include placeholder values for required Giscus configuration
- include Material-compatible light/dark theme synchronization logic

The placeholders must be visually obvious so the user can replace them later.

### `docs/index.md`

Will be updated to:

- add front matter enabling comments on the page
- replace the starter content with a short explanation that this page demonstrates the comment integration location

## Data / Configuration Model

The initial implementation will not invent a new site-wide configuration schema.

Instead it will rely on:

- page front matter: `comments: true`
- inline Giscus embed attributes in the overridden partial

This avoids premature abstraction in a repository that currently has one page.

## User Experience

After implementation:

- the site homepage will show the main page content
- a comments section will appear below it
- the comments section will visibly be a Giscus integration point
- until real Giscus values are provided, the structure will be present but the integration will remain a placeholder-backed setup

## Error Handling / Constraints

- If Material is not installed, `mkdocs build` will fail until the dependency is installed.
- Giscus will not be functional until real repository/category identifiers replace placeholders.
- The implementation should avoid pretending comments are live when they are only scaffolded.

## Verification Plan

Implementation will be considered successful when:

1. `mkdocs.yml` is valid for Material + override usage.
2. `overrides/partials/comments.html` exists and is referenced through `theme.custom_dir`.
3. `docs/index.md` opts into comments with front matter.
4. Local build verification completes successfully once required dependencies are available.

## Out of Scope Follow-Ups

Possible next steps after this work:

- replace placeholders with real Giscus values
- add `.meta.yml` or additional pages for broader comment enablement
- decide whether comments should be site-wide or page-specific
- refine styling or wording of the comment section
