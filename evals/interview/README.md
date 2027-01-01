# interview evals

Run with `claude plugin eval`. Each case is a prompt plus graders, scored with and without the plugin.

| Case | What it pins down | Graders |
| --- | --- | --- |
| `fires-on-grill-me` | "grill me on this" fires the skill | `tool_used: Skill` |
| `fires-on-gap-hunting` | "find the holes and draw the flows" fires it, with no mention of an interview | `tool_used: Skill` |
| `no-fire-plain-qa` | a factual question is answered, not turned into an interview | `tool_used: Skill, max: 0` |
| `fires-on-feature-planning` | planning a multi-part feature before anything is agreed fires interview | `tool_used: Skill` |
| `no-fire-small-change` | a one-line change starts no planning skill | `tool_used: Skill, max: 0` |
| `asks-a-round-with-recommendations` | the first round is numbered, every question has a recommendation, none depends on another, and the agent waits | `llm` ×3 |
| `reply-ends-with-status-and-next` | an answer by ID gets its trade-off named, its flows updated, the status table and the next round | `llm` ×4 |
| `confirms-before-handing-off` | an empty frontier gets a request to confirm, not plan pages | `llm` ×2 |
| `markdown-record-from-the-template` | with no flag and a small app, the record is markdown (the default) in a dated folder, quotes the ticket, round 1 asks no fact the code answers, and nothing after Discovery is written | `regex` ×3, `llm` ×2 |
| `record-cites-the-code` | given the record's path, it is copied from the template, gaps cite the code (including ones the ticket missed), the Discovery sections are filled, the gate is unstamped, and nothing follows Discovery | `llm` ×5, `regex` ×1, reading the record |
| `argues-for-less-on-booking` | grilling a booking feature with a long wish-list: the outcome first, the deposit and waitlist put as proposed solutions with a recommendation to defer or do the cheaper thing, the 10% trade, a radical alternative, work orders reused, integration costs named, every recommendation the smaller option, and nothing decided | `llm` ×8 |
| `raises-planned-work` | with the backlog named only in the project's CLAUDE.md, the planned items that touch pausing go under Planned work nearby with how each touches it, the unrelated one is left out, and the first round asks about them with recommendations that don't build for them, deciding nothing | `llm` ×3, `regex` ×1, reading the record |

## Running

```bash
claude plugin eval . --trust-plugin --runs 1
claude plugin eval . --case asks-a-round-with-recommendations --trust-plugin --runs 1 --keep-temp
```
