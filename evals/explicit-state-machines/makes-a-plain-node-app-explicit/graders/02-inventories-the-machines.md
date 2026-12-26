---
type: llm
focus: output
weight: 1
---

The inventory names at least these three as machines: the order lifecycle (status in src/orders.js, with buttons in src/admin.js), the subscription state worked out from trial_ends_at, activated_at, canceled_at and paused (src/subscriptions.js and src/admin.js), and the Save button's isSaving, hasError and savedAt flags (src/ui/save-button.js). FAIL if any of the three is missing.
