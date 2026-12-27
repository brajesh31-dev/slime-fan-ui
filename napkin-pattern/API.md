# Napkin Pattern: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Rows and columns each2–6, selected motif repeats in CSS grid; alternating text color by flat index. Summary rows×columns, not separate types. No actual manufacturing, product design guarantee or export.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rows` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#cols` | `HTMLInputElement` | type=range, min=2, max=6 |
| `#motif` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#pattern` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](napkin-pattern.js)
