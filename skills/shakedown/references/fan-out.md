# Fan-out

How Test (and Base, when it has its own URL) runs with more than one agent. `-agents <n>` caps how many run at once; `-agents 1` runs everything in this session as before. The session that started the shakedown is the **coordinator**: it plans the lanes, starts the agents, merges what they report, and is the only one that writes shakedown.json, talks to the user, or draws the board.

Contents: lanes · serial scenarios · before fanning out · the loop · the brief · lane files · merging · when an agent fails

## Lanes

A lane is the unit one agent tests, start to finish, in one tab. Scenarios inside a feature depend on each other (creates come before the updates and deletes that use what they made), so a feature is never split across lanes.

1. Start with one lane per feature.
2. Join two lanes when a scenario in one names, in its `setup`, a record another lane's scenario creates. Keep joining until no lane depends on another.
3. Order each lane's scenarios the way Phase 4 ordered them, and its features by their ids.
4. Give each lane an id, `L1`, `L2` …, in order of estimated time, longest first, so the long ones start early.

Write the plan into shakedown.json as `lanes` before starting any agent:

```json
"lanes": [
  { "id": "L1", "features": ["F1", "F2"], "scenarios": ["F1.S1", "F1.S2", "F2.S1", "F2.U1"], "why": "F2.S1 uses F1.S1's order", "status": "planned" },
  { "id": "L2", "features": ["F3"], "scenarios": ["F3.S1", "F3.U1"], "status": "planned" }
]
```

`why` is there only when features were joined. `status` is `planned`, `running`, `done` or `failed`.

## Serial scenarios

Some scenarios can't share the app with anyone, because another agent's work would change what they see. Mark each with `"serial": true` and the reason in `serial_why`, leave it out of every lane, and run it in this session after all lanes are done:

- Its `expected` depends on totals, counts, or the order or first page of a list other features write to: "the dashboard reads 12 orders", "the newest ticket is at the top".
- It changes something every user or page shares: app settings, feature flags, permissions or roles, a tenant's configuration, a shared template.
- It needs a state the whole app must be in: an empty list, maintenance mode, a queue drained.
- It signs out, switches user or changes the session, which every tab in the browser shares.

When in doubt, serial. A false pass from a race costs more than the minutes saved.

## Before fanning out

- **The Agent tool** must be available. Without it (Codex, a restricted session), run everything serially and say so.
- **One browser, many tabs.** Every agent drives the same Chrome through its own tab. Prove that works before trusting it: start two agents at once, each told to open a new tab on a different page of the app, screenshot it with `save_to_disk: true`, and report the page title it saw and the path. If either screenshot shows the other's page, or either agent can't open its tab, run serially and say why.
- **The same sign-in.** Agents share the browser's session, so they all test as the role the user signed in as. Scenarios needing another user were set up for that in Phase 4; if one needs signing in as someone else, it's serial.

## The loop

1. Set the lane's `status` to `running` and start an agent for it with the brief below (`run_in_background: true`), until `-agents` are running or no lanes are left.
2. When an agent finishes, [merge](#merging) its lane file, set the lane `done` (or `failed`), save shakedown.json, and start the next planned lane.
3. **(tldraw)** Redraw `scenarios walkthroughs` after each merge. **(pr-comments)** Give the lane's one-line tally in chat.
4. When no lane is running or planned, run the serial scenarios here, one by one, as Phase 5 describes.
5. Then ask the user everything agents reported as blocked, in one AskUserQuestion, and rerun those scenarios here.

Never start a second agent on a lane, and never let a lane run while a serial scenario is running.

## The brief

Agents know only what the brief says. Fill this in for each lane, with the lane's scenarios copied from shakedown.json in full:

````markdown
You are testing lane <lane id> of a shakedown of <target> in the running app, in Chrome. Report only: never edit app code.

App: <app.url>, signed in as <app.role>. Writes allowed: <yes | no>.
Database: pipe every query to `<app.db>`, always after `<the engine's read-only statement>`, for example:
`printf '%s\n' '<read-only statement>' "<query>" | <app.db>`. Never write to the database.
Run id: <run>. A record a scenario creates carries its marker `(shakedown <run> <scenario id>)` at the start of a text field; find records by the marker, matched whole with its parentheses.

Tools: load them in one ToolSearch: tabs_context_mcp, tabs_create_mcp, navigate, computer, read_page, find, form_input, file_upload, get_page_text, read_console_messages, read_network_requests, gif_creator. Open your own new tab and use only that tab: other agents are testing in other tabs of the same browser. Close it when you're done.

For each scenario below, in order, from a fresh page load:
1. For an update or delete, run its db query first and record `before`. It must return the record about to change; if it doesn't, fix the query first.
2. Do each step. After each, once the page settles, screenshot with `save_to_disk: true`, record `{ "step": n, "image": path }`, then read console messages and network requests with `clear: true`. If a step can't be done, screenshot where it stopped, add a `note`, and skip the rest of that scenario's steps.
3. Screenshot the result and record `image`. Run the db query and record `actual`.
4. Set `status`: `pass` only when the screen and the database both match `expected`. For `fail`, record `actual`, `severity` (blocker, major, minor, polish), `evidence` (the console or network line) and `why` (what it costs the user).
5. Write your lane file after every scenario.

Change and delete only records your lane's scenarios created<, or: the records the user named: …>. Don't touch anything another lane might be using.

Never ask the user anything: you can't reach them. If a native confirm() or alert() would block the page, or the same action fails three times, stop that scenario, set `status: "blocked"` with `why`, and go on to the next one. On every page, also watch for <the list in watch.md, copied in>; anything wrong that no scenario covers becomes a new scenario with id `<feature>.X<n>` (starting after the highest X id given below), `type: "found"`, `category`, `status: "fail"`.

Write results to `<run-dir>/lanes/<lane id>.json` as:
{ "lane": "<lane id>", "scenarios": [ { "id": "...", "status": "...", "shots": [...], "image": "...", "db": { "before": "...", "actual": "..." }, "actual": "...", "severity": "...", "evidence": "...", "why": "...", "steps": [...only if you added a "Note the option text" value...] } ], "found": [ ...new scenarios, full shape... ] }

When done, reply with one line per scenario: id, status, and for a fail or block, why.

Scenarios:
<the lane's scenarios as JSON>
````

## Lane files

`<run-dir>/lanes/<lane id>.json` belongs to its agent. The agent rewrites it after every scenario, so a lane that dies part-way still leaves what it finished. Nothing else writes there, and the coordinator only reads it.

## Merging

For each scenario in the lane file, copy its results onto the scenario with the same id in shakedown.json: `status`, `shots`, `image`, `db.before`, `db.actual`, `actual`, `severity`, `evidence`, `why`. Never copy `steps`, `expected` or anything else the user approved, except a value a "Note the option text" step recorded. Append each `found` scenario to its feature. A `blocked` scenario goes back to `planned` and onto the coordinator's list of questions.

Then check the lane against the plan: every scenario in the lane has a result, and every pass has a screenshot for every step and a db `actual` when it has a db check. A pass missing either becomes `not-tested` with why "agent result incomplete", and is rerun here with the serial scenarios.

## When an agent fails

- It stops with an error, or runs past twice the lane's estimate: set the lane `failed`, merge whatever its lane file holds, and put the scenarios it didn't finish back to `planned` for this session to run serially at the end.
- Two lanes fail the same way (the tab closed, the tools wouldn't load, the screenshots show the wrong page): stop starting agents, and run the rest serially.
- Never rerun a lane in parallel after it failed: its half-made records are still in the app.
