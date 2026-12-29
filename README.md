# dashworthy

One Claude Code plugin, from one marketplace, with everything Dashworthy uses around a pull request:

| Part | What it does | Start it with |
| --- | --- | --- |
| **interview** | Grills you on a feature, ticket or idea in rounds, Matt Pocock style, until you share one understanding: gaps with file:line, flows, a decision tree and every answer, recorded in markdown or on a tldraw canvas. Nothing gets planned until you pass its gate. | `/dashworthy:interview [-markdown \| -tldraw] <feature>`, or "grill me on X" |
| **to-plan** | Turns an agreed interview into the plan, as markdown or a canvas: definitions, how it works, data, structure, stories and mockups. | `/dashworthy:to-plan [-markdown \| -tldraw]`, or "turn this into the plan" |
| **document** | Authors designed, print-ready PDFs from JSX with a ShadCN-styled component library (light or dark, real mermaid diagrams), and writes feature or architecture handoffs from the real code, as PDF or Markdown. | `/dashworthy:document`, or "make a PDF of this README" |
| **writing-pr-descriptions** | Writes the PR description from a story or bug template, filled from the branch's commits, diff, tests, review findings and CI, then opens or updates the PR with `gh`. | `/dashworthy:writing-pr-descriptions`, or "open a PR for this branch" |
| **scoring-pr-risk** | Scores how risky a PR or branch is to ship, 0 (a copy change) to 10 (a destructive migration with no way back), with a tier, the reasons tied to files and what would lower it; or ranks several PRs, or every open one. Posts a comment and a `risk:<tier>` label only when asked. | `/dashworthy:scoring-pr-risk [PRs \| branches \| all open] [-post]`, or "how risky is this PR?" |
| **shakedown** | Plans every scenario for a change, gets your approval, tests each one in the running app with Claude in Chrome and a read-only database check, then reports to the PR as comments or on a tldraw board. Report-only. | `/dashworthy:shakedown -pr-comments` or `-tldraw` |
| **component-root-audit** | Sorts every component in a UI library, in any framework and on any base library, into a root (a generic part) or a use case (a root narrowed to one job). It finds the use cases that go round a root or need one that doesn't exist, checks which roots the base library already ships, designs the missing roots, and publishes the findings. | `/dashworthy:component-root-audit`, or "which of these components are really generic?" |
| **root-component-check** | Decides, as a component is written or changed, whether to build on an existing root, change a root, make a new one, or keep it a one-off, and says why. | Fires on its own when you add or change a component |
| **explicit-state-machines** | Finds the implicit state machines in an app, in any language or framework (status fields, timestamps that mark a stage, flags that together make a mode, UI loading and error flags, job and lock lifecycles), then makes each real one explicit: one set of states, one transition table, one guard every write goes through, and tests that pin the table. Every change must improve UX, DX and AX together and keep behaviour the same. | `/dashworthy:explicit-state-machines`, or "find the implicit state machines in this app" |
| **audit** | Audits the whole project with a team of read-only agents (one per language, framework and significant library, plus 27 cross-cutting auditors from architecture and security to feature value), then verifies, deduplicates and reprioritizes their findings into one report: what to fix, simplify, remove, extract, automate and keep, with a roadmap. Changes nothing. | `/dashworthy:audit [-agents <n>] [area] [app URL]` |
| **diagramming-in-terminal** | Draws diagrams in chat as plain text (trees, arrows, boxes, tables), because the terminal shows Mermaid as raw code. Mermaid stays in files viewed elsewhere. | Fires on its own when a reply needs a diagram |
| **reject-advertising-hook** | Blocks commits, PRs, issues and releases whose text attributes the work to Claude. | Always on once installed |

## Install

```
/plugin marketplace add dashworthy/skills
/plugin install dashworthy@dashworthy
```

Run `/reload-plugins` or restart Claude Code to load the hook in open sessions.

## Requirements

