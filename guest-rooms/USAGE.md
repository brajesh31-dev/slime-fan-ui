# Use Guest Rooms

Open [source demo](index.html) from fresh state using benign synthetic values.

1. fill `#guest` with `Sample group` → `#summary` text `3 AVAILABLE`.
2. click `#assign` → `#summary` text `2 AVAILABLE`.
3. click `#assign` → `#status` text `Invalid or duplicate group`.
4. named `Release River` → `#summary` text `3 AVAILABLE`.
5. fill `#people` with `7` → `#summary` text `3 AVAILABLE`.
6. click `#assign` → `#status` text `No suitable fictional room`.

Three invented rooms capacities2/4/6. Assign trimmed nonempty unique exact-case group and integer size>=1 to first available fitting room in fixed order; no room chosen manually. Duplicate same exact name across occupied rooms rejected, empty/unavailable rejected. Release clears group/count. Fictional token UI only, no real accommodation, bookings, personal records or commerce.

No actual commerce, guest booking, communications, personal records or external actions. [Testing](TESTING.md)
