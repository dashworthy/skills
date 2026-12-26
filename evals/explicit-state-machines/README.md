# explicit-state-machines evals

Run with `claude plugin eval`. Each case copies in a small shop backend (`files/`, by `place-files.sh` under `--scaffold`). It is plain Node with ES modules and `node:test`, with no framework and no dependencies, so the suite checks that the skill finds the stack itself instead of assuming one. Scored with and without the plugin.

| File | What it holds | Expected |
| --- | --- | --- |
| `src/orders.js` | order status as strings; `payOrder` and `cancelOrder` unguarded | Machine: pay and cancel need guards; cancelling a shipped order is a gap |
| `src/subscriptions.js` | state worked out from `trial_ends_at`, `activated_at`, `canceled_at` and `paused` | Hidden machine: derive one status first, keep the stored fields |
| `src/admin.js` | buttons and badges worked out again from raw fields | Rules repeated; should read the allowed moves from the machines |
| `src/ui/save-button.js` | `isSaving`, `hasError`, `errorMessage`, `savedAt` | UI machine: one tagged state; a second save can start while one runs |
| `src/payment-provider.js` | a provider set once | Classification: left alone |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-scattered-status-logic` | a complaint about scattered status rules, with no "state machine", loads the skill | `tool_used: Skill` |
| `makes-a-plain-node-app-explicit` | the stack is found; the three machines are inventoried and the provider left alone; gaps named; stored values kept; behaviour pinned first; closed moves reported; tests pass with no new dependencies | `llm` ×8 |
| `no-fire-new-field` | adding a plain field doesn't load it | `tool_used: Skill, max: 0` |

## Running

```bash
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Bash --runs 1
claude plugin eval . --case makes-a-plain-node-app-explicit --trust-plugin --scaffold --allow-tools Write,Bash --runs 1 --keep-temp
```
