# State and data: Market Ledger

Fixed invented 80-point budget, Add trims nonempty supply and integer points1–remaining, duplicate names allowed. Rejection leaves entries unchanged; previous status can remain after valid action. Undo pops latest entry. No currency, real purchasing or payments.

| Selector | Native element | Markup constraints |
|---|---|---|
| `#ledger` | `HTMLDivElement` |  |
| `#balance` | `HTMLParagraphElement` |  |
| `#status` | `HTMLParagraphElement` | role=status |

State ephemeral closure/input/DOM. No real guest records, purchases, accounts, network or actual inventory. Common download helper presence not proof of wired export; explicit available Download writes only local data. Reload resets. [Exact contract](contracts/component.json) · [Native type map](types/component.d.ts) · [Fixture](tests/fixtures/scenario.json)
