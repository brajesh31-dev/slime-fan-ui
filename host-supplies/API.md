# Host Supplies: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Fixed requirements Cups8/Napkins12/Trays4 with initial availability4/8/4. Update sets selected count integer0–50; blank coerces0, invalid silently ignored. Missing per category max(0,required-available), surplus never offsets other shortage. No actual inventory or purchases.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#item` | `HTMLSelectElement` |  |
| `#amount` | `HTMLInputElement` | type=number, min=0, max=50 |
| `#update` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supplies` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](host-supplies.js)
