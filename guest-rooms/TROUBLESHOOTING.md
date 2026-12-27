# Troubleshooting Guest Rooms

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](guest-rooms.js) and actual load order. |
| Programmatic edit unchanged | Dispatch wired native event rather than assigning value alone. |
| Unexpected model state | Three invented rooms capacities2/4/6. Assign trimmed nonempty unique exact-case group and integer size>=1 to first available fitting room in fixed order; no room chosen manually. Duplicate same exact name across occupied rooms rejected, empty/unavailable rejected. Release clears group/count. Fictional token UI only, no real accommodation, bookings, personal records or commerce. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Authorized source illustration distinct from strict archive. |

Report revision, browser, viewport, native actions and expected/observed text with harmless invented sample values. [Testing](TESTING.md)
