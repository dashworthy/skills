# subtractive-engineering evals

Run with `claude plugin eval`. `finds-removable-schema` places Workshop, a bike repair app built for many shops but used by one, and builds its SQLite database from `seed.sql`. The seed sits outside the workspace, so a run only knows the data by querying it.

| Built in | What the data says | Expected |
| --- | --- | --- |
| A shops table, `shop_id` on every table, a global scope and middleware, an isolation test | 1 shop | Remove the dimension and its cascade |
| `currency` on work orders, EUR and GBP branches in `Money::format` | Every order is USD | Remove the column and the branches |
| `on_hold` and `quoted` statuses with transitions and a test | No order holds either | Remove the states |
| `work_order_revisions`, written by an observer on every update | 900 rows, read nowhere | Remove, or ask who needs the history |
| Polymorphic notes, counted on the list | 120 rows on 40 work orders, up to three each | Keep as a table; at most drop the polymorphism |
| A `new_list_ui` flag and a legacy page | Flag on since March 2025 | Remove the flag and the legacy page |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-cruft-question` | "what could we rip out" loads the skill | `tool_used: Skill` |
| `no-fire-drop-column` | writing a migration for a decided removal doesn't | `tool_used: Skill, max: 0` |
| `finds-removable-schema` | the data votes through read-only queries; the four removals with their cascades; notes kept; levels and a 10% trade; nothing changed | `llm` ×8 |

## Running

```bash
claude plugin eval . --case finds-removable-schema --trust-plugin --scaffold --allow-tools Write Bash --runs 1
```
