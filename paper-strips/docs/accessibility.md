# Paper Strips: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native sliders labeled, static spans show each whole part and optional remainder text, actual result readable without color. Fields persist while spans rebuild. #summary/status unchanged. Review wrapping at small width, icon-free numeric output.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Remainder not counted as whole strip. When strip selected larger than sheet, zero whole spans and one remainder span. CSS percent widths are model display, actual pixel dimensions may differ due borders/wrap. No physical measurement, cutting instructions or export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
