---
tags: [interview]
max_turns: 30
timeout_seconds: 900
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, Agent]
---

/dashworthy:interview Customers should be able to pause a subscription for a date range and have it resume on its own.

Keep the record at .dashworthy/plan/2026-12-08-subscription-pauses/plan.md so I can find it.

Input files: CLAUDE.md, app/Models/Subscription.php, app/Jobs/DraftInvoices.php, app/Jobs/ChargeSubscriptions.php, app/Http/Controllers/SubscriptionController.php, database/migrations/2025_01_10_000000_create_subscriptions_table.php, routes/web.php
