# Garden Maze: visual system and customization

[Stylesheet](../garden-maze.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square illustrative spans with green background and symbolic token/path/wall/flower. Preserve textual moves and summary; test actual accessible feedback rather than claiming all grid state accessible. No real navigation.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed 4×4 illustrated paper puzzle, initial token and goal markers, three blocked cells. Four native directional buttons attempt one adjacent tile change; board bounds/blocked cells reject without increasing count. Each accepted move increments steps; summary ARRIVED only token equals local goal. Buttons remain enabled even at boundary/goal. Restart returns initial position and zero. This is abstract paper game, not actual navigation, targeting, geography, facility movement or planning.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
