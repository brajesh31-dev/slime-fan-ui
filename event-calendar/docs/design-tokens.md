# Event Calendar: visual system and customization

[Stylesheet](../event-calendar.css) · [Accessibility](accessibility.md) · [Data contract](data-contract.md)

Seven text cards with ordered day names and optional Remove. Keep Free label/count and dynamic names, do not imply real availability or event confirmation. No actual planning service.

## Shared folio system

The existing stylesheet defines root tokens, page spread, decorative illustration and controls. Work and spread grids collapse at 660px; native fields retain visible focus, controls have min-height constraints and reduced-motion preference disables animation/transition. The existing button hover effect moves enabled buttons only. Keep layout and visual motion subordinate to control behavior.

## Preserve state shape

Fixed seven fictional weekday keys; Add trims nonempty local label, native day selected. Reject if same day already assigned; no duplicate prevention across days. Remove deletes day key. Always renders seven day cards in fixed Mon–Sun order with Free fallback. Summary occupied days. No actual date/time, invitation, scheduling service, alert, calendar or booking.

Token changes should not silently change selector IDs or state semantics. Confirm text, geometry and count after a style edit. Graphic color, material texture and fan-inspired illustration are visual treatment only; no real measurement or external service is represented. Review contrast and actual keyboard focus at every breakpoint. No visual rendering changed here.