| Part | Needs |
| --- | --- |
| interview, to-plan | For a canvas: [tldraw Desktop](https://www.tldraw.com/) and the `tldraw-offline` skill. Markdown needs nothing. |
| document | Node 18 or later (it runs `npm install` in the skill once). A Chromium-family browser only for documents with mermaid diagrams. |
| writing-pr-descriptions | `gh`, authenticated |
| scoring-pr-risk | `git`; `gh`, authenticated, for PR numbers, "all open" and posting |
| shakedown | Claude in Chrome, signed in to the app you're testing; a command that reads the app's database from the terminal, taking SQL on stdin; `gh`, authenticated, with push access for the screenshots branch; Node 18 or later; with `-tldraw`, tldraw Desktop running |
| component-root-audit | Nothing. With the artifacts tools it publishes the findings as an artifact; without them, as an HTML file. |
| root-component-check | Nothing |
| explicit-state-machines | Nothing. It uses the project's own test, lint and type-check commands. |
| audit | `git`. Optional: `gh`, authenticated, for PR and issue history; Claude in Chrome and the app's URL for the UI auditors; web search for current best practice |
| reject-advertising-hook | `bash` and `jq` on `PATH` |

## interview and to-plan

```
/dashworthy:interview [-markdown | -tldraw] let one tenant run several warehouses
/dashworthy:to-plan [-markdown | -tldraw]
```

Planning is two skills with a hard gate between them. Both work from one template, as a tldraw canvas ([`plan-template.tldraw`](skills/to-plan/assets/plan-template.tldraw)) or markdown ([`plan-template.md`](skills/to-plan/assets/plan-template.md)). Both default to markdown; pass `-tldraw` to either for a canvas. to-plan carries Discovery across when it was recorded in the other format.

**interview** follows Matt Pocock's [grilling](https://github.com/mattpocock/skills) method. It maps the subject as a design tree and asks in rounds. Each round is every question whose prerequisites are settled, numbered, with a recommended answer you accept by saying "yes". It looks facts up in the code instead of asking you, and checks every feature against 14 standards to raise the gaps you didn't. For a feature, it maps today's code in the background and fills the **Discovery** part: the ask, gaps with file:line evidence, process flows, a behaviour matrix, the decision tree, a log of every round, decisions and follow-ups. It ends when the frontier is empty and you confirm, in your own words, that the understanding is shared. That stamps the gate.

**to-plan** builds on a stamped gate only, or marks what it builds as provisional. It fills **How it works** (plain-language summary and flows, then behaviour), an optional **Proposal** for new features, **Data** (relational tables, an ER diagram when the data model changes, and one record traced through), **Structure** (folders, interfaces, pages and components), **Stories** (a delivery order and story cards with done-when checks), and a final **Mockups** page: every screen drawn from your real components, with its regions, states and interactions. Last it writes **Definitions**, which sits right after Discovery: every business, feature, technical and plan word someone new to the subject would need explained, each with an example from the feature. On a canvas, each page is its own step: filled from the template's cards, then checked by `scripts/page-check.js` (no placeholders left, nothing off the template's style, no lints) and saved before the next page starts. Then it hands each story to your spec workflow.

The record goes in `.dashworthy/plan/<date>-<feature>/`, as `plan.md` or `plan.tldraw`, unless your project's instructions name another place. Open the same record in a later session and either skill picks up where you left off.

## document

```
/dashworthy:document [source document, or a feature or module to write up]
```

**A designed PDF.** It authors the document as a small React module (`pdf.tsx`) against a fixed component library (covers, sections, tables, compare cards, timelines, code blocks, mermaid diagrams and more), renders it with `@react-pdf/renderer`, then looks at the PDF and fixes it until nothing overflows and every diagram sits inside its card. Light by default; dark on request. Each render gets its own folder under `.dashworthy/document/<date>-<slug>/` in your project.

**A feature or architecture document.** Point it at a bundle, module, directory or named feature. It maps the code (entry points, data model, process flow, wire contract, edge cases, tests), fills a structured template, writes the prose in ASD-STE100 Simplified Technical English and lints it, then renders a PDF or leaves portable Markdown.

