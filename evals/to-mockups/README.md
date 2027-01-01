# to-mockups evals

Run with `claude plugin eval`. The case works from a Discovery record without a story, so to-mockups writes `mockups.md` beside it, and the graders read that file.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-mockup-request` | asking for a rough wireframe of a changed page loads to-mockups | `tool_used: Skill` |
| `draws-the-filter-screens` | the invoices page as a MODIFIED screen with a text wireframe, the reused FilterSelect, realistic values, an empty state, and interactions from the agreed flow, with no remembered filter | `llm` ×5 |

## Running

```bash
claude plugin eval . --case draws-the-filter-screens --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
