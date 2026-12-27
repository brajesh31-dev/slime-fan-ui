# Market Inventory: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Five fixed invented goods, category filter and lowercase untrimmed title search combine; sort name locale or ascending stock. No editing, purchasing or actual inventory. Fixed list includes decorative food-label names only, no dietary guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#query` | `HTMLInputElement` | type=search |
| `#category` | `HTMLSelectElement` |  |
| `#sort` | `HTMLSelectElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#goods` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](market-inventory.js)
