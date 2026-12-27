# Planter Colors: visual system and customization

[Stylesheet](../planter-colors.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column square buttons, green background and double border with inline flower foreground color. Preserve accessible names and count independent of color, review contrast. No actual plant production.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Six initially empty local cells. Selected Turquoise/Pink/Golden label determines illustrative flower when empty clicked; occupied click clears it. Summary count nonempty. Clear empties all and keeps selection. No actual plants, cultivation, chemicals, planting procedure, property or physical garden planning.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
