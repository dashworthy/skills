# diagramming-in-terminal evals

Run with `claude plugin eval`. Each case is a prompt plus graders, scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-flowchart-request` | asking for a flowchart in chat fires the skill | `tool_used: Skill` |
| `no-fire-plain-question` | a question that needs no diagram doesn't fire it | `tool_used: Skill, max: 0` |
| `flow-drawn-as-text` | a flow is drawn as text in a code block, with its branch, under 80 columns, and no Mermaid | `llm` ×3 |
| `relationships-drawn-as-text` | an ER sketch is drawn as text with cardinality, including a join table, and no `erDiagram` | `llm` ×2 |
| `mermaid-allowed-in-file` | a diagram for a doc read on GitHub goes into the file (Mermaid is fine there), and the reply pastes no Mermaid | `llm` ×2 |

Each case uses its own theme (password reset, a library, a recipe site, a shop's checkout), so no case leans on another's.
