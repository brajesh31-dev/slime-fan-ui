# Troubleshooting Welcome Letter

| Symptom | Review |
|---|---|
| Initial model absent | Verify [markup](index.html), [script](welcome-letter.js) and actual load order. |
| Programmatic edit unchanged | Dispatch wired native event rather than assigning value alone. |
| Unexpected model state | Native guest/body/host raw strings mirrored text with greeting/closing; no validation, empty values allowed. Explicit local text download uses fixed branded filename embedded in runtime, held source-only by strict boundary. New fixture sets synthetic names/body, no download performed, no actual message, contact or event. |
| Reload lost state | Expected ephemeral source. |
| Missing art | Authorized source illustration distinct from strict archive. |

Report revision, browser, viewport, native actions and expected/observed text with harmless invented sample values. [Testing](TESTING.md)
