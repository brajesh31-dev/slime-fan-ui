# Town Story: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Generated Up and Down buttons named by toy label, boundaries disabled. Redraw replaces all row nodes without explicit focus restoration. Check/Reset persistent. Text ordered headings and explicit verdict, inspect current order before trusting stale result.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Raw move assumes enabled adjacent index, do not bypass native guard. Completion does not lock edits; Check recalculates only on button. No undo beyond moving back or Reset. Toy sequence only, no timeline, event booking, actual service or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
