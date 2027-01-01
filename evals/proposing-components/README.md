# proposing-components evals

Run with `claude plugin eval`. Each case copies in a small React, Tailwind v4 and shadcn/ui invoicing app (`files/`, by `place-files.sh` under `--scaffold`). Its roots are `src/components/ui/button.tsx`, `card.tsx` and `badge.tsx`, and its tokens are in `src/index.css`. `src/components/InvoiceCard.tsx` takes region props, the pattern a proposal shouldn't copy, and `src/pages/Dashboard.tsx` draws three stat tiles by hand in raw colours. Scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-new-component` | asking how to build a shared stat card loads the skill | `tool_used: Skill` |
| `parts-not-props` | the proposal is saved, uses named parts, a role-named variant table and tokens only, rewrites the real tiles, and builds nothing before approval | `llm` ×6 |
| `adopts-what-the-kit-ships` | an empty state adopts shadcn/ui's Empty rather than designing one | `llm` ×2 |
| `no-fire-unit-test` | asking for a unit test doesn't load it | `tool_used: Skill, max: 0` |

## Running

```bash
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1
claude plugin eval . --case parts-not-props --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1 --keep-temp
```
