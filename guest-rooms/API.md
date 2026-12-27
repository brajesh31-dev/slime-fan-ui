# Guest Rooms: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Three invented rooms capacities2/4/6. Assign trimmed nonempty unique exact-case group and integer size>=1 to first available fitting room in fixed order; no room chosen manually. Duplicate same exact name across occupied rooms rejected, empty/unavailable rejected. Release clears group/count. Fictional token UI only, no real accommodation, bookings, personal records or commerce.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLInputElement` | maxlength=40 |
| `#people` | `HTMLInputElement` | type=number, min=1, max=6 |
| `#assign` | `HTMLButtonElement` |  |
| `#rooms` | `HTMLDivElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rooms` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](guest-rooms.js)
