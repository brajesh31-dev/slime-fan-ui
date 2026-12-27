# Resource Chart: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Native labeled sliders use input independently; cards with actual text category/value/max rebuild while inputs persist. Progress indicators and explicit total/percentage, not color alone. No external operations or service.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Percent rounded from aggregate points, not average of three individual percentages. No redistribution or conservation across categories, each bound independent. Empty total zero valid. Fictional counts only, no export.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
