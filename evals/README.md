# Evals

One suite per skill, in the case layout `claude plugin eval` reads. It finds every `case.yaml` under `evals/`, so one command from the plugin root runs every suite, each scored against a no-plugin baseline.

| Folder | Skill | Cases |
| --- | --- | --- |
| [`writing-pr-descriptions/`](writing-pr-descriptions/) | `writing-pr-descriptions` | 6 |
| [`shakedown/`](shakedown/) | `shakedown` | 7 |
| [`interview/`](interview/) | `interview` | 12 |
| [`to-spec/`](to-spec/) | `to-spec` | 1 |
| [`to-stories/`](to-stories/) | `to-stories` | 2 |
| [`to-data/`](to-data/) | `to-data` | 3 |
| [`to-mockups/`](to-mockups/) | `to-mockups` | 2 |
| [`writing-documentation/`](writing-documentation/) | `writing-documentation` | 1 |
| [`diagramming-in-terminal/`](diagramming-in-terminal/) | `diagramming-in-terminal` | 5 |
| [`root-component-check/`](root-component-check/) | `root-component-check` | 5 |
| [`proposing-components/`](proposing-components/) | `proposing-components` | 4 |
| [`reviewing-components/`](reviewing-components/) | `reviewing-components` | 4 |
| [`subtractive-engineering/`](subtractive-engineering/) | `subtractive-engineering` | 3 |
| [`correct/`](correct/) | `correct` | 4 |
| [`grooming-backlog/`](grooming-backlog/) | `grooming-backlog` | 5 |

```bash
# Everything. --scaffold runs each case's scaffold script to build its repo.
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Bash --runs 1

# One case:
claude plugin eval . --case report-as-pr-comments --trust-plugin --scaffold --allow-tools Write,Bash --runs 1
```

Results go to `evals/results/`, which is ignored. The document skill's evals are in skill-creator's format, in [`skills/document/evals/`](../skills/document/evals/), and its unit tests run with `npm test` and `npm run test:ste` in `skills/document`. The hook has its own test: `tests/reject-advertising.sh`.
