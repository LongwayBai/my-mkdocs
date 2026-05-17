# Local Page Feedback Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a local thumbs up / thumbs down feedback control to the MkDocs site that stores one per-page choice in the current browser and renders between page content and comments.

**Architecture:** Use Material for MkDocs' existing `partials/feedback.html` insertion point instead of overriding `main.html`. The implementation will register one stylesheet and one JavaScript file in `mkdocs.yml`, create a custom feedback partial in `overrides/partials/feedback.html`, and keep all state in `localStorage` keyed by `window.location.pathname`.

**Tech Stack:** MkDocs, Material for MkDocs, Jinja partial overrides, vanilla JavaScript, CSS, localStorage

---

## File Structure

- Modify: `mkdocs.yml`
  - Register the feedback stylesheet and JavaScript asset.
- Create: `docs/stylesheets/feedback.css`
  - Style the feedback bar and selected button states.
- Create: `docs/javascripts/feedback.js`
  - Handle storage key generation, restore state, toggle state, and accessibility state.
- Create: `overrides/partials/feedback.html`
  - Render the feedback prompt and buttons at Material's existing feedback insertion point.

No automated test framework exists in this repository. Verification will use `mkdocs build`, generated HTML inspection, and browser-level manual behavior checks during execution.

### Task 1: Register feedback assets in MkDocs

**Files:**
- Modify: `mkdocs.yml`

- [ ] **Step 1: Inspect the current MkDocs config**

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

theme:
  name: material
  custom_dir: overrides