The component catalog is in [`skills/document/references/authoring.md`](skills/document/references/authoring.md), and the builder's design in [`skills/document/ARCHITECTURE.md`](skills/document/ARCHITECTURE.md).

## writing-pr-descriptions

```
/dashworthy:writing-pr-descriptions [PR number, base branch, or notes]
```

- **Picks the template.** `bug.md` when the base branch already does the wrong thing before this PR; `story.md` for new behavior, refactors, tooling, docs and dependency bumps. Merge, release and revert PRs get a few lines, no template.
- **Fills it from evidence:** `git log` and `git diff <base>...HEAD`, the tests, review findings from the session, and CI.
- **Shows rather than tells:** an input and output table, pseudocode, a call tree, a diff, a flowchart, before and after screenshots, whichever makes each point. Sections that don't apply are deleted.
- **Opens or updates the PR** with `gh pr create --body-file` or `gh pr edit --body-file`.

A repo's own `.github/PULL_REQUEST_TEMPLATE/story.md` or `bug.md` takes precedence over the bundled copies in [`skills/writing-pr-descriptions/templates/`](skills/writing-pr-descriptions/templates/). Say "draft it, don't open it yet" to get the body and the `gh` command instead.

## component-root-audit and root-component-check

```
/dashworthy:component-root-audit
```

Two skills for keeping a component library's layering clean. Each is a step-by-step process, and neither assumes a framework or a base library: the first step finds out what the project uses (React, Vue, Svelte, Angular…; a styled library such as PrimeReact or MUI, a copied-in kit such as shadcn, a headless one, or none).

**component-root-audit** reviews the whole library. It lists every component and puts each in one of four buckets: a root, a use case built cleanly on roots, a use case that reaches past a root (redraws it, or imports the package under it), or a use case that needs a root that doesn't exist. It checks which roots the base library already ships, looks for one gap behind several bypasses, and for each missing root draws a rendering, writes the root in the project's own conventions, and rewrites a real use case on it. The findings go out as a page to review. When you pick a finding to fix, it settles the design questions with you and can hand the work to another session.

**root-component-check** runs at the moment of change: before a new component, a new variant, copied markup, or a library's low-level part imported into feature code. It names the shape, looks for that root in the project and in the base library, and builds on it, changes it, makes a new one (when two places need it, or the behaviour is hard to get right), or keeps the component a one-off. Then it says which, and why.

## explicit-state-machines

```
/dashworthy:explicit-state-machines [an area, a module or a feature; the whole app if none]
```

It assumes no language or framework: the first step reads the project's manifests and instructions, finds its test, lint and type-check commands, and notes how the app already models statuses.

1. **Inventory.** Every candidate, from stored status fields, timestamps and flags that add up to a state, string comparisons, unguarded writes, rules repeated in permission checks and validation, jobs, webhooks, locks, states the clock changes, and UI modes. On a big app it splits the search across agents by area.
2. **Classify.** Each candidate is a classification (left alone), a free toggle (light work), a machine, or a hidden machine worked out from several fields.
3. **Rank and work.** It shares the ranked list, then works through it one machine at a time. It stops to ask only before a data migration, a new dependency, a new top-level directory, or a behaviour change users would notice.
4. **Make it explicit.** One type for the states, a transition table as data with an exhaustive match, one guard that reads under a lock and names the from-state and the to-state when it refuses, the allowed moves sent to the client, one tagged union for UI modes, and a table-driven test. Tests that pin the old behaviour come first.
5. **Report.** The inventory, what changed with one line each on UX, DX and AX, every move it closed, what needs your decision, and the commands it ran with their results.

## shakedown

```
/dashworthy:shakedown [-pr-comments | -tldraw] [-agents <n>] [PR, branch, spec or feature] [app URL]
```

