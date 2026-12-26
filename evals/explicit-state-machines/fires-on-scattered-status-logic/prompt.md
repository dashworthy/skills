---
tags: [explicit-state-machines]
max_turns: 3
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill]
---

The rules for what an order or a subscription can do next are spread over orders.js, subscriptions.js and admin.js, and last week someone cancelled an order that had already shipped. Untangle the status logic so this can't happen again.
