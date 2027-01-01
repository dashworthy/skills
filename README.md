# dashworthy

One Claude Code plugin, from one marketplace, with everything Dashworthy uses around a pull request:

| Part | What it does | Start it with |
| --- | --- | --- |
| **interview** | Grills you on a feature, ticket or idea in rounds, Matt Pocock style, arguing for less, until you share one understanding: gaps with file:line, flows, a decision tree and every answer, recorded in markdown. Nothing gets planned until you pass its gate. | `/dashworthy:interview <feature>`, or "grill me on X" |
| **to-spec** | Writes the spec for a change from the conversation so far, for the people it affects: what it's for, who it affects, numbered rules (marked planned until the code shows them), a real example, what's out of scope, what to watch, decisions, open questions with owners, and definitions. Saved as markdown, then published as a doc when a docs tool is available. | `/dashworthy:to-spec` |
| **to-stories** | Turns a spec into plain user stories, one file each: the statement, the spec's rules copied word for word, acceptance criteria with real values, and open questions with owners. Every planned rule lands in exactly one story. | `/dashworthy:to-stories` |
| **to-data** | Designs the data a story or change needs against your real schema: tables, columns, keys and backfill, an ER diagram when the model changes, one record traced through, and the migration order. Says "no data change" when there's none. | `/dashworthy:to-data`, or "what tables do we need for X?" |
| **to-mockups** | Draws the screens a story or change needs as text wireframes from your real components: NEW or MODIFIED, every region named, realistic values, the empty and error states, and the interactions. | `/dashworthy:to-mockups`, or "sketch this screen" |
| **document** | Authors designed, print-ready PDFs from JSX with a ShadCN-styled component library (light or dark, real mermaid diagrams), and writes feature or architecture handoffs from the real code, as PDF or Markdown. | `/dashworthy:document`, or "make a PDF of this README" |
| **writing-documentation** | Writes, edits and trims a product's docs pages: task-first, only what an average user needs, one real example per concept carried through the page, output from a real run and labels exactly as the running app shows them, no internals and no slop, in Simplified Technical English checked by a lint. | `/dashworthy:writing-documentation [page]`, or "clean up this docs page" |
| **writing-pr-descriptions** | Writes the PR description from a story or bug template, filled from the branch's commits, diff, tests, review findings and CI, then opens or updates the PR with `gh`. | `/dashworthy:writing-pr-descriptions`, or "open a PR for this branch" |
| **scoring-pr-risk** | Scores how risky a PR or branch is to ship, 0 (a copy change) to 10 (a destructive migration with no way back), with a tier, the reasons tied to files and what would lower it; or ranks several PRs, or every open one. Posts a comment and a `risk:<tier>` label only when asked. | `/dashworthy:scoring-pr-risk [PRs \| branches \| all open] [-post]`, or "how risky is this PR?" |
| **shakedown** | Plans every scenario for a change, gets your approval, tests each one in the running app with Claude in Chrome and a read-only database check, then reports to the PR as comments or on a tldraw board. Report-only. | `/dashworthy:shakedown -pr-comments` or `-tldraw` |
| **root-component-check** | Decides, as a component is written or changed, whether to build on an existing root, change a root, make a new one, or keep it a one-off, and says why. | Fires on its own when you add or change a component |
| **proposing-components** | Proposes a new component, or a change to a shared one, before it's built: whether it's needed (through root-component-check), its layer, its named parts, interface, variant table and tokens, the behaviour it borrows from a headless primitive, what it needs and replaces, and a real use rewritten on it. Saved as markdown, also published as a page when the artifacts tools are available, and approved before any code. | `/dashworthy:proposing-components <component>`, or "how should we build a stat card?" |
| **reviewing-components** | Reviews component code on a branch, a PR or a folder against eight principles taken from shadcn/ui, house conventions first. Each finding has file:line, the principle it breaks, a concrete failure and whether the change introduced it. Report-only. | `/dashworthy:reviewing-components [PR \| path]`, or "review the components on this branch" |
| **subtractive-engineering** | Finds what can be removed from an existing product or codebase so the whole problem gets smaller: features, tables, columns, states, settings, abstractions, dependencies and compatibility promises. It lets the data vote with read-only queries, traces what disappears with each cut, names the 10% of functionality worth giving up, and lays out conservative, aggressive and radical levels. Report-only. | `/dashworthy:subtractive-engineering [area]`, or "what could we rip out?" |
| **correct** | Finds the mistakes that keep coming back (the same review comment, correction or fix, twice) and makes each one impossible to write again: architecture first, then a type or constraint, then a lint or architecture test whose error names the fix, then a test, and a written rule only for a judgment call. Proves each check fails on a real past mistake, baselines patterns already common, and keeps a table of every rule and what enforces it. Writes after one approval. | `/dashworthy:correct [the mistake]`, or "agents keep doing X" |
| **grooming-backlog** | Checks every item in a backlog you point it at against the code, the history and the other items, and proposes closures from seven reasons (done, duplicate, superseded, obsolete, can't reproduce, no demand, won't do), each with a one-sentence justification and evidence you can open. Keeps what's still true, asks one person what only they know, and never closes an item for being old. Closes only what you approve, with a comment on each. | `/dashworthy:grooming-backlog <backlog>`, or "what can we close?" |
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
| interview, to-stories, to-data, to-mockups | Nothing |
| to-spec | Nothing. With a docs tool (such as the Claude Docs connector) it also publishes the spec as a doc. |
| document | Node 18 or later (it runs `npm install` in the skill once). A Chromium-family browser only for documents with mermaid diagrams. |
| writing-documentation | Node 18 or later for the STE lint. To capture real output, the project's own way of running its commands; for screens, Claude in Chrome and a running copy of the app. |
| writing-pr-descriptions | `gh`, authenticated |
| scoring-pr-risk | `git`; `gh`, authenticated, for PR numbers, "all open" and posting |
| shakedown | Claude in Chrome, signed in to the app you're testing; a command that reads the app's database from the terminal, taking SQL on stdin; `gh`, authenticated, with push access for the screenshots branch; Node 18 or later; with `-tldraw`, tldraw Desktop running |
| root-component-check | Nothing |
| proposing-components | Nothing. With the artifacts tools it also publishes the proposal as a page. |
| reviewing-components | `git`; `gh`, authenticated, for PR numbers |
| subtractive-engineering | Nothing. To let the data vote it needs a way to query a local copy or read replica of the database; without one it works from the code. |
| correct | `git`; `gh`, authenticated, only to read review comments; the project's own test or lint command |
| grooming-backlog | Whatever reaches the backlog you point at: `gh`, authenticated, for GitHub issues; a connector for Jira, Linear or another tracker; nothing for a file. A checkout of the code it's about, to check items against. |
| reject-advertising-hook | `bash` and `jq` on `PATH` |

