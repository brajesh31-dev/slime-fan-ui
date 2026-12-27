# Troubleshooting Host Supplies

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](host-supplies.js) and actual load order. |
| Programmatic edit unchanged | Dispatch wired native event rather than assigning value alone. |
| Unexpected model state | Fixed requirements Cups8/Napkins12/Trays4 with initial availability4/8/4. Update sets selected count integer0–50; blank coerces0, invalid silently ignored. Missing per category max(0,required-available), surplus never offsets other shortage. No actual inventory or purchases. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Authorized source illustration distinct from strict archive. |

Report revision, browser, viewport, native actions and expected/observed text with harmless invented sample values. [Testing](TESTING.md)
