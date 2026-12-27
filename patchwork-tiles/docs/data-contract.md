# Patchwork Tiles: actual DOM state and data contract

[Implementation](../patchwork-tiles.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#color` | select; no declared attributes | read palette on tile click |
| `#mirror` | input; type=checkbox; checked=None | read diagonal reflection flag |
| `#undo` | button; no declared attributes | click: previous array snapshot |
| `#reset` | button; no declared attributes | click: snapshot then clear |

- `#color`: Turquoise (`#167f80`), Honey (`#c99354`), Garden (`#72965d`)

## Declared outputs

- `#summary` (span)
- `#patchwork` (div)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Private 16-cell array starts cream. Click snapshots full array and assigns selected color. Reflect diagonally checkbox additionally paints transposed row/column partner; diagonal cells map to themselves. Summary counts noncream cells. Undo previous array; Clear records snapshot then sets cream. Pure decorative local color grid, not real textile or material procedure.

## Edge behavior

Reflect affects future edits only; no changes on toggle alone. Click same shade records history including no-op. Clear empty also history and retains choice/checkbox. Undo restores array rather than selected inputs. No physical crafting, construction or export.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
