# Tea Table: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Eight mock slots empty; clicking empty inserts chosen design, occupied clears regardless current design. To replace, clear then place. Duplicates allowed, Clear empties all. No real tea preparation, food/drink handling or service.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#design` | `HTMLSelectElement` |  |
| `#tray` | `HTMLDivElement` |  |
| `#clear` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#tray` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](tea-table.js)
