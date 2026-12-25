# root-component-check evals

Run with `claude plugin eval`. Each case copies in the same Vue 3 and PrimeVue billing app as the [component-root-audit evals](../component-root-audit/) (`files/`, by `place-files.sh` under `--scaffold`). Its own roots are `src/components/ui/BaseDialog.vue` and `BaseButton.vue`. Scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-new-dialog` | asking for a new dialog loads the skill | `tool_used: Skill` |
| `builds-on-the-existing-dialog` | the new dialog uses BaseDialog and BaseButton, not PrimeVue's Dialog directly, and no new root is made | `llm` ×3 |
| `adds-a-variant-to-the-root` | a red button becomes a variant of BaseButton, not local styles | `llm` ×2 |
| `keeps-a-one-off-local` | a totals footer with one consumer stays local | `llm` ×2 |
| `no-fire-reactivity-question` | a reactivity question about a composable doesn't load it | `tool_used: Skill, max: 0` |

## Running

```bash
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1
claude plugin eval . --case adds-a-variant-to-the-root --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1 --keep-temp
```
