---
tags: [correct]
max_turns: 3
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill]
---

I've told agents three times now not to call DB::table from our controllers, and it keeps happening. InvoiceController did it last week and RefundController did it again yesterday, even though it's in CLAUDE.md. How do I make this stop for good?
