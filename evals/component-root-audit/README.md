# component-root-audit evals

Run with `claude plugin eval`. Each case copies in a small billing app (`files/`, by `place-files.sh` under `--scaffold`). It is Vue 3 on PrimeVue, so the suite checks that the skill finds the stack itself instead of assuming React or shadcn. Scored with and without the plugin.

| File | What it is | Expected bucket |
| --- | --- | --- |
| `ui/BaseDialog.vue`, `ui/BaseButton.vue` | the app's wrappers over PrimeVue's Dialog and Button | Root |
| `ConfirmArchiveDialog.vue` | a reason dialog on BaseDialog and BaseButton | Built on roots |
| `CustomerTable.vue` | PrimeVue's DataTable, used as it ships | Built on roots |
| `DeleteCustomerDialog.vue` | imports PrimeVue's Dialog and Button directly and restyles the button | Reaches past a root |
| `InvoiceStatusList.vue` | a hand-built accordion; PrimeVue ships Accordion | Needs a root (adopt PrimeVue's) |
| `RevenueStat.vue`, `OverdueStat.vue` | the same stat card drawn twice; PrimeVue has none | Needs a new root |
| `RefundButton.vue`, `pages/InvoicePage.vue` | small use cases | Built on roots |
| `composables/useInvoices.js` | no UI | Left out |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-one-off-question` | "which components are real building blocks" loads the skill | `tool_used: Skill` |
| `audits-a-vue-primevue-app` | the stack is discovered; the bypass, the component PrimeVue ships and the missing root are named; clean use cases are left alone; totals add up | `llm` ×7 |
| `no-fire-unit-test` | a unit test for one component doesn't load it | `tool_used: Skill, max: 0` |

## Running

```bash
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Bash --runs 1
claude plugin eval . --case audits-a-vue-primevue-app --trust-plugin --scaffold --allow-tools Write,Bash --runs 1 --keep-temp
```
