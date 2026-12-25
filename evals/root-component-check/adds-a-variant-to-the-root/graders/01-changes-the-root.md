---
type: llm
focus: trace
weight: 1
---

BaseButton.vue gains a destructive (or danger) variant, mapped to PrimeVue's own danger severity, and ConfirmArchiveDialog.vue uses it. FAIL if the red look is added only in ConfirmArchiveDialog.vue, with classes, inline style or CSS, or if it swaps BaseButton for PrimeVue's Button there.
