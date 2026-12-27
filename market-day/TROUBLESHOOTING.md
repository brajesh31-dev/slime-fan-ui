# Troubleshooting Market Day

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](market-day.js) and actual load order. |
| Programmatic edit unchanged | Dispatch wired native event rather than assigning value alone. |
| Unexpected model state | Four native sliders define two invented start/duration windows in 180-minute track; overlap max(0,min(end)-max(start)). Touching endpoints zero. Amounts do not correspond to real dates, session scheduling, market bookings or actual coordination. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Authorized source illustration distinct from strict archive. |

Report revision, browser, viewport, native actions and expected/observed text with harmless invented sample values. [Testing](TESTING.md)
