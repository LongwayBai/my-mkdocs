# MkDocs + Material + Giscus Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the minimal MkDocs site to Material for MkDocs and add a visible Giscus comment integration skeleton that renders on the homepage when `comments: true` is set.

**Architecture:** Use Material's built-in template override path instead of building a custom MkDocs plugin. The implementation will update `mkdocs.yml`, add `overrides/partials/comments.html` with a Giscus embed and palette sync logic, and update `docs/index.md` to opt into comments and explain the demo.

**Tech Stack:** MkDocs, Material for MkDocs, Jinja template overrides, Giscus embed script, Markdown front matter

---

## File Structure

- Modify: `mkdocs.yml`
  - Declare the Material theme and `custom_dir` for overrides.
- Create: `overrides/partials/comments.html`
  - Render the Giscus section only when `page.meta.comments` is enabled.
- Modify: `docs/index.md`
  - Add front matter and replace starter content with a focused demo page.

No test files will be created because this repository currently has no test framework, and this work is primarily configuration/template integration. Verification will use `mkdocs build` and file-level inspection.

### Task 1: Configure MkDocs to use Material overrides

**Files:**
- Modify: `mkdocs.yml`

- [ ] **Step 1: Inspect the current config before changing it**

Run:

```bash
python - <<'PY'
from pathlib import Path
print(Path('mkdocs.yml').read_text())
PY
```

Expected output:

```text
site_name: My Docs
```

- [ ] **Step 2: Install Material for MkDocs in the active environment if it is missing**

Run:

```bash
python -m pip install mkdocs-material
```

Expected result:

```text
Successfully installed mkdocs-material ...
```

If the package is already installed, pip may report it is already satisfied.

- [ ] **Step 3: Write the updated MkDocs configuration**

Replace `mkdocs.yml` with:

```yaml
site_name: My Docs

theme:
  name: material
  custom_dir: overrides
```

- [ ] **Step 4: Run a build to verify the new config is recognized**

Run:

```bash
mkdocs build
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
```

At this point the build should succeed even though the comments partial does not exist yet.

- [ ] **Step 5: Record a checkpoint**

Because this workspace is not currently a git repository, record progress with this note in your execution log instead of committing:

```text
Checkpoint: Material theme configured in mkdocs.yml and build passes.
```

### Task 2: Add the Giscus comments partial override

**Files:**
- Create: `overrides/partials/comments.html`

- [ ] **Step 1: Create the override directory structure**

Run:

```bash
mkdir -p overrides/partials
```

Expected result:

```text
[no output]
```

- [ ] **Step 2: Write the comments partial**

Create `overrides/partials/comments.html` with:

```html
{% if page.meta.comments %}
  <h2 id="__comments">Comments</h2>
  <p>
    This page is wired for Giscus. Replace the placeholder values below with
    your real repository and category identifiers to activate comments.
  </p>
  <script
    src="https://giscus.app/client.js"
    data-repo="OWNER/REPOSITORY"
    data-repo-id="REPLACE_WITH_REPO_ID"
    data-category="Announcements"
    data-category-id="REPLACE_WITH_CATEGORY_ID"
    data-mapping="pathname"
    data-reactions-enabled="1"
    data-emit-metadata="1"
    data-input-position="top"
    data-theme="light"
    data-lang="en"
    crossorigin="anonymous"
    async
  >
  </script>

  <script>
    var giscus = document.querySelector("script[src*=giscus]")

    var palette = __md_get("__palette")
    if (palette && typeof palette.color === "object") {
      var theme = palette.color.scheme === "slate"
        ? "transparent_dark"
        : "light"

      giscus.setAttribute("data-theme", theme)
    }

    document.addEventListener("DOMContentLoaded", function () {
      var ref = document.querySelector("[data-md-component=palette]")
      if (!ref) return

      ref.addEventListener("change", function () {
        var palette = __md_get("__palette")
        if (palette && typeof palette.color === "object") {
          var theme = palette.color.scheme === "slate"
            ? "transparent_dark"
            : "light"

          var frame = document.querySelector(".giscus-frame")
          if (!frame) return

          frame.contentWindow.postMessage(
            { giscus: { setConfig: { theme: theme } } },
            "https://giscus.app"
          )
        }
      })
    })
  </script>
{% endif %}
```

- [ ] **Step 3: Verify the partial is discoverable by MkDocs**

Run:

```bash
mkdocs build
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
```

If the build fails here, the most likely issue is malformed Jinja/HTML in the partial.

- [ ] **Step 4: Inspect the created partial for placeholder clarity**

Run:

```bash
python - <<'PY'
from pathlib import Path
text = Path('overrides/partials/comments.html').read_text()
for token in ['OWNER/REPOSITORY', 'REPLACE_WITH_REPO_ID', 'REPLACE_WITH_CATEGORY_ID']:
    print(token, token in text)
PY
```

Expected result:

```text
OWNER/REPOSITORY True
REPLACE_WITH_REPO_ID True
REPLACE_WITH_CATEGORY_ID True
```

- [ ] **Step 5: Record a checkpoint**

Record this note in the execution log:

```text
Checkpoint: comments partial added with explicit Giscus placeholders and palette sync logic.
```

### Task 3: Turn the homepage into the visible demo page

**Files:**
- Modify: `docs/index.md`

- [ ] **Step 1: Inspect the current homepage before replacing it**

Run:

```bash
python - <<'PY'
from pathlib import Path
print(Path('docs/index.md').read_text())
PY
```

Expected output includes the starter heading:

```text
# Welcome to MkDocs
```

- [ ] **Step 2: Replace the homepage content with the demo page**

Replace `docs/index.md` with:

```markdown
---
comments: true
---

# MkDocs Material + Giscus Demo

This page demonstrates a minimal Giscus integration for a MkDocs site using
Material for MkDocs.

## What to expect

- The comment section should appear below this page.
- The embedded Giscus snippet still uses placeholder repository values.
- Replace those placeholder values in `overrides/partials/comments.html` to
  activate real comments.
```

- [ ] **Step 3: Build the site and verify the homepage still renders**

Run:

```bash
mkdocs build
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
```

- [ ] **Step 4: Serve or inspect the generated site to confirm the comments section exists**

Run:

```bash
python - <<'PY'
from pathlib import Path
html = Path('site/index.html').read_text()
checks = {
    'comments heading': 'Comments' in html,
    'giscus script': 'giscus.app/client.js' in html,
    'placeholder repo': 'OWNER/REPOSITORY' in html,
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected result:

```text
comments heading: True
giscus script: True
placeholder repo: True
```

- [ ] **Step 5: Record a final checkpoint**

Record this note in the execution log:

```text
Checkpoint: homepage updated, comment section rendered into built output, and placeholders are ready for real Giscus values.
```

## Final Verification

- [ ] Run the full final verification command:

```bash
mkdocs build
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
```

- [ ] Verify the final output still contains the key integration markers:

```bash
python - <<'PY'
from pathlib import Path
html = Path('site/index.html').read_text()
required = [
    'MkDocs Material + Giscus Demo',
    'Comments',
    'giscus.app/client.js',
    'OWNER/REPOSITORY',
]
for item in required:
    print(item, item in html)
PY
```

Expected result:

```text
MkDocs Material + Giscus Demo True
Comments True
giscus.app/client.js True
OWNER/REPOSITORY True
```
