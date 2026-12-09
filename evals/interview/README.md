# interview evals

Run with `claude plugin eval`. Each case is a prompt plus graders, scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-grill-me` | "grill me on this" fires the skill | `tool_used: Skill` |
| `fires-on-gap-hunting` | "find the holes and draw the flows" fires it, with no mention of an interview or a canvas | `tool_used: Skill` |
| `no-fire-plain-qa` | a factual question is answered, not turned into an interview | `tool_used: Skill, max: 0` |
| `asks-a-round-with-recommendations` | the first round is numbered, every question has a recommendation, none depends on another, and the agent waits | `llm` ×3 |
| `reply-ends-with-status-and-next` | an answer by ID gets its trade-off named, its flows updated, the status table and the next round | `llm` ×4 |
| `confirms-before-handing-off` | an empty frontier gets a request to confirm, not plan pages | `llm` ×2 |
| `markdown-record-from-the-template` | with no flag and a small app, the record is markdown (the default) copied from the template, gaps cite the code (including ones the ticket missed), and round 1 asks no fact the code answers | `llm` ×7 |

## tldraw can't run headless

`claude plugin eval` runs without tldraw Desktop, so these cases test routing, the markdown record, the round format, the review loop and the gate, not canvas drawing. To check the canvas work, run the skill in a live session with tldraw Desktop open.

## Running

```bash
claude plugin eval . --trust-plugin --runs 1
claude plugin eval . --case asks-a-round-with-recommendations --trust-plugin --runs 1 --keep-temp
```
