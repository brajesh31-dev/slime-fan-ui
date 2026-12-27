# State and data: Host Supplies

Fixed requirements Cups8/Napkins12/Trays4 with initial availability4/8/4. Update sets selected count integer0–50; blank coerces0, invalid silently ignored. Missing per category max(0,required-available), surplus never offsets other shortage. No actual inventory or purchases.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#supplies` | `HTMLDivElement` |  |
| `#missing` | `HTMLParagraphElement` |  |

State ephemeral closure/input/DOM. No real guest records, purchases, accounts, network or actual inventory. Common download helper presence not proof of wired export; explicit available Download writes only local data. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
