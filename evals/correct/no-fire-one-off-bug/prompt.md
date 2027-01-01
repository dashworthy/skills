---
tags: [correct]
max_turns: 3
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill]
---

The refund window check is off by one: an order placed exactly 30 days ago gets refused, but the policy says 30 days is still allowed. Show me the fix for the comparison in requestRefund, which is `if (ageDays >= REFUND_WINDOW_DAYS)` today.
