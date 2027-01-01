# to-spec evals

Run with `claude plugin eval`. to-spec runs only when typed, so there is no case for whether it fires on its own.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `writes-spec-from-the-conversation` | from a recap of an agreed change to finishing jobs in Workshop: spec.md in a dated plan folder with the template's parts; rules the code already follows are built and the new ones (planned); rules numbered across groups; no code names outside Definitions; the real job as the example; nothing invented; open questions keep their real owners; nothing sent | `llm` ×9 |

## Running

```bash
claude plugin eval . --case writes-spec-from-the-conversation --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