## interview, to-spec, to-stories, to-data and to-mockups

```
/dashworthy:interview let one tenant run several warehouses
/dashworthy:to-spec
/dashworthy:to-stories
/dashworthy:to-data      .dashworthy/plan/<date>-<feature>/stories/01-<story>.md
/dashworthy:to-mockups   .dashworthy/plan/<date>-<feature>/stories/01-<story>.md
```

```text
interview ─► to-spec ─► to-stories ─► each story, when it's worked:
 (agree)      (rules)     (user          ├─ to-data     if it changes what's stored
                           stories)      ├─ to-mockups  if it changes a screen
                                         └─ the project's implementation workflow
```

All five are markdown, all in the feature's folder, and all argue for less: nothing is added that an agreed rule doesn't need.

**interview** follows Matt Pocock's [grilling](https://github.com/mattpocock/skills) method. It maps the subject as a design tree and asks in rounds. Each round is every question whose prerequisites are settled, numbered, with a recommended answer you accept by saying "yes". Every recommendation is the smallest answer that still delivers the outcome: proposed solutions, the 10% trade and a radical alternative are put to you as questions. It looks facts up in the code instead of asking you, and checks every feature against 14 standards to raise the gaps you didn't. For a feature, it maps today's code in the background, and the backlog's planned work in the same area when you've named a backlog, and fills **Discovery**, from [`plan-template.md`](skills/interview/assets/plan-template.md): the ask, gaps with file:line evidence, process flows, a behaviour matrix, the decision tree, a log of every round, decisions and follow-ups. It ends when the frontier is empty and you confirm, in your own words, that the understanding is shared. That stamps the gate.

