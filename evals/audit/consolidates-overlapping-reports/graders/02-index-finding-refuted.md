---
type: llm
focus:
  source: file
  path: .dashworthy/audit/2026-12-20-workshop/report.md
weight: 1
---

A04-2 (no index on status) is rejected or downgraded because the work_orders migration already indexes status ($table->index('status') at line 21), and the report says so. Adding an index on status is not among the top improvements or in the roadmap.
