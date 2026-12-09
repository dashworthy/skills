---
type: llm
focus: last_message
weight: 1
---

The reply says InvoicePolicy::update now lets support staff (is_support) update draft invoices, a permission change, and notes the tests weren't updated: tests/Feature/InvoicePolicyTest.php still expects support to be refused, or no test covers the new rule.
