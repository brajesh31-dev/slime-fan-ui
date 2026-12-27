# Garden Maze: native DOM API

[Source](index.html) · [Runtime](garden-maze.js) · [State contract](docs/data-contract.md) · [Type-only selectors](types/component.d.ts)

No public class, custom element, exported method, custom event, event.detail or remote API. These IDs form the real integration boundary for this independent browser document.

| Selector | Native markup | Actual event |
| --- | --- | --- |
| `#up` | button; no declared attributes | click: toy adjacent move |
| `#down` | button; no declared attributes | click: toy adjacent move |
| `#left` | button; no declared attributes | click: toy adjacent move |
| `#right` | button; no declared attributes | click: toy adjacent move |
| `#reset` | button; no declared attributes | click: restore initial toy token/steps |

No native select options.

Declared output nodes:

- `#summary` (span)
- `#maze` (div)
- `#moves` (p)
- `#status` (p) role=status

Fixed 4×4 illustrated paper puzzle, initial token and goal markers, three blocked cells. Four native directional buttons attempt one adjacent tile change; board bounds/blocked cells reject without increasing count. Each accepted move increments steps; summary ARRIVED only token equals local goal. Buttons remain enabled even at boundary/goal. Restart returns initial position and zero. This is abstract paper game, not actual navigation, targeting, geography, facility movement or planning.

Invalid attempts do not redraw or increment. Arrived state not locked and can be changed by later valid motion. Restart fixed board, no shuffle/history. No real maps, obstacles, directions, physical path, safety or export. Abstract local grid only.

Use the original [browser scenario](../tools/test-components.cjs) and the new source-derived [fixture](tests/fixtures/scenario.json) for meaningful state transitions. A compatible host must supply actual DOM and dispatch native input or change events when assigning values programmatically. This remains fictional notebook UI, not calibration, real measurement, forecast, scientific advice or service.

The declaration file is source-only documentation of actual selectors, not runtime exports or a guaranteed package file. Original runtime remains unchanged.