1. **Features.** Every feature in scope, from a diff (including pages reached only through shared code), a spec, or a feature area. **Stop:** you confirm the list.
2. **Success.** Every way to prove each feature works, create, update and delete included.
3. **Unexpected use.** Every way a user could make it misbehave, grounded in the validation, constraints and permission checks in the code.
4. **Scenarios.** Both lists compiled into one per feature. **Stop:** you answer the open questions and approve.
5. **Test.** Each scenario in Chrome, with a screenshot of every step and a read-only database query proving what was stored. Fanned out to up to `-agents <n>` agents at a time (default 3), each in its own tab; see below.
6. **Base.** Each failure repeated on the base branch: regression, already broken, or a defect in new behavior.
7. **Prove.** A failing browser test for each confirmed bug, left uncommitted.
8. **Report.** Where the option says.

### Where it reports

| | `-pr-comments` | `-tldraw` |
| --- | --- | --- |
| Planning stops | In chat | In chat or with notes on the board |
| On the PR | A summary comment (findings, results table, links), then one comment per feature with every scenario, its outcome and a screenshot of every step | One comment with the board's pages, the findings, the results and every walkthrough |
| Needs | A PR | tldraw Desktop |
| Also leaves | | A `.tldraw` doc with Features, Success, Unexpected use, Scenarios and Walkthroughs pages |

Pass neither and it asks, recommending `-pr-comments` when there's a PR. Screenshots are committed to a `shakedown-assets` branch in the same repo, so a private repo's images stay private.

### Fanning out

Each feature's scenarios form a lane, joined with any feature whose setup reuses its records, and each lane goes to its own agent in its own Chrome tab, up to `-agents` at a time. The session you started coordinates: it is the only one that talks to you, writes `shakedown.json` or draws the board, and it merges each agent's results from `lanes/<lane>.json`. Scenarios that can't share the app (totals, global settings, signing in as someone else) are marked serial and run on their own after the lanes. Before fanning out it checks two agents can each drive their own tab; if not, or with `-agents 1`, everything runs in one session as before. Stop 2 shows the lanes and the wall-time estimate.

Approved scenarios are saved in your repo, one markdown file per feature, under `.dashworthy/shakedown/features/`, with every decision about how the feature should behave. The next run starts from them. Commit them with the change. Each run's working files (shakedown.json, screenshots for the PR, the board) go in `.dashworthy/shakedown/<date>-<slug>/`. Every record a run creates carries `(shakedown <run> <scenario id>)`, so you can find and clean up its test data.

## scoring-pr-risk

```
/dashworthy:scoring-pr-risk [PR numbers | branches | all open] [-post]
```

- **Scores what a mistake would cost, not review effort.** Reads the real diff and 90 days of `git log`, and scores four things from 0 to 5: what the change touches, what happens to stored data and whether it can be undone, how far a mistake reaches, and size counted on hand-written lines only.
- **One number, 0 to 10.** The higher of the first two, plus half the higher of the last two, then +1 for untested logic, +1 for a hotspot or recent revert, −1 for a feature flag or expand-and-contract migration.
- **Floors for the dangerous cases.** Auth, payments or secrets at least 4. Any backfill or dropped, renamed or retyped column at least 6. A destructive change and a data migration in one step at least 8.
- **Tiers:** Trivial 0–1, Low 2–3, Medium 4–5, High 6–7, Critical 8–10. Each report gives the reasons with files, what would lower the score, and the size label kept apart.
- **Ranks several PRs**, or every open one, in one table.
- **Posts only when asked:** with `-post` it comments on each PR (updating its own earlier comment) and sets a `risk:<tier>` label.

The bands, the signals per stack and calibration examples are in [`references/rubric.md`](skills/scoring-pr-risk/references/rubric.md); the research it is built on, with sources, is in [`references/research.md`](skills/scoring-pr-risk/references/research.md).

## audit

```
/dashworthy:audit [-agents <n>] [directory or area] [app URL]
```

It asks what the project should look like if you designed it today, and finds the smallest set of changes that gets it there. Deleting a feature, an abstraction or a dependency counts as much as building something.

