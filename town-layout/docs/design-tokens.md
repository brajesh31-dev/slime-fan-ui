# Town Layout: visual system and customization

[Stylesheet](../town-layout.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three-column square symbol grid with natural decorative accent. Preserve names, pressed state, separate legend and count, not only icons. No real town or construction visualization.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Nine empty decorative plot indices. Clicking empty assigns selected Garden/Market/Library icon; occupied click clears, not replaces with current selection. Summary count used; legend per-category counts. Clear empties all and retains selection. This is local symbolic occupancy, not actual urban planning, engineering, property, infrastructure, location or targeting.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
