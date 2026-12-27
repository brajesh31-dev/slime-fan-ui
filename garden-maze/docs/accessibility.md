# Garden Maze: accessibility and keyboard review

[Usage](usage.md) · [Native interface](data-contract.md)

Board spans are static glyphs with no explicit per-cell semantic labels; directional controls and Restart are native buttons. Step text and summary independent of glyph visibility. Buttons remain persistent while board redraws. No real device routing or keyboard grid movement API.

## Manual review sequence

1. Load a fresh page and Tab through native controls. Preserve their logical order and visible focus; ordinary buttons use Enter/Space, native inputs use the browser's editing and keyboard semantics.
2. Follow the [fixture](../tests/fixtures/scenario.json). Verify the named state readout after each activation. Reacquire dynamically replaced target nodes; avoid relying on artwork or mouse hover.
3. Repeat at 930, 390 and 320 CSS-pixel widths, increased zoom and reduced-motion preference. Check no clipping/overflow of actual controls and summary text.
4. Review with a screen reader and evaluate announcements, contrast, focus progression and touch targets; a static source read and automated scenario alone do not establish WCAG certification.

Specific recovery: Invalid attempts do not redraw or increment. Arrived state not locked and can be changed by later valid motion. Restart fixed board, no shuffle/history. No real maps, obstacles, directions, physical path, safety or export. Abstract local grid only.

The source illustration has its own alt text and does not function as an input. Preserve labels and native disabled/pressed semantics in any independently authorized host.
