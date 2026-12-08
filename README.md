# dashworthy

One Claude Code plugin, from one marketplace, with everything Dashworthy uses around a pull request:

| Part | What it does | Start it with |
| --- | --- | --- |
| **plan** | Turns a feature ticket into an agreed plan on a tldraw canvas before any spec or code: gaps, flows, decisions, then plan and mockups. | `/dashworthy:plan <feature>`, or "help me plan X" |
| **document** | Authors designed, print-ready PDFs from JSX with a ShadCN-styled component library (light or dark, real mermaid diagrams), and writes feature or architecture handoffs from the real code, as PDF or Markdown. | `/dashworthy:document`, or "make a PDF of this README" |
| **writing-pr-descriptions** | Writes the PR description from a story or bug template, filled from the branch's commits, diff, tests, review findings and CI, then opens or updates the PR with `gh`. | `/dashworthy:writing-pr-descriptions`, or "open a PR for this branch" |
| **shakedown** | Plans every scenario for a change, gets your approval, tests each one in the running app with Claude in Chrome and a read-only database check, then reports to the PR as comments or on a tldraw board. Report-only. | `/dashworthy:shakedown -pr-comments` or `-tldraw` |
| **reject-advertising-hook** | Blocks commits, PRs, issues and releases whose text attributes the work to Claude. | Always on once installed |

## Install

```
/plugin marketplace add dashworthy/skills
/plugin install dashworthy@dashworthy
```

Run `/reload-plugins` or restart Claude Code to load the hook in open sessions.

If you had the separate plugins installed (storyteller, groundwork, docsmith, shakedown and reject-advertising-hook are the old names), remove them, or the hook runs twice and the commands show up under both names:

```
/plugin uninstall storyteller@storyteller
/plugin uninstall shakedown@shakedown
/plugin uninstall groundwork@groundwork
/plugin uninstall docsmith@docsmith
/plugin uninstall reject-advertising-hook@reject-advertising-hook
```

## Requirements

| Part | Needs |
| --- | --- |
| plan | [tldraw Desktop](https://www.tldraw.com/) and the `tldraw-offline` skill. Without them it offers to run the same sections in a markdown file. |
| document | Node 18 or later (it runs `npm install` in the skill once). A Chromium-family browser only for documents with mermaid diagrams. |
| writing-pr-descriptions | `gh`, authenticated |
| shakedown | Claude in Chrome, signed in to the app you're testing; a command that reads the app's database from the terminal, taking SQL on stdin; `gh`, authenticated, with push access for the screenshots branch; Node 18 or later; with `-tldraw`, tldraw Desktop running |
| reject-advertising-hook | `bash` and `jq` on `PATH` |

## plan

```
/dashworthy:plan let one tenant run several warehouses
```

It maps today's code in the background, then lays out a Discovery page: the ask, gaps in the logic (including ones you didn't raise), process flows, a today-against-proposed behaviour matrix, decisions with recommended defaults, and follow-ups. You answer by ID ("G3. Yes"); each answer is checked against the code and written to every card and flow it touches. Every feature is checked against 14 standards. Only once the flows are agreed does it build the Plan page (data, behaviour, pages) and mockups from the project's real components.

The canvas, by default `~/Desktop/<Project> <Feature>.tldraw`, has two pages: **Discovery**, the full history, and **Plan**, only the agreed outcome. Open the same canvas in a later session and it picks up where you left off.

## document

```
/dashworthy:document [source document, or a feature or module to write up]
```

**A designed PDF.** It authors the document as a small React module (`pdf.tsx`) against a fixed component library (covers, sections, tables, compare cards, timelines, code blocks, mermaid diagrams and more), renders it with `@react-pdf/renderer`, then looks at the PDF and fixes it until nothing overflows and every diagram sits inside its card. Light by default; dark on request. Each render gets its own folder under `.docsmith/<date>-<slug>/` in your project.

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

## shakedown

```
/dashworthy:shakedown [-pr-comments | -tldraw] [PR, branch, spec or feature] [app URL]
```

1. **Features.** Every feature in scope, from a diff (including pages reached only through shared code), a spec, or a feature area. **Stop:** you confirm the list.
2. **Success.** Every way to prove each feature works, create, update and delete included.
3. **Unexpected use.** Every way a user could make it misbehave, grounded in the validation, constraints and permission checks in the code.
4. **Scenarios.** Both lists compiled into one per feature. **Stop:** you answer the open questions and approve.
5. **Test.** Each scenario in Chrome, with a screenshot of every step and a read-only database query proving what was stored.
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

Approved scenarios are saved in your repo, one markdown file per feature, under `.shakedown/features/`, with every decision about how the feature should behave. The next run starts from them. Commit them with the change. Every record a run creates carries `(shakedown <run> <scenario id>)`, so you can find and clean up its test data.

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
│   ├── plan/                     # /dashworthy:plan
│   ├── document/                 # /dashworthy:document: the PDF builder (src/, test/), references/, templates and the STE lint
│   ├── writing-pr-descriptions/  # /dashworthy:writing-pr-descriptions, with templates/
│   └── shakedown/                # /dashworthy:shakedown, with references/ and scripts/
├── hooks/                        # reject-advertising-hook
├── tests/reject-advertising.sh
├── evals/                        # one suite per skill
└── art/                          # banners
```

## License

[MIT](LICENSE.md) © Andrew Leach
