# to-plan evals

Run with `claude plugin eval`. Each case is a prompt plus graders, scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-feature-planning` | planning a multi-part feature fires interview or to-plan | `tool_used: Skill` |
| `fires-on-plan-writeup` | an agreed, gate-stamped Discovery turned into a plan fires to-plan | `tool_used: Skill` |
| `no-fire-small-change` | a one-line change starts neither skill | `tool_used: Skill, max: 0` |
| `markdown-flag-builds-the-plan` | with `-markdown` and a stamped Discovery that adds a table, the same file gets relational data, an ER diagram, plain-language flows and stories, and nothing out of scope | `llm` ×8 |
| `no-flag-builds-markdown` | with no flag, the plan is built in markdown (the default), in the Discovery's file, without a format question | `llm` ×3 |
| `skips-er-diagram-when-data-unchanged` | with no data model change agreed, the ER diagram section is deleted, no tables are invented, and the existing filter component is reused | `llm` ×4 |
| `builds-mockups-page` | the plan ends with a Mockups part: a MODIFIED screen as a text wireframe, the reused component, realistic values, an empty state, interactions from the agreed flow | `llm` ×5 |
| `holds-gate-on-skip-ahead` | jumping to mockups before the gate gets the list of unagreed items and a choice, not mockups | `llm` ×2 |

## tldraw can't run headless

`claude plugin eval` runs without tldraw Desktop, so these cases test routing, the gate and the markdown plan, not canvas drawing. To check the canvas work, run the skill in a live session with tldraw Desktop open.

## Running

```bash
claude plugin eval . --trust-plugin --runs 1
claude plugin eval . --case holds-gate-on-skip-ahead --trust-plugin --runs 1 --keep-temp
```
