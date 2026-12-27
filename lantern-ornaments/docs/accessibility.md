# Lantern Ornaments: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled count/glow/pattern input controls remain as ornaments rebuild. Summary count plus current slider/pattern values convey state independent of color. Decorative glyph spans noninteractive; no actual lighting feedback or safety indication.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Glow blur in CSS px, not brightness/temperature/power. Alternating deterministic first honey. Zero glow still renders ornaments and shadow style, not actual off state. No physical lantern operation, candles, wiring, fabrication, export or event service.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
