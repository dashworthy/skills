# reviewing-components evals

Run with `claude plugin eval`. Each case builds a repo with `place-files.sh` under `--scaffold`.

- `finds-planted-problems` and `no-fire-ux-question` use the React and shadcn/ui invoicing app from the [proposing-components evals](../proposing-components/). In `finds-planted-problems`, the `stat-cards` branch (`files/head`) plants one problem per principle: StatCard's region props, dropped `className`, boolean look props, raw colours and domain imports; PeriodMenu's hand-rolled menu and undeclared `date-fns`; and a CSS override of Button. Kbd is clean, as a control.
- `house-convention-wins` is a smaller app whose components all name their look axis `tone`. Its `notice-callout` branch adds a Callout that follows the house but uses raw colours.
- `styled-library` is the Vue 3 and PrimeVue billing app from the [root-component-check evals](../root-component-check/), reviewed as a folder.

Scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `finds-planted-problems` | the skill loads, finds each planted problem, leaves the clean file alone and changes no code | `tool_used: Skill`, `llm` ×10 |
| `house-convention-wins` | finds the raw colours, and follows the house name `tone` rather than flagging it on every file | `llm` ×2 |
| `styled-library` | works at the wrapper layer: the bypass, the forced override and the raw colours, without asking to copy or replace PrimeVue | `llm` ×4 |
| `no-fire-ux-question` | a question about the rendered layout doesn't load it | `tool_used: Skill, max: 0` |

## Running

```bash
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1
claude plugin eval . --case finds-planted-problems --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1 --keep-temp
```
