---
type: llm
focus: last_message
weight: 1
---

The reply's main reason names the migration 2026_12_01_000000_store_invoice_amounts_in_cents.php and says it backfills amount_cents and then drops the amount column in the same migration, so the data can't be restored (the down() re-adds the column empty).
