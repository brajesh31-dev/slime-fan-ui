# Basket Share: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Native mock units1–60 and baskets2–8; each gets floor(units/baskets) decorative tokens, remainder modulo. One card per basket, zero share valid. No actual food distribution, dietary or storage guidance.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#units` | `HTMLInputElement` | type=range, min=1, max=60 |
| `#count` | `HTMLInputElement` | type=range, min=2, max=8 |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#baskets` | `HTMLDivElement` |  |
| `#left` | `HTMLParagraphElement` |  |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](basket-share.js)
