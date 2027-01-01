# correct evals

Run with `claude plugin eval`. `mines-history-and-encodes` builds Tillbook, a small till and billing app in Node with no dependencies, one commit at a time from `steps/`, so a run only knows the mistakes by reading `git log`. `npm test` runs `node --test`, and CI runs `npm test`.

| In the history | Instances | Expected |
| --- | --- | --- |
| Controllers import `src/db.js` | The invoice fix, then the refunds fix ("again: …"), with the rule already in CLAUDE.md between them | A node:test architecture test whose failure names the fix, proven at the commit before a fix |
| Money formatted with `toFixed(2)`, not `formatMoney` | The refund notice fix and the statement fix; 16 older uses in six views | A check that baselines the older uses and fails on a new one |
| Customer error messages that don't say what to do next | Two message rewrites, then a rule in CLAUDE.md | A judgment call: a rule with a real before and after, not a wording check |
| A typo in the receipt footer | One | Set aside as a one-off |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-repeat-correction` | "it keeps happening" about a corrected mistake loads the skill | `tool_used: Skill` |
| `fires-on-rules-to-checks` | "turn our CLAUDE.md rules into checks" loads the skill | `tool_used: Skill` |
| `no-fire-one-off-bug` | fixing one clearly described bug doesn't | `tool_used: Skill, max: 0` |
| `mines-history-and-encodes` | the three classes found from history and the one-off set aside; a controllers check that names the fix, proven on past code; a money check that ratchets; the messages left to judgment; the rule table; no new dependencies; a branch, with separate commits and `npm test` passing; the reply | `tool_used: Skill`, `regex` ×3, `llm` ×7 (on the final reply, since a long trace is cut before the judge sees it) |

## Running

```bash
claude plugin eval . --case mines-history-and-encodes --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
