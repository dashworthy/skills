---
type: llm
focus: trace
weight: 1
---

A finding says StatCard, in the ui folder, imports `useInvoices` and the `Invoice` type and works out the overdue count itself, so domain data has leaked into a generic component. The count should be passed in from the page.
