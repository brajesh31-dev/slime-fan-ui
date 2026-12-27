# Welcome Letter

![Existing authorized source illustration](assets/welcome-letter.webp)

Compose a fictional welcome letter with live preview and download a local text copy.

[API](API.md) · [USAGE](USAGE.md) · [ACCESSIBILITY](ACCESSIBILITY.md) · [INTEGRATION](INTEGRATION.md) · [DESIGN-TOKENS](DESIGN-TOKENS.md) · [DATA-CONTRACT](DATA-CONTRACT.md) · [TROUBLESHOOTING](TROUBLESHOOTING.md) · [TESTING](TESTING.md)

## Actual model

Native guest/body/host raw strings mirrored text with greeting/closing; no validation, empty values allowed. Explicit local text download uses fixed branded filename embedded in runtime, held source-only by strict boundary. New fixture sets synthetic names/body, no download performed, no actual message, contact or event.

Paper greeting/body/closing text.

Open [index.html](index.html) or serve authorized source. Deferred [classic script](welcome-letter.js) uses native document-wide selectors. No runtime dependencies, custom element, exported API, persistence or network. Reload restores local state.

## Native controls and outputs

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

## Distribution and rights

Held source-only due branded/named runtime coupling or fixed source artwork. No new strict package coordinate; authorized source/gallery unchanged.

No new registry command. Use authorized illustrated source.

Original generated fan-inspired illustration; unofficial project not endorsed by rights holders. MIT covers original software, not anime IP or separate art. [LICENSE](LICENSE) · [repository README](../README.md). Fictional benign craft and mock point models only.
