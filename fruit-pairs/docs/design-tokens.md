# Fruit Pairs: visual system and customization

[Stylesheet](../fruit-pairs.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Four-column square cards with 23px glyphs, readable native names. Preserve disabled/revealed state, focus and text summary. Decorative glyphs only, no food guidance.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Eight fixed decorative fruit glyphs arranged four matching pairs. First click reveals one and disables that card; second matches →both retained in done and temporary shown cleared, or mismatch →both shown and all cards disabled until Hide unmatched. Hide also can clear single reveal. Reset same deck and clears arrays. No actual food, health, memory assessment or purchases.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
