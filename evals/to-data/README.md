# to-data evals

Run with `claude plugin eval`. The cases work from a Discovery record without a story, so to-data writes `data.md` beside it, and the graders read that file.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-table-design` | asking what tables a new feature needs loads to-data | `tool_used: Skill` |
| `designs-the-pause-table` | a new `subscription_pauses` table with real columns and keys, an ER diagram, a record traced through, the migration order, nothing out of scope, and the end date's meaning left open | `llm` ×7 |
| `no-data-change-for-filter` | a filter that reads an existing column gets "no data change": no tables, no columns, no ER diagram, no stored filter | `llm` ×3 |

## Running

```bash
claude plugin eval . --case designs-the-pause-table --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
