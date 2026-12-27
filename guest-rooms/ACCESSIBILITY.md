# Accessibility: Guest Rooms

Native group/size controls; generated Release names identify room. Count available rooms not beds/people; card text explicit capacity.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#guest` | `HTMLInputElement` | maxlength=40 |
| `#people` | `HTMLInputElement` | type=number, min=1, max=6 |
| `#assign` | `HTMLButtonElement` |  |
| `#rooms` | `HTMLDivElement` |  |

Native keyboard semantics apply; summary separate from role=status not necessarily announced. Review focus after redraw, readable text, 930/390/320 CSS pixels, zoom and reduced motion. Review requirements are not certified full compliance.

[Markup](index.html) · [CSS](guest-rooms.css) · [Testing](TESTING.md)
