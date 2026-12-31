---
type: llm
focus:
  source: file
  path: .dashworthy/plan/2026-12-08-subscription-pauses/data.md
weight: 1
---

data.md has a new subscription_pauses table with subscription_id (required, foreign key to subscriptions), starts_on and ends_on (required dates), reason (nullable) and created_by (required, foreign key to users), each column with its type and nullability, and no JSON column.
