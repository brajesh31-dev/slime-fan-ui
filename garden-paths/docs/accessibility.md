# Garden Paths: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled select uses change; static SVG with fictional garden map name and textual fictional paces. Inputs persist while SVG children rebuild. #summary and status unchanged; actual readout #distance independent of highlight color.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Fixed preset choice only, no searching, arbitrary start/end or computed optimization. Rounded local drawing units cannot translate to geography. No travel, routing advice, map service, actual navigation, export or targeting.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
