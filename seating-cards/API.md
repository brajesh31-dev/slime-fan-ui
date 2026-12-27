# Seating Cards: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Six mock places, click empty uses native selected host-provided sample key if not already present, duplicate rejected. Click occupied clears irrespective selection; reset all. Source HTML named options excluded strict code artifact, runtime generic. No real seating, people/attendance or reservation.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLSelectElement` |  |
| `#seats` | `HTMLDivElement` |  |
| `#reset` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#seats` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](seating-cards.js)
