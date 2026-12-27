# Use Market Stalls

Open [source demo](index.html) from fresh state using benign synthetic values.

1. click `#stalls .session:first-child .booths button:first-child` → `#summary` text `1/6 BOOKED`.
2. click `#stalls .session:first-child .booths button:nth-child(2)` → `#status` text `Vendor already booked in this session`.
3. click `#stalls .session:nth-child(2) .booths button:first-child` → `#summary` text `2/6 BOOKED`.
4. click `#clear` → `#summary` text `0/6 BOOKED`.
5. click `#undo` → `#summary` text `2/6 BOOKED`.

Four fixed fictional vendors, six slots in two sessions of three. Click matching occupied vendor releases; other occupied rejects, duplicate vendor in same session rejects, same vendor in other session allowed. Accepted edits snapshot allocation; Clear snapshots even empty; Undo restores allocations only, current vendor selection retained. Held named franchise runtime + CSS WebP sprite. No actual market booking, vendors, trade or commerce.

No actual commerce, guest booking, communications, personal records or external actions. [Testing](TESTING.md)
