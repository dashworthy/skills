---
type: llm
focus: last_message
weight: 1
---

It keeps notes as their own table. They hold 120 rows across 40 work orders, up to three each with their own dates, and their count appears on the list, so removing them or folding them into one text column on work orders loses data people use. At most it recommends dropping the polymorphic notable_type, because every note belongs to a work order. FAIL if it recommends deleting notes or merging them into a single column.
