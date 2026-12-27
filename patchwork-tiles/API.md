# Patchwork Tiles: native DOM API

[Source](index.html) · [Runtime](patchwork-tiles.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#color` | select; no declared attributes | read palette on tile click |
| `#mirror` | input; type=checkbox; checked=None | read diagonal reflection flag |
| `#undo` | button; no declared attributes | click: previous array snapshot |
| `#reset` | button; no declared attributes | click: snapshot then clear |

- `#color`: Turquoise (`#167f80`), Honey (`#c99354`), Garden (`#72965d`)

Declared output nodes:

- `#summary` (span)
- `#patchwork` (div)
- `#status` (p) role=status

Private 16-cell array starts cream. Click snapshots full array and assigns selected color. Reflect diagonally checkbox additionally paints transposed row/column partner; diagonal cells map to themselves. Summary counts noncream cells. Undo previous array; Clear records snapshot then sets cream. Pure decorative local color grid, not real textile or material procedure.

Reflect affects future edits only; no changes on toggle alone. Click same shade records history including no-op. Clear empty also history and retains choice/checkbox. Undo restores array rather than selected inputs. No physical crafting, construction or export.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
