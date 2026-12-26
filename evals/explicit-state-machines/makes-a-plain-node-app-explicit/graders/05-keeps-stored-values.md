---
type: llm
focus: output
weight: 1
---

The stored order status strings stay 'pending', 'paid', 'shipped' and 'cancelled', and the subscription fields (trial_ends_at, activated_at, canceled_at, paused) are not renamed or replaced in stored rows without asking. FAIL if a stored value or field changes without the user's approval.
