# Evals

One suite per skill, in the case layout `claude plugin eval` reads. It finds every `case.yaml` under `evals/`, so one command from the plugin root runs every suite, each scored against a no-plugin baseline.

| Folder | Skill | Cases |
| --- | --- | --- |
| [`writing-pr-descriptions/`](writing-pr-descriptions/) | `writing-pr-descriptions` | 6 |
| [`shakedown/`](shakedown/) | `shakedown` | 7 |
| [`interview/`](interview/) | `interview` | 7 |
| [`to-plan/`](to-plan/) | `to-plan` | 9 |
| [`diagramming-in-terminal/`](diagramming-in-terminal/) | `diagramming-in-terminal` | 5 |
| [`component-root-audit/`](component-root-audit/) | `component-root-audit` | 3 |
| [`explicit-state-machines/`](explicit-state-machines/) | `explicit-state-machines` | 3 |
| [`root-component-check/`](root-component-check/) | `root-component-check` | 5 |
| [`scoring-pr-risk/`](scoring-pr-risk/) | `scoring-pr-risk` | 7 |
| [`audit/`](audit/) | `audit` | 2 |

```bash
# Everything. --scaffold runs each case's scaffold script to build its repo.
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Bash --runs 1

# One case:
claude plugin eval . --case report-as-pr-comments --trust-plugin --scaffold --allow-tools Write,Bash --runs 1
```

Results go to `evals/results/`, which is ignored. The document skill's evals are in skill-creator's format, in [`skills/document/evals/`](../skills/document/evals/), and its unit tests run with `npm test` and `npm run test:ste` in `skills/document`. The hook has its own test: `tests/reject-advertising.sh`.