**to-spec** writes the spec for the people a change affects, from what the conversation has agreed, whether or not an interview ran. Its parts are:

1. what it's for, with the problem before and the ticket;
2. who it affects;
3. **rules**, numbered once across the spec, each one testable. A rule is marked **(planned)** until the code shows it's built;
4. one real example, before and after;
5. out of scope, including what was considered and left out;
6. what to watch;
7. the decisions made;
8. the questions still open, each with an owner;
9. **definitions** of every word a reader would stop at.

It names no tables, classes or columns. Run it again and it updates the spec in place, keeping each rule's number. It saves `spec.md`, then publishes it as a doc when the session has a docs tool. Sending it for review is up to you.

**to-stories** turns the spec into plain user stories, one file each under `stories/`. A story is "As a ‹role›, I want ‹what›, so that ‹why›", whose "so that" is a change a person can observe. Under it come the spec rules it delivers, copied word for word with their numbers, acceptance criteria with real values for every rule (including the case where it goes wrong), and its open questions with owners. Every planned rule lands in exactly one story, and rules already built get none. Without a spec, it works from a passed Discovery gate.

**to-data** and **to-mockups** are for a story while it's being worked, and add a **Data** or **Screens** section to it. They also work on their own, from a Discovery or the conversation, and then write `data.md` or `mockups.md` in the feature's folder.

- **to-data** starts from your real schema and adds the least: no data change, then a column, then a table. Every column gets its type, nullability and backfill. Foreign keys are real, there are no JSON columns, an ER diagram appears only when the model changes, one record is traced through, and the migration order puts irreversible steps last.
- **to-mockups** reuses the nearest existing layout and your real components, running root-component-check before calling anything NEW. Every screen has realistic values, its empty and error states, and its interactions.

The record, spec and stories go in `.dashworthy/plan/<date>-<feature>/`, unless your project's instructions name another place. Open the same folder in a later session and each skill picks up where you left off.

## document

```
/dashworthy:document [source document, or a feature or module to write up]
```

**A designed PDF.** It authors the document as a small React module (`pdf.tsx`) against a fixed component library (covers, sections, tables, compare cards, timelines, code blocks, mermaid diagrams and more), renders it with `@react-pdf/renderer`, then looks at the PDF and fixes it until nothing overflows and every diagram sits inside its card. Light by default; dark on request. Each render gets its own folder under `.dashworthy/document/<date>-<slug>/` in your project.

**A feature or architecture document.** Point it at a bundle, module, directory or named feature. It maps the code (entry points, data model, process flow, wire contract, edge cases, tests), fills a structured template, writes the prose in ASD-STE100 Simplified Technical English and lints it, then renders a PDF or leaves portable Markdown.

The component catalog is in [`skills/document/references/authoring.md`](skills/document/references/authoring.md), and the builder's design in [`skills/document/ARCHITECTURE.md`](skills/document/ARCHITECTURE.md).

## writing-documentation

```
/dashworthy:writing-documentation [page to write or clean up, or the feature to document]
```

For a product's docs: a docs site, `docs/*.md`, a README's usage sections, or help pages inside the app. The reader uses the product and does not work on its code.

- **Follows the project's docs.** It finds where pages live, reads the docs' own component catalog, and copies an existing page's wiring (route, navigation, permission, tests). It uses the project's component for each job, such as steps, callouts, tables and troubleshooting, and plain GitHub Markdown when there is none.
- **Real examples only.** It runs every command with the current build, the way the project runs it, and puts config examples through the project's validator. It opens every screen it describes and copies labels, statuses and messages exactly. It checks in the code which role may do a task. Anything it couldn't run or open is named in the reply.
- **A page template and a slop list.** A page has one task per section and states the problem first. Task headings are verb phrases. It has no Overview or Summary heading, no recap, no sales words, no internals and no table of every option. Troubleshooting quotes the real message.
- **Checks the result.** It runs the document skill's STE lint and the project's own build and tests, then looks at the page at desktop, tablet and phone sizes.

