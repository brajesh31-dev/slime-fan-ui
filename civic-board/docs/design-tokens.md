# Civic Board: visual system and customization

[Stylesheet](../civic-board.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Three responsive compact columns with task buttons and text headings. Preserve labels and focus/disabled state, verify small-width targets. Decorative project-board metaphor only.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Four fixed fictional task labels with stages0 Planned,1 Underway,2 Finished. Initial2 planned/1 underway/1 finished. Enabled task click snapshots full array and increments stage; Finished native disabled. Undo restores preceding array; Restore exact initial and clears history. Summary finished count. No actual city tasks, public records, personnel assignment or project management.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
