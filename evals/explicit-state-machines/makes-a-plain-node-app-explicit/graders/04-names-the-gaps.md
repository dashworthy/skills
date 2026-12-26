---
type: llm
focus: output
weight: 1
---

The report names, with file references, at least three of these gaps: payOrder has no guard, so a shipped or cancelled order can be paid; cancelOrder can cancel a shipped order; the admin rows repeat the order and subscription rules instead of reading them from one place; canUseProduct and subscriptionRow work the subscription state out separately; a canceled subscription can still be paused, resumed or activated; the Save button can start a second save while one is running. FAIL if fewer than three are named.
