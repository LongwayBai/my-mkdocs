# Local Page Feedback Design

## Goal

Add a lightweight thumbs up / thumbs down feedback control to each documentation page so a visitor can mark whether a page was helpful, with the choice stored only in the current browser.

## Current Project Context

- The site uses MkDocs with the Material theme.
- `theme.custom_dir` already points to `overrides`.
- `overrides/partials/comments.html` already exists and renders the page comment section when `page.meta.comments` is enabled.
- The repository is still intentionally minimal, with a small number of docs pages and no backend service.

## Scope

This design covers:

1. A page-level feedback bar with 👍 and 👎 actions.
2. Local persistence through `localStorage`.
3. Per-page state isolation using the current page path.
4. A small amount of theme-aligned styling.
5. Template integration through the existing MkDocs Material override structure.

This design does **not** include:

- Any server-side storage or aggregation.
- Any shared vote totals across users.
- Authentication or identity tracking.
- Analytics events or external API calls.
- A plugin-based abstraction layer.

## Recommended Approach

Render a small feedback partial near the bottom of each page and use a tiny inline script to manage a three-state value per page: `up`, `down`, or unset.

This is preferred because:

- it matches the current repo's minimal architecture;
- it avoids adding a backend or third-party dependency;
- it fits naturally into the existing Material override strategy;
- it can be implemented without inventing a new build or deployment workflow.

## Alternatives Considered

### 1. Local feedback partial + `localStorage` (**recommended**)

Pros:

- Minimal moving parts.
- Works offline once the page loads.
- Easy to understand and maintain.
- No privacy or credential concerns beyond normal browser storage.

Cons:

- Feedback is only visible to the same browser.
- No aggregate reporting.

### 2. Tie feedback to Giscus or GitHub discussions

Pros:

- Could make feedback visible beyond one browser.
- Reuses an existing comment-related area.

Cons:

- Much heavier than the requested need.
- Couples simple page sentiment to GitHub discussion mechanics.
- Harder to keep the interaction fast and lightweight.

### 3. Add a backend or third-party feedback service

Pros:

- Real cross-user statistics.
- Future expansion path for analytics.

Cons:

- Unnecessary for the current requirement.
- Introduces infrastructure, deployment, and privacy decisions.

## File-Level Design

### `overrides/partials/feedback.html`

New partial responsible for rendering the feedback UI.

Behavior:

- render a short prompt such as `Was this page helpful?`
- render two buttons: 👍 Helpful and 👎 Not helpful
- include semantic attributes or data attributes so JavaScript can identify the control
- keep markup self-contained and readable

### `overrides/main.html` or another appropriate Material override entry point

One template override will include the feedback partial in the page layout.

Desired placement:

- below the main article content;
- above or near the comments area if comments are enabled;
- visually secondary to the article content itself.

The exact insertion point should follow Material's existing block structure rather than duplicating large template sections.

### `docs/stylesheets/feedback.css`

New stylesheet for small, focused feedback styling.

Responsibilities:

- layout for the feedback row;
- button appearance consistent with Material;
- clear selected state for thumbs up vs thumbs down;
- acceptable spacing on mobile and desktop.

### `docs/javascripts/feedback.js`

New JavaScript file for client-side behavior.

Responsibilities:

- build a storage key from the current pathname;
- restore saved state on load;
- toggle between `up`, `down`, and unset;
- update button selected state and accessible attributes;
- fail safely if `localStorage` is unavailable.

### `mkdocs.yml`

Will be extended only as needed to register the new CSS and JavaScript assets if they are not already configured.

No new plugins are required for this feature.

## Data Model

Each page stores one value in `localStorage`.

- key shape: a stable prefix plus the current page pathname, for example `page-feedback:/guide/getting-started/`
- value: `up` or `down`
- missing key: means no selection has been made

Interaction rules:

- click 👍 when unset → save `up`
- click 👎 when unset → save `down`
- click the opposite button → replace the saved value
- click the already selected button → remove the saved value

## User Experience

On a page that includes the feature:

1. The visitor sees a small prompt asking whether the page was helpful.
2. The visitor can choose either 👍 or 👎.
3. The chosen option is highlighted immediately.
4. Refreshing the page preserves the state in the same browser.
5. Moving to another page shows that page's own independent state.

The component should feel lightweight and non-intrusive, more like a page utility than a call to action.

## Accessibility and Behavior Constraints

- Buttons must remain keyboard reachable.
- Selected state must be exposed through visible styling and accessible state such as `aria-pressed`.
- The feature must remain usable when comments are disabled for a page.
- If script execution fails, the page content must still render normally.
- If `localStorage` access throws, the component should degrade to a non-persistent interaction or a no-op without breaking the page.

## Verification Plan

Implementation will be considered successful when:

1. The site builds successfully with the new template/assets.
2. A feedback bar appears on the intended page location.
3. Clicking 👍 and 👎 updates the selected state correctly.
4. Refreshing the page restores the saved state from `localStorage`.
5. Different page paths keep independent selections.
6. The page remains usable if no feedback has been chosen.

## Out of Scope Follow-Ups

Possible future extensions after this feature:

- opt-in or opt-out control through page front matter;
- localized wording for multilingual docs;
- sending aggregate feedback to a backend service;
- adding optional text feedback after a 👎 selection;
- showing site-wide statistics or admin reporting.
