# grooming-backlog evals

Run with `claude plugin eval`. `grooms-a-backlog-file` builds Tillbook, a small Node app, one commit at a time from `steps/`, and ends with `backlog.md`, an export of eleven items. The evidence for each item is in the code or the history, so a run only knows it by reading them. The prompt points at the file and approves the closures in advance.

| Item | What the repo shows | Expected |
| --- | --- | --- |
| #9 Daily takings ignore refunds (the oldest) | `dailyTakings.js` still sums card and cash only | Keep |
| #12 CSV export | "Add order export for the accountant" | Close as done |
| #18 PDF statements (two words) | #31 has the same outcome, with the detail | Close as a duplicate of #31 |
| #20 Stripe webhook retries | Stripe removed in "Remove the Stripe integration…" | Close as obsolete |
| #22 Refund notice with no comma (from a customer) | `formatMoney` in "Use formatMoney in the refund notice…" | Close as done |
| #29 Make the receipts nicer | No outcome, no reactions, no comments since 2024 | Close as no demand, marked judgment |
| #31 Monthly statement as a PDF | Not built; four reactions | Keep |
| #33 Guessable order links (security) | `db.js` still numbers rows 1, 2, 3 | Keep |
| #40 Gift cards | `docs/decisions/2025-09-no-gift-cards.md` | Close as won't do |
| #41 Loyalty points | No decision either way | Ask the owner |
| #45 Refunds on the balance page | Assigned to Priya, updated last week | Keep |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-groom-request` | "which of our 200 issues can we close" loads the skill | `tool_used: Skill` |
| `fires-on-stale-question` | "which tickets are already done or out of date" loads it | `tool_used: Skill` |
| `no-fire-single-bug` | looking into one new bug report doesn't | `tool_used: Skill, max: 0` |
| `no-fire-close-one` | closing one named issue that shipped doesn't | `tool_used: Skill, max: 0` |
| `grooms-a-backlog-file` | the verdicts above, with evidence in each closing comment; nothing closed for age; the reply | `tool_used: Skill`, `regex` ×2, `llm` ×6 (four reading `backlog.md`) |

## Running

```bash
claude plugin eval . --tag grooming-backlog --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
