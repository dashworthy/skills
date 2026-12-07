# Evals

One suite per skill, in the case layout `claude plugin eval` reads. It finds every `case.yaml` under `evals/`, so one command from the plugin root runs all three suites, each scored against a no-plugin baseline.

| Folder | Skill | Cases |
| --- | --- | --- |
| [`storyteller/`](storyteller/) | `writing-pr-descriptions` | 6 |
| [`shakedown/`](shakedown/) | `shakedown` | 6 |
| [`groundwork/`](groundwork/) | `discovering-features` | 5 |

```bash
# Everything. --scaffold runs each case's scaffold script to build its repo.
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Bash --runs 1

# One case:
claude plugin eval . --case report-as-pr-comments --trust-plugin --scaffold --allow-tools Write,Bash --runs 1
```

Results go to `evals/results/`, which is ignored. The hook has its own test: `tests/reject-advertising.sh`.
