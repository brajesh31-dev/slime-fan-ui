# Use Host Supplies

Open [source demo](index.html) from fresh state using benign synthetic values.

1. fill `#amount` with `8` → `#missing` text `8 missing`.
2. click `#update` → `#missing` text `4 missing`.
3. fill `#amount` with `` → `#missing` text `4 missing`.
4. click `#update` → `#missing` text `12 missing`.
5. fill `#amount` with `51` → `#missing` text `12 missing`.
6. click `#update` → `#missing` text `12 missing`.

Fixed requirements Cups8/Napkins12/Trays4 with initial availability4/8/4. Update sets selected count integer0–50; blank coerces0, invalid silently ignored. Missing per category max(0,required-available), surplus never offsets other shortage. No actual inventory or purchases.

No actual commerce, guest booking, communications, personal records or external actions. [Testing](TESTING.md)
