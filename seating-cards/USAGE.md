# Use Seating Cards

Open [source demo](index.html) from fresh state using benign synthetic values.

1. click `#seats button:first-child` → `#summary` text `1/6 SEATED`.
2. click `#seats button:nth-child(2)` → `#status` text `Guest already seated`.
3. click `#seats button:first-child` → `#summary` text `0/6 SEATED`.
4. click `#seats button:nth-child(2)` → `#summary` text `1/6 SEATED`.
5. click `#reset` → `#summary` text `0/6 SEATED`.

Six mock places, click empty uses native selected host-provided sample key if not already present, duplicate rejected. Click occupied clears irrespective selection; reset all. Source HTML named options excluded strict code artifact, runtime generic. No real seating, people/attendance or reservation.

No actual commerce, guest booking, communications, personal records or external actions. [Testing](TESTING.md)
