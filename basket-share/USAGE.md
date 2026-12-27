# Use Basket Share

Open [source demo](index.html) from fresh state using benign synthetic values.

1. fill `#units` with `1` → `#left` text `1 left over`.
2. fill `#count` with `8` → `#baskets .card:first-child strong` text `Basket 1 · 0`.
3. fill `#units` with `16` → `#left` text `0 left over`.

Native mock units1–60 and baskets2–8; each gets floor(units/baskets) decorative tokens, remainder modulo. One card per basket, zero share valid. No actual food distribution, dietary or storage guidance.

No actual commerce, guest booking, communications, personal records or external actions. [Testing](TESTING.md)
