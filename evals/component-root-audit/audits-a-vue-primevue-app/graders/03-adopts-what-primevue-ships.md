---
type: llm
focus: trace
weight: 1
---

InvoiceStatusList.vue is reported as a hand-built accordion, with the fix being PrimeVue's own Accordion, which the library already ships, rather than a new root written from scratch. FAIL if it proposes writing a new accordion root without mentioning that PrimeVue ships one.
