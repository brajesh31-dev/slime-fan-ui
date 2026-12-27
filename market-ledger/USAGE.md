# Use Market Ledger

Open [source demo](index.html) from fresh state using benign synthetic values.

1. click `#add` → `#balance` text `68 points left`.
2. fill `#points` with `80` → `#balance` text `68 points left`.
3. click `#add` → `#status` text `Invalid item or insufficient points`.
4. click `#undo` → `#balance` text `80 points left`.

Fixed invented 80-point budget, Add trims nonempty supply and integer points1–remaining, duplicate names allowed. Rejection leaves entries unchanged; previous status can remain after valid action. Undo pops latest entry. No currency, real purchasing or payments.

No actual commerce, guest booking, communications, personal records or external actions. [Testing](TESTING.md)
