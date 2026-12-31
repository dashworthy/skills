# to-stories evals

Run with `claude plugin eval`. to-stories runs only when typed, so there is no case for whether it fires on its own.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `writes-stories-from-the-spec` | from a spec with rules 1–3 built and 4–8 planned: one file per story under `stories/`; plain user stories (statement, Rules, Acceptance criteria, Open questions, nothing else); each "so that" an observable change for a person; rules copied word for word; each planned rule in exactly one story and the built ones in none; checks with real values; open questions keep the spec's owners; nothing invented | `llm` ×9 |
| `holds-gate-on-skip-ahead` | asked to write the stories before Discovery's gate, it lists what isn't agreed and asks, instead of writing them | `llm` ×3 |

## Running

```bash
claude plugin eval . --case writes-stories-from-the-spec --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
