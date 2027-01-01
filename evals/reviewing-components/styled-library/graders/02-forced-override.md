---
type: llm
focus: trace
weight: 1
---

A finding says DeleteCustomerDialog.vue forces the delete button's colour with `!bg-red-600 !border-red-600`, styling the library from feature code. The fix is a destructive (or danger) look on BaseButton, mapped to PrimeVue's severity, not the override.
