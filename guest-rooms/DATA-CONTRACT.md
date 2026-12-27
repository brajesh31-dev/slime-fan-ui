# State and data: Guest Rooms

Three invented rooms capacities2/4/6. Assign trimmed nonempty unique exact-case group and integer size>=1 to first available fitting room in fixed order; no room chosen manually. Duplicate same exact name across occupied rooms rejected, empty/unavailable rejected. Release clears group/count. Fictional token UI only, no real accommodation, bookings, personal records or commerce.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#rooms` | `HTMLDivElement` |  |
| `#summary` | `HTMLSpanElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral closure/input/DOM. No real guest records, purchases, accounts, network or actual inventory. Common download helper presence not proof of wired export; explicit available Download writes only local data. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