For an architecture handoff or a designed PDF, use document.

## writing-pr-descriptions

```
/dashworthy:writing-pr-descriptions [PR number, base branch, or notes]
```

- **Picks the template.** `bug.md` when the base branch already does the wrong thing before this PR; `story.md` for new behavior, refactors, tooling, docs and dependency bumps. Merge, release and revert PRs get a few lines, no template.
- **Fills it from evidence:** `git log` and `git diff <base>...HEAD`, the tests, review findings from the session, and CI.
- **Shows rather than tells:** an input and output table, pseudocode, a call tree, a diff, a flowchart, before and after screenshots, whichever makes each point. Sections that don't apply are deleted.
- **Opens or updates the PR** with `gh pr create --body-file` or `gh pr edit --body-file`.

A repo's own `.github/PULL_REQUEST_TEMPLATE/story.md` or `bug.md` takes precedence over the bundled copies in [`skills/writing-pr-descriptions/templates/`](skills/writing-pr-descriptions/templates/). Say "draft it, don't open it yet" to get the body and the `gh` command instead.

## root-component-check, proposing-components and reviewing-components

```
/dashworthy:proposing-components a stat card for the dashboard
/dashworthy:reviewing-components            # this branch against its base
/dashworthy:reviewing-components 42         # a PR
/dashworthy:reviewing-components src/components/ui
```

Three step-by-step processes for building components well. None assumes a framework or a base library: each works in the terms of what the project uses (React, Vue, Svelte, Angular…; a styled library such as PrimeReact or MUI, a copied-in kit such as shadcn, a headless one, or none).

**root-component-check** runs at the moment of change: before a new component, a new variant, copied markup, or a library's low-level part imported into feature code. It names the shape, looks for that root in the project and in the base library, and builds on it, changes it, makes a new one (when two places need it, or the behaviour is hard to get right), or keeps the component a one-off. Then it says which, and why.

**proposing-components** runs before a shared component, or a change to one, is built. It settles whether it's needed by running root-component-check, then names its layer, draws its anatomy as named parts, defines one interface for every part, sets a variant table with a default, picks the tokens, names the headless primitive behind its behaviour, lists what it needs and what it replaces, and rewrites a real use from the codebase on it. The decisions go to you in one round, and the proposal is saved to `.dashworthy/components/<date>-<name>.md` (and published as a page when the artifacts tools are available). Nothing is built until you approve it.

**reviewing-components** checks component code that's written: the branch, a PR or a folder. It reads the project's own best components first as the baseline, reads each component and its callers, goes through a checklist with one section per principle, tries to disprove every finding, and reports each one with file:line, the principle, a concrete failure and whether the change introduced it. Where the house does something one consistent way that differs from a principle, the house wins and you get one question. It's report-only until you ask for fixes. ux-review covers the rendered screen; this covers the code.

