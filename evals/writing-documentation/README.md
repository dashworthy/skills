# writing-documentation evals

Run with `claude plugin eval`. The case asks for a cleanup without naming the skill, so it also checks that the skill fires on its own.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `cleans-up-a-sloppy-docs-page` | "clean up this docs page" fires the skill; the page opens with the problem and has no Overview, Notes or Summary heading and no recap; no sales words or filler; no internals and no table of every option; output copied from a real run; the token is gone; troubleshooting quotes a real message; README.md is left alone; the reply names the commands the examples came from | `tool_used: Skill`, `regex` ×4, `llm` ×4 |

## Running

```bash
claude plugin eval . --case cleans-up-a-sloppy-docs-page --trust-plugin --scaffold --allow-tools Write Edit Bash --runs 1
```
