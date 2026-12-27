# Welcome Letter: native DOM contract

Existing selectors, actual native event handlers and observable results define source interface, not runtime class or JS SDK.

Native guest/body/host raw strings mirrored text with greeting/closing; no validation, empty values allowed. Explicit local text download uses fixed branded filename embedded in runtime, held source-only by strict boundary. New fixture sets synthetic names/body, no download performed, no actual message, contact or event.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLInputElement` | maxlength=45 |
| `#body` | `HTMLTextAreaElement` | maxlength=200 |
| `#host` | `HTMLInputElement` | maxlength=45 |
| `#save` | `HTMLButtonElement` |  |

| Selector | Native element | Markup constraints |
|---|---|---|
| `#to` | `HTMLHeadingElement` |  |
| `#copy` | `HTMLParagraphElement` |  |
| `#from` | `HTMLParagraphElement` |  |

Redraw may replace generated nodes; re-query after action. Property assignment alone does not dispatch native handler. Use unique compatible markup in independent document.

[Contract](contracts/component.json) · [Native source-only types](types/component.d.ts) · [Script](welcome-letter.js)