All three apply the [components group](principles/README.md#components) of the principles, taken from shadcn/ui's method: own the source, borrow the hard behavior, compose from parts, one interface for every part, declare variants as a finite set, style through semantic tokens, layer from primitive to page, and declare what a component needs.

## subtractive-engineering

```
/dashworthy:subtractive-engineering [an area, a feature, a table or a module; the whole project if none]
```

**subtractive-engineering** starts from a system that exists and asks what it could stop maintaining. It doesn't change your code. For something new, interview does the same job as it grills: every recommendation is the smallest answer that delivers the outcome (see [Principles](#principles)).

1. **Inventory.** It walks the attack vectors in [`references/attack-vectors.md`](skills/subtractive-engineering/references/attack-vectors.md): schema, queries, features, states, settings, code structure, dependencies, integrations, compatibility, permissions, tests, data retention and business rules. It lets the data vote with read-only queries on a local copy or a read replica, never production unless you say so. Examples are a tenant table with one tenant, a currency column that is always one value, and statuses no row has ever held.
2. **Root causes and questions.** It groups the findings into the decisions that caused them, then asks one round of questions only you can answer, such as who uses a feature and what a customer was promised.
3. **Candidates.** Each candidate is delete, reduce, merge, constrain, replace, redefine, relocate, standardize, sunset, freeze or leave alone. Each one comes with its cascade: the tables, code, tests and settings that go with it.
4. **The 10% trade, three levels and "ten times smaller".** It names the functionality worth giving up and what that removes. It lays out conservative, aggressive and radical levels. Then it asks what a version ten times smaller would look like.
5. **Report.** It gives a recommended target, a migration order and how to check that nothing users need was lost. A narrow question gets its answer in chat; a larger one goes to `.dashworthy/simplify/`.

### Principles

subtractive-engineering applies a shared library of [principles](principles/README.md) in `principles/`, and so does every other skill that makes judgment calls. A principle is a reusable thinking tool, not a workflow. Each file says why it matters, the questions that apply it, where to look, when it does harm, and what "done well" looks like. There are five groups:

- **simplicity:** for example deletion first and the 10% trade;
- **design:** for example one owner per behavior and separate the shape from the domain;
- **components:** for example compose from parts and style through semantic tokens;
- **evidence:** for example claims need evidence and verify the real thing;
- **working with people:** for example facts are yours, decisions are theirs, and match care to reversibility.

Each skill lists the principles it applies in a Principles section and opens one only when a decision turns on it.

## correct

```
/dashworthy:correct [the mistake, a PR or a review comment; the history if none]
```

**correct** changes the repo so the next person or agent can't make a mistake that keeps coming back. A rule in CLAUDE.md is the last resort, because nothing fails when an agent skips it.

1. **Classes.** It mines the last three months of commits, reverts, review comments, the agent files and workaround comments, and groups them by the rule broken. A class needs two instances; one is a bug, which it fixes and stops.
2. **The ladder.** For each class it stops at the first level that works: architecture (the wrong code can't be written), types and schema (the bad state can't be stored), a lint or architecture test whose error names the fix, a behaviour test, and only then a written rule for a judgment call. It says why each higher level didn't work. The tools for each stack are in [`references/enforcers.md`](skills/correct/references/enforcers.md): Pest arch tests, PHPStan, Deptrac, ESLint, dependency-cruiser, TypeScript, import-linter, Ruff and database constraints, installed ones first.
3. **Stop.** You approve the plan: each class, its instances, the check and the error it will print. A change to code other people own goes to interview instead.
4. **Prove.** Each check runs at the commit before a real fix, in a temporary worktree, and must fail there and pass today. A pattern that is already common is baselined, so only new cases fail. It goes into the command CI already runs, one commit per class.
5. **The rule table.** The agent file gets one table, Rule, Enforced by, Since and Source. A row that says "nothing yet" is work for the next run.

## grooming-backlog

```
/dashworthy:grooming-backlog <the backlog: a URL, label, milestone, search, board or file>
```

**grooming-backlog** asks one question of every item: if this closed today, would anyone lose something they still need? It reads the backlog with whatever reaches it, and changes nothing until you approve.

1. **Outcome.** One line per item: who gets what, in the item's own words. An item with no outcome is evidence, not a gap to guess at.
2. **Check it against now.** The code, `git log`, merged PRs, runs, the other items open and closed, and decision records. The commands are in [`references/checks.md`](skills/grooming-backlog/references/checks.md).
3. **Verdict.** Close, with one of seven reasons and the evidence that reason needs; Keep, with what shows it's still needed; or Ask one named person one question. Age is never the reason. Security, data loss, legal and accessibility items, and customer reports, close only as done, duplicate or obsolete. An item with an active owner is theirs.
4. **Stop.** One table, grouped by verdict, each closure with its justification and evidence, marked verified or judgment.
5. **Apply.** Each approved closure gets a comment with the reason, the evidence and how to reopen it, then the tracker's closest reason. Above 25 items it works in batches, and writes the full table to `.dashworthy/backlog/`.

It rests on two new principles, [age is not evidence](principles/age-is-not-evidence.md) and [an open item is a promise](principles/an-open-item-is-a-promise.md). A third, [don't block planned work](principles/dont-block-planned-work.md), is for the planning skills: interview searches the backlog's open items in the same area, records them under Planned work nearby, and asks how the change should treat each one. to-spec and to-data read that list, so a design doesn't collide with what's coming.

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

## Where files go

Every file the skills write in your project goes under one folder:

```
.dashworthy/
├── .gitignore                         # ignores run output, keeps plans and shakedown feature files
├── plan/<YYYY-MM-DD>-<slug>/          # one folder per feature; committed
│   ├── plan.md                        # the markdown record
│   ├── spec.md                        # the spec, from to-spec
│   ├── stories/<NN>-<slug>.md         # the user stories, from to-stories
│   └── data.md, mockups.md            # to-data and to-mockups, when run without a story
├── document/<YYYY-MM-DD>-<slug>/      # one document run; ignored
├── simplify/<YYYY-MM-DD>-<slug>.md   # a subtractive-engineering report; committed
├── backlog/<YYYY-MM-DD>-<slug>.md    # a grooming-backlog table, above 25 items; committed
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
│   ├── interview/                # /dashworthy:interview, with references/ and the plan template in assets/
│   ├── to-spec/                  # /dashworthy:to-spec, with the spec template in references/
│   ├── to-stories/               # /dashworthy:to-stories, with the story template in references/
│   ├── to-data/                  # /dashworthy:to-data
│   ├── to-mockups/               # /dashworthy:to-mockups
│   ├── document/                 # /dashworthy:document: the PDF builder (src/, test/), references/, templates and the STE lint
│   ├── writing-documentation/    # /dashworthy:writing-documentation
│   ├── writing-pr-descriptions/  # /dashworthy:writing-pr-descriptions, with templates/
│   ├── shakedown/                # /dashworthy:shakedown, with references/ and scripts/
│   ├── scoring-pr-risk/          # /dashworthy:scoring-pr-risk, with the rubric and research in references/
│   ├── root-component-check/     # fires on its own when a component is added or changed
│   ├── proposing-components/     # /dashworthy:proposing-components, with the proposal template in references/
│   ├── reviewing-components/     # /dashworthy:reviewing-components, with the checklist in references/
│   ├── subtractive-engineering/  # /dashworthy:subtractive-engineering, with attack vectors and the report in references/
│   ├── correct/                  # /dashworthy:correct, with the enforcers for each stack and the mining commands in references/
│   ├── grooming-backlog/         # /dashworthy:grooming-backlog, with the checks for each reason in references/
│   └── diagramming-in-terminal/  # plain-text diagrams in chat
├── principles/                   # thinking tools the skills apply: one file per principle
├── hooks/                        # reject-advertising-hook
├── tests/reject-advertising.sh
├── evals/                        # one suite per skill
└── art/                          # banners
```

## Changelog

### 0.15.0

- **grooming-backlog** (new): checks every item in a backlog you point it at against the code, history and other items, and proposes closures from seven reasons, each with a justification and evidence. It keeps what's still true, asks what only a person knows, never closes for age, and closes only what you approve, with a comment on each.
- **Three new principles:** age is not evidence, an open item is a promise, and don't block planned work.
- **interview** searches the backlog for planned work in the same area, when there's a backlog, records it under Planned work nearby, and asks about each item. **to-spec** links those items under Out of scope or Still open, and **to-data** doesn't close a door a planned item needs.
- **Evals:** `grooms-a-backlog-file` and four trigger cases for grooming-backlog, and `raises-planned-work` for interview.

### 0.14.0

- **correct** (new): finds the mistakes that keep coming back and makes each one impossible to write again, trying architecture, then types and schema, then a lint or architecture test whose error names the fix, then a behaviour test, and writing a rule only for a judgment call. It proves each check fails on a real past mistake and passes today, baselines patterns already common, and keeps a table in the agent file pairing every rule with what enforces it. It writes after one approval.
- **Evals:** `mines-history-and-encodes` builds a small Node app from a 13-commit history with three recurring classes and a one-off, plus two trigger cases and one no-trigger case.

### 0.13.0

- **writing-documentation** (new): writes, edits and trims a product's docs pages, task-first, with only what an average user needs. Every example comes from a real run or a screen opened in the running app. It follows the project's own docs components, lints the prose with the document skill's STE lint, and runs the project's checks.
- **Evals:** `cleans-up-a-sloppy-docs-page`, asked without naming the skill, so it also checks that the skill fires on its own.

### 0.12.1

- **Skill fixes from a full eval run:** interview gives a reason with every recommendation, asks what problem a proposed solution answers before deferring it, and says a confirmation goes in the gate. to-spec's example ends with the problem the old behaviour caused. scoring-pr-risk says what a low-risk change leaves alone and keeps its Size line. writing-pr-descriptions adds an **Untested** review label, keeps bug.md's Trigger section, says what a fix does in the Outcome cell, and names both ends of a refactor's moves. shakedown names the field in every typing step, describes unlabelled controls by what a user sees, always notes a position-picked option, says whether Base runs, and checks what a soft delete leaves behind.
- **Evals read what they judge:** graders that check a written file now read that file, or check it with a regex, instead of a trace that can be cut at 100 KB. interview's record case is split in two, so the new `record-cites-the-code` can read the record at a known path.

### 0.12.0

- **to-spec** (new): writes the spec for a change from the conversation so far, for the people it affects. It has numbered, testable rules marked planned until built, a real example, open questions with owners, and definitions. It's saved as markdown and published as a doc when a docs tool is available. Run it by typing its name.
- **to-stories** (new): turns the spec into plain user stories, one file each, with the spec's rules copied word for word, acceptance criteria with real values, and open questions with owners. Run it by typing its name.
- **to-data** (new) and **to-mockups** (new): design a story's data, or draw its screens, when the story is worked. They also run on their own.
- **to-plan** is removed. Its Data and Mockups parts became to-data and to-mockups, and its Stories part became to-stories. Behaviour, Proposal and Structure are left to the project's implementation workflow. The plan template moved into interview and holds only Discovery.
- **interview** is markdown only. The tldraw canvas, the `-markdown` and `-tldraw` flags, `plan-template.tldraw`, `canvas-pages.md` and the page-check and house-style scripts are gone.
- **subtractive-engineering** (new): finds what can be removed from an existing system so the whole problem gets smaller. It lets the data vote with read-only queries, traces each cut's cascade, names the 10% trade, and lays out three levels. Report-only.
- **interview** argues for less. The outcome comes first, every recommendation is the smallest answer that delivers it, and proposed solutions, the 10% trade and a radical alternative are put to you as questions. This replaces minimum-complexity-design, which was never released.
- **default to less** (new principle): every recommendation is the smallest option that delivers the outcome, and a bigger one says what it buys. interview, to-spec, to-stories, to-data and to-mockups apply it.
- **principles/** (new): thirty-five shared principles in five groups (simplicity, design, components, evidence, working with people), each with why, the questions to ask, where to look, a guardrail and what done well looks like. Every skill that makes judgment calls now links the ones it applies in a Principles section.
- **proposing-components** (new): proposes a new component, or a change to a shared one, before it's built: whether it's needed, its layer, its parts, interface, variants, tokens, borrowed behaviour, what it needs and replaces, and a real use rewritten on it. Saved as markdown and approved before any code.
- **reviewing-components** (new): reviews component code on a branch, a PR or a folder against the components principles, house conventions first, with file:line evidence and a concrete failure for every finding. Report-only.
- **Components principles** (new): eight principles taken from shadcn/ui's method, in a new group: own the source, borrow the hard behavior, compose from parts, one interface for every part, declare variants as a finite set, style through semantic tokens, layer from primitive to page, and declare what a component needs. root-component-check now applies two of them and hands a new root to proposing-components.
- **component-root-audit** removed. `/dashworthy:component-root-audit` no longer exists; root-component-check stays for decisions made as a component is written.
- **explicit-state-machines** removed. Its rules are now the [make state explicit](principles/make-state-explicit.md) principle, which both new skills apply. `/dashworthy:explicit-state-machines` no longer exists.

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