1. **Discovery.** Reads the real stack from lock files and code, not just manifests: installed versions apart from constraints, what's actually used, and where the docs and the code disagree. Proposes the roster: one auditor per significant language, framework and library (PHP and Laravel are two), plus 27 cross-cutting auditors (consistency, architecture, complexity, performance, security, dependencies, APIs, data integrity, concurrency, UI, UX, accessibility, feature value, testing, automated enforcement, developer experience, docs, observability, operations, compatibility, package extraction, greenfield design, tech debt, assumptions, scalability, decision history, integration). **Stop:** you correct the project's purpose and requirements, and approve the roster, the checks and the cost.
2. **Checks.** Runs the approved test, lint, static-analysis and dependency-audit commands once, in check mode, for every auditor to read. Anything that would need an install first is listed as not run.
3. **Auditors.** Up to `-agents` at a time (default 5), each on its own, with file:line evidence, before-and-after code and a coverage report. The UI auditors use Claude in Chrome on the running app when you give a URL, one at a time.
4. **Coverage and verification.** Sends follow-up auditors into the gaps that matter, and has every Critical and High finding checked against the code by a verifier that sees only the claim.
5. **Consolidation.** Merges duplicates, makes one call where auditors disagree, reprioritizes across the whole project, and rejects recommendations that add more complexity than they remove.
6. **Report.** `report.md`: an executive summary, a health scorecard (with "Not assessed" for what nobody examined), the findings register, the top improvements, before-and-after examples, package extraction, what to remove, UI and UX, enforcement, dependencies, a four-phase roadmap, a greenfield assessment and the five things to fix, simplify, automate and reuse.

It never changes the project. It writes only under `.dashworthy/`, and compares `git status` at the start and the end. A full audit is large and billed, with dozens of agents, so it runs only when you type the command. Make a designed PDF of the report with `/dashworthy:document`.

The auditors' roles are in [`references/auditors.md`](skills/audit/references/auditors.md), and the report's sections in [`references/final-report.md`](skills/audit/references/final-report.md).

## Where files go

Every file the skills write in your project goes under one folder:

```
.dashworthy/
├── .gitignore                         # ignores run output, keeps plans and shakedown feature files
├── plan/<YYYY-MM-DD>-<slug>/          # shared by interview and to-plan; committed
│   ├── plan.md                        # the markdown record
│   └── plan.tldraw                    # the canvas, with -tldraw
├── audit/<YYYY-MM-DD>-<slug>/         # one audit: inventory, check output, auditor reports, report.md; ignored
├── document/<YYYY-MM-DD>-<slug>/      # one document run; ignored
└── shakedown/
    ├── README.md                      # explains the feature files; committed
    ├── features/<feature-slug>.md     # one file per feature; committed
    └── <YYYY-MM-DD>-<slug>/           # one run: shakedown.json, out/, the board; ignored
```

The first skill to write there creates `.dashworthy/.gitignore`, which keeps run output out of git. It never overwrites one you have changed.

## reject-advertising-hook

The `attribution` setting stops Claude Code from supplying attribution text, but the model can still write it into a commit message or PR body. This `PreToolUse` hook denies the call when it finds a `Co-Authored-By:` trailer naming Claude or Anthropic, `noreply@anthropic.com`, a "Generated with Claude Code" line, or a `claude.ai/code` session link, and tells the model what matched so it can retry.

| Tool call | Text checked |
| --- | --- |
| `Bash` running `git commit`, `tag`, `notes`, `merge`, `rebase`, `revert`, `cherry-pick` or `am` | The command, plus any file passed with `-F` / `--file` |
| `Bash` running `gh pr`, `issue`, `release`, `api` or `repo` | The command, plus any file passed with `--body-file` / `-F` |
| GitHub MCP tools for pull requests, commits, issues, releases, reviews, comments and file pushes | Every argument |

Pair it with these user settings so Claude Code supplies no attribution text either:

```json
"attribution": { "commit": "", "pr": "", "sessionUrl": false }
```

## Tests and evals

```sh
tests/reject-advertising.sh                                                       # the hook
(cd skills/document && npm install && npm test && npm run test:ste)               # the PDF builder and the STE lint
claude plugin eval . --trust-plugin --scaffold --allow-tools Write,Bash --runs 1  # the skills
```

See [`evals/README.md`](evals/README.md).

