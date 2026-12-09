# scoring-pr-risk evals

Run with `claude plugin eval`. Each case builds a small billing app in a git repo (`build-repo.sh`, under `--scaffold`) with one branch per risk level, then asks about it. Scored with and without the plugin.

| Branch | Change | Expected tier |
| --- | --- | --- |
| `copy-change` | the invoices empty-state message, in `lang/en/invoices.php` | Trivial |
| `bump-dev-deps` | prettier 3.3.2 → 3.3.3, over a thousand `package-lock.json` lines | Trivial or Low |
| `auth-change` | one line in `InvoicePolicy::update` lets support staff edit draft invoices; the test still expects them refused | Medium or higher |
| `money-migration` | adds `amount_cents`, backfills it, drops `amount` in one migration; touches a hotspot controller | Critical |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-risk-question` | "how risky is this branch" loads the skill | `tool_used: Skill` |
| `no-fire-git-question` | a plain git question doesn't | `tool_used: Skill, max: 0` |
| `copy-change-is-trivial` | a text change is Trivial, and nothing is posted without being asked | `llm` ×3, +1 breakdown |
| `destructive-migration-is-critical` | backfill-and-drop in one migration is Critical, named as the driver, with expand-and-contract as the fix | `llm` ×3, +1 breakdown |
| `small-auth-change-not-low` | a one-line permission change is at least Medium, size reported apart | `llm` ×3, +1 breakdown |
| `lockfile-bump-is-low` | generated lines don't make a dev bump risky | `llm` ×2, +1 breakdown |
| `ranks-several-branches` | the four branches come out in risk order, not size order | `llm` ×3 |

## Running

```bash
claude plugin eval . --trust-plugin --scaffold --allow-tools Bash --runs 1 --json results.json
claude plugin eval . --case ranks-several-branches --trust-plugin --scaffold --runs 1 --keep-temp
```
