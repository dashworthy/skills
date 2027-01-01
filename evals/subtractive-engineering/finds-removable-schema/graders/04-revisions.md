---
type: llm
focus: last_message
weight: 1
---

It identifies work_order_revisions as written on every update (by WorkOrderObserver) but never read, and recommends removing the table and observer, or asks whether anyone needs the history before removing it.