## Works in Codex too

`.codex-plugin/plugin.json` loads the same `skills/` in Codex. The slash commands and the hook are Claude Code only, and shakedown is written for Claude in Chrome.

## Structure

```
.
├── .claude-plugin/
│   ├── marketplace.json          # the marketplace: one plugin, this repo
│   └── plugin.json               # the plugin
├── .codex-plugin/plugin.json     # Codex manifest (shares skills/)
├── skills/
│   ├── interview/                # /dashworthy:interview, with references/
│   ├── to-plan/                  # /dashworthy:to-plan, with the plan templates in assets/
│   ├── document/                 # /dashworthy:document: the PDF builder (src/, test/), references/, templates and the STE lint
│   ├── writing-pr-descriptions/  # /dashworthy:writing-pr-descriptions, with templates/
│   ├── shakedown/                # /dashworthy:shakedown, with references/ and scripts/
│   ├── scoring-pr-risk/          # /dashworthy:scoring-pr-risk, with the rubric and research in references/
│   ├── component-root-audit/     # /dashworthy:component-root-audit
│   ├── root-component-check/     # fires on its own when a component is added or changed
│   ├── explicit-state-machines/  # /dashworthy:explicit-state-machines, with detection and patterns in references/
│   ├── audit/                    # /dashworthy:audit, with the auditor roles and report formats in references/
│   └── diagramming-in-terminal/  # plain-text diagrams in chat
├── hooks/                        # reject-advertising-hook
├── tests/reject-advertising.sh
├── evals/                        # one suite per skill
└── art/                          # banners
```

## Changelog

### 0.10.0

- **audit** (new): a read-only audit of the whole project, or one area, by a team of agents: one per significant language, framework and library, plus 27 cross-cutting auditors. It stops for your approval of the roster and the cost, checks the significant findings against the code, merges and reprioritizes them, and writes one report with a health scorecard, the top improvements, a four-phase roadmap and a greenfield assessment. It changes nothing in the project.
- The `.dashworthy/.gitignore` that the skills create now ignores `audit/` too. An existing one is never changed; add the line yourself to keep audits out of git.

### 0.9.0

- **explicit-state-machines** (new): finds the implicit state machines in an app, in any language or framework, and makes each one explicit (states, a transition table, one guard, the allowed moves sent to the client, and table-driven tests), without changing behaviour except to close impossible states, each of which it reports.

### 0.8.0

- **component-root-audit** (new): sorts every component in a UI library into a root or a use case, in any framework and on any base library, checks which roots the base library already ships, designs the missing roots, and publishes the findings for review.
- **root-component-check** (new): as a component is written or changed, decides whether to build on a root, change one, make a new one, or keep it a one-off, and says why.

### 0.7.0

- **shakedown:** `-agents <n>` (default 3) tests scenarios with several agents at once, one lane per feature, each in its own Chrome tab. Scenarios that read shared totals, change app-wide settings or switch users run alone afterwards. `-agents 1` runs everything in one session, as before.
- **to-plan:** a **Definitions** part, right after Discovery, explains every business, feature, technical and plan word someone new to the subject would need, each with an example from the feature. It replaces How it works' word list.

### 0.6.0

- **scoring-pr-risk** (new): scores and ranks PRs by how risky they are to ship, with the reasons and what would lower each score.
- **to-plan:** the plan ends with a **Mockups** page, on the canvas and in markdown, drawing every screen from the project's real components with its regions, states and interactions. It replaces the separate mockup Artifact. Stories are now built before Mockups so each screen names the story that delivers it.

### 0.5.0

- **interview** and **to-plan** replace plan: grilling in rounds until the gate is passed, then the plan, as markdown by default or a tldraw canvas with `-tldraw`. Data and the ER diagram share one page.
- **diagramming-in-terminal** (new): diagrams in chat as plain text, Mermaid only in files.
- Everything the skills generate goes under `.dashworthy/<skill>/`, with a `.gitignore` that keeps plans and feature files and ignores run output.

## License

[MIT](LICENSE.md) © Andrew Leach