```

- [ ] **Step 2: Write a build check that proves the new assets are not registered yet**

Run:

```bash
python - <<'PY'
from pathlib import Path
text = Path('mkdocs.yml').read_text()
checks = {
    'extra_css': 'extra_css:' in text,
    'extra_javascript': 'extra_javascript:' in text,
    'feedback.css': 'feedback.css' in text,
    'feedback.js': 'feedback.js' in text,
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected output:

```text
extra_css: False
extra_javascript: False
feedback.css: False
feedback.js: False
```

- [ ] **Step 3: Update `mkdocs.yml` to register the feedback assets**

Replace `mkdocs.yml` with:

```yaml
site_name: My Docs

theme:
  name: material
  custom_dir: overrides

extra_css:
  - stylesheets/feedback.css

extra_javascript:
  - javascripts/feedback.js
```

- [ ] **Step 4: Verify the config now includes the asset registrations**

Run:

```bash
python - <<'PY'
from pathlib import Path
text = Path('mkdocs.yml').read_text()
checks = {
    'extra_css': 'extra_css:' in text,
    'extra_javascript': 'extra_javascript:' in text,
    'feedback.css': 'stylesheets/feedback.css' in text,
    'feedback.js': 'javascripts/feedback.js' in text,
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected output:

```text
extra_css: True
extra_javascript: True
feedback.css: True
feedback.js: True
```

- [ ] **Step 5: Run a build to confirm the config is valid**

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

### Task 2: Add the feedback partial markup

**Files:**
- Create: `overrides/partials/feedback.html`

- [ ] **Step 1: Confirm the current override file inventory before adding the new partial**

Run:

```bash
python - <<'PY'
from pathlib import Path
paths = sorted(str(path) for path in Path('overrides').rglob('*') if path.is_file())
for path in paths:
    print(path)
PY
```

Expected output:

```text
overrides/partials/comments.html
```

- [ ] **Step 2: Write the feedback partial**

Create `overrides/partials/feedback.html` with:

```html
<section class="page-feedback" aria-labelledby="page-feedback-title">
  <p id="page-feedback-title" class="page-feedback__title">Was this page helpful?</p>
  <div class="page-feedback__actions" data-feedback-root>
    <button
      type="button"
      class="page-feedback__button"
      data-feedback-button="up"
      aria-pressed="false"
    >
      <span aria-hidden="true">👍</span>
      <span>Helpful</span>
    </button>
    <button
      type="button"
      class="page-feedback__button"
      data-feedback-button="down"
      aria-pressed="false"
    >
      <span aria-hidden="true">👎</span>
      <span>Not helpful</span>
    </button>
  </div>
</section>
```

- [ ] **Step 3: Verify the partial now exists alongside the comments override**

Run:

```bash
python - <<'PY'
from pathlib import Path
checks = {
    'feedback partial': Path('overrides/partials/feedback.html').exists(),
    'comments partial': Path('overrides/partials/comments.html').exists(),
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected output:

```text
feedback partial: True
comments partial: True
```

- [ ] **Step 4: Build the site and confirm the generated homepage now includes the feedback markup**

Run:

```bash
mkdocs build && python - <<'PY'
from pathlib import Path
html = Path('site/index.html').read_text()
checks = {
    'feedback title': 'Was this page helpful?' in html,
    'helpful button': 'data-feedback-button="up"' in html,
    'not helpful button': 'data-feedback-button="down"' in html,
    'comments heading': 'Comments' in html,
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
feedback title: True
helpful button: True
not helpful button: True
comments heading: True
```

### Task 3: Add focused feedback styling

**Files:**
- Create: `docs/stylesheets/feedback.css`

- [ ] **Step 1: Verify the stylesheet directory does not exist yet**

Run:

```bash
python - <<'PY'
from pathlib import Path
print(Path('docs/stylesheets').exists())
PY
```

Expected output:

```text
False
```

- [ ] **Step 2: Create `docs/stylesheets/feedback.css` with the initial styles**

Create `docs/stylesheets/feedback.css` with:

```css
.page-feedback {
  margin: 2rem 0 1rem;
  padding: 1rem;
  border: 1px solid var(--md-default-fg-color--lightest);
  border-radius: 0.8rem;
  background: var(--md-default-bg-color);
}

.page-feedback__title {
  margin: 0 0 0.75rem;
  font-weight: 600;
}

.page-feedback__actions {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.page-feedback__button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 0.9rem;
  border: 1px solid var(--md-default-fg-color--lighter);
  border-radius: 999px;
  background: transparent;
  color: var(--md-default-fg-color);
  cursor: pointer;
  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
}

.page-feedback__button:hover,
.page-feedback__button:focus-visible {
  border-color: var(--md-primary-fg-color);
}

.page-feedback__button.is-selected {
  border-color: var(--md-primary-fg-color);
  background: var(--md-primary-fg-color);
  color: var(--md-primary-bg-color);
}
```

- [ ] **Step 3: Confirm the stylesheet file exists and contains the selected-state rule**

Run:

```bash
python - <<'PY'
from pathlib import Path
text = Path('docs/stylesheets/feedback.css').read_text()
checks = {
    'file exists': Path('docs/stylesheets/feedback.css').exists(),
    'selected class': '.page-feedback__button.is-selected' in text,
    'feedback root class': '.page-feedback {' in text,
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected output:

```text
file exists: True
selected class: True
feedback root class: True
```

- [ ] **Step 4: Build and verify the stylesheet asset is referenced in the generated homepage**

Run:

```bash
mkdocs build && python - <<'PY'
from pathlib import Path
html = Path('site/index.html').read_text()
print('stylesheets/feedback.css' in html)
PY
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
True
```

### Task 4: Add the feedback interaction script

**Files:**
- Create: `docs/javascripts/feedback.js`

- [ ] **Step 1: Verify the JavaScript directory does not exist yet**

Run:

```bash
python - <<'PY'
from pathlib import Path
print(Path('docs/javascripts').exists())
PY
```

Expected output:

```text
False
```

- [ ] **Step 2: Create `docs/javascripts/feedback.js` with the localStorage behavior**

Create `docs/javascripts/feedback.js` with:

```javascript
(function () {
  function getStorageKey() {
    return "page-feedback:" + window.location.pathname;
  }

  function readValue() {
    try {
      return window.localStorage.getItem(getStorageKey());
    } catch (error) {
      return null;
    }
  }

  function writeValue(value) {
    try {
      if (value) {
        window.localStorage.setItem(getStorageKey(), value);
      } else {
        window.localStorage.removeItem(getStorageKey());
      }
    } catch (error) {
      return;
    }
  }

  function applyState(root, value) {
    var buttons = root.querySelectorAll("[data-feedback-button]");

    buttons.forEach(function (button) {
      var isSelected = button.getAttribute("data-feedback-button") === value;
      button.classList.toggle("is-selected", isSelected);
      button.setAttribute("aria-pressed", isSelected ? "true" : "false");
    });
  }

  function initFeedback(root) {
    applyState(root, readValue());

    root.querySelectorAll("[data-feedback-button]").forEach(function (button) {
      button.addEventListener("click", function () {
        var nextValue = button.getAttribute("data-feedback-button");
        var currentValue = readValue();
        var valueToStore = currentValue === nextValue ? null : nextValue;

        writeValue(valueToStore);
        applyState(root, valueToStore);
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-feedback-root]").forEach(initFeedback);
  });
})();
```

- [ ] **Step 3: Confirm the script contains the per-page key and selected-state logic**

Run:

```bash
python - <<'PY'
from pathlib import Path
text = Path('docs/javascripts/feedback.js').read_text()
checks = {
    'storage prefix': 'page-feedback:' in text,
    'pathname usage': 'window.location.pathname' in text,
    'aria pressed': 'aria-pressed' in text,
    'selected class toggle': 'is-selected' in text,
}
for name, ok in checks.items():
    print(f'{name}: {ok}')
PY
```

Expected output:

```text
storage prefix: True
pathname usage: True
aria pressed: True
selected class toggle: True
```

- [ ] **Step 4: Build and verify the script asset is referenced in the generated homepage**

Run:

```bash
mkdocs build && python - <<'PY'
from pathlib import Path
html = Path('site/index.html').read_text()
print('javascripts/feedback.js' in html)
PY
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
True
```

### Task 5: Verify end-to-end behavior in the browser

**Files:**
- Verify: `site/index.html`
- Verify: browser localStorage for the built site

- [ ] **Step 1: Build the site before manual verification**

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

- [ ] **Step 2: Start the local docs server**

Run:

```bash
mkdocs serve
```

Expected result:

```text
INFO    -  Building documentation...
INFO    -  [..] Serving on http://127.0.0.1:8000/
```

- [ ] **Step 3: Verify the initial no-selection state in the browser**

Open `http://127.0.0.1:8000/` in a browser and confirm:

```text
- The prompt "Was this page helpful?" is visible.
- Neither button is selected on first load.
- The feedback bar appears before the comments section.
```

- [ ] **Step 4: Verify thumbs-up selection and persistence**

In the browser:

```text
1. Click 👍 Helpful.
2. Confirm the 👍 button shows the selected style.
3. Refresh the page.
4. Confirm 👍 remains selected.
5. In DevTools > Application > Local Storage, confirm the key `page-feedback:/` exists with value `up`.
```

- [ ] **Step 5: Verify toggle-off and thumbs-down replacement behavior**

In the browser:

```text
1. Click 👍 Helpful again and confirm the selection clears.
2. Confirm the `page-feedback:/` localStorage key is removed.
3. Click 👎 Not helpful.
4. Confirm 👎 becomes selected.
5. Refresh the page and confirm 👎 remains selected.
6. Confirm the `page-feedback:/` key now has value `down`.
```

## Final Verification

- [ ] Run the final build command:

```bash
mkdocs build
```

Expected result:

```text
INFO    -  Cleaning site directory
INFO    -  Building documentation to directory: .../site
INFO    -  Documentation built in ... seconds
```

- [ ] Verify the built homepage contains the key integration markers:

```bash
python - <<'PY'
from pathlib import Path
html = Path('site/index.html').read_text()
required = [
    'Was this page helpful?',
    'data-feedback-button="up"',
    'data-feedback-button="down"',
    'stylesheets/feedback.css',
    'javascripts/feedback.js',
    'Comments',
]
for item in required:
    print(item, item in html)
PY
```

Expected result:

```text
Was this page helpful? True
data-feedback-button="up" True
data-feedback-button="down" True
stylesheets/feedback.css True
javascripts/feedback.js True
Comments True
```
