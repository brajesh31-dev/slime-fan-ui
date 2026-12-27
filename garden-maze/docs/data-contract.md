# Garden Maze: actual DOM state and data contract

[Implementation](../garden-maze.js) · [Control contract](../contracts/component.json) · [Type declarations](../types/component.d.ts)

## Native controls

| Selector | Actual markup | Event and effect |
| --- | --- | --- |
| `#up` | button; no declared attributes | click: toy adjacent move |
| `#down` | button; no declared attributes | click: toy adjacent move |
| `#left` | button; no declared attributes | click: toy adjacent move |
| `#right` | button; no declared attributes | click: toy adjacent move |
| `#reset` | button; no declared attributes | click: restore initial toy token/steps |

No native select options.

## Declared outputs

- `#summary` (span)
- `#maze` (div)
- `#moves` (p)
- `#status` (p) role=status

The host must include exact IDs. Some descendants are constructed at runtime rather than declared in HTML. Read the actual data state from DOM text/properties; no custom events or mutable global API are offered.

## Model and invariants

Fixed 4×4 illustrated paper puzzle, initial token and goal markers, three blocked cells. Four native directional buttons attempt one adjacent tile change; board bounds/blocked cells reject without increasing count. Each accepted move increments steps; summary ARRIVED only token equals local goal. Buttons remain enabled even at boundary/goal. Restart returns initial position and zero. This is abstract paper game, not actual navigation, targeting, geography, facility movement or planning.

## Edge behavior

Invalid attempts do not redraw or increment. Arrived state not locked and can be changed by later valid motion. Restart fixed board, no shuffle/history. No real maps, obstacles, directions, physical path, safety or export. Abstract local grid only.

Use [scenario fixture](../tests/fixtures/scenario.json) to reproduce valid/invalid transitions. Inputs assigned by code do not automatically emit native events; preserve the actual handler type listed. Existing runtime remains unchanged. The [static test](../tests/contract.test.cjs) checks identifiers and source correspondence, not dynamic behavior.
