---
name: audit
description: Audit a whole project, or one area of it, with a team of read-only agents, and report what to fix, simplify, remove, extract, automate, redesign and keep. Finds the real technology stack and versions from lock files and code, gets the user's approval of the roster and the cost, then runs one auditor per significant language, framework and library plus 27 cross-cutting auditors (consistency, architecture, complexity, performance, security, dependencies, APIs, data integrity, concurrency, UI, UX, accessibility, feature value, testing, automated enforcement, developer experience, documentation, observability, operations, compatibility, package extraction, greenfield design, technical debt, assumptions, scalability, decision history, integration), each with file:line evidence and a coverage report. Then it fills coverage gaps, verifies the significant findings, deduplicates and resolves conflicts, and writes one report with a health scorecard, findings register, top improvements, before-and-after examples, a four-phase roadmap and a greenfield assessment. Never changes the project. Use when asked for a project audit, codebase review, health check, technical due diligence, architecture review, or "what would we do differently if we started today".
disable-model-invocation: true
argument-hint: "[-agents <n>] [directory or area; default the whole project] [app URL]"
---

# Audit

Say this first: `Using the audit skill on <the project, or the area>. It's read-only: everything it writes goes under .dashworthy/, never into the project itself.`

An audit asks what this project should look like if it were designed today, knowing everything known now, and finds the smallest set of changes that gets it substantially closer. A team of auditors investigates independently, one per technology and one per concern. This session coordinates them: it checks their coverage, verifies what they claim, and turns their reports into one judgment. It recommends; it never changes the project.

```
1 Discovery ─► STOP ─► 2 Checks ─► 3 Auditors ─────► 4 Coverage and ─────► 5 Consolidation ─► 6 Report
               approve             T1…Tn, A01…A27      verification           dedupe, resolve,    report.md
                                                       follow-ups, verifiers  reprioritize
```

Throughout, keep asking: **are we solving a real problem, or maintaining complexity we don't need?** Removing a feature, an abstraction or a dependency can be worth more than a large refactor. The report is judged on the value of what it recommends, not the amount. [references/principles.md](references/principles.md) holds the principles and scales that every auditor, and this session, judge by.

## What this guarantees

- The project is unchanged at the end. The baseline is recorded at the start and checked at the end, and any difference is reported.
- Every auditor works from the same commit, on its own, without another auditor's conclusions or this session's suspicions.
- Every significant finding cites files and lines, and says whether it is verified, suspected or speculative.
- Every Critical or High finding, and everything in the top improvements, was checked against the code by someone other than the auditor who raised it.
- The report says what was not examined and why. "Not assessed" is an honest rating; a guess isn't.
- Nothing runs until the user has approved the roster, the checks and the cost.

## Read-only

No auditor, and not this session, may: edit source or configuration, install or update dependencies, run a formatter or fixer that writes, generate migrations, change database records, commit, branch, push or open a PR, implement a recommendation, or change how the app behaves. Read-only commands, the checks approved at the stop, browser inspection with safe test data, and safe benchmarks are fine. When a tool would have to write files or change state to run, record that as a limitation instead of running it.

Everything is written to this run's folder, `.dashworthy/audit/<YYYY-MM-DD>-<slug>/` (`<run-dir>` below), dated the day the audit starts, with a slug for the project or area (`2026-12-29-workshop`, `2026-12-29-billing-module`). If `.dashworthy/.gitignore` is missing, create it with this content. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
audit/
document/
shakedown/*/
!shakedown/features/
```

**Baseline.** Before writing anything, take the commit (`git rev-parse HEAD`) and the output of `git status --porcelain --ignored`, and record both in inventory.md. A dirty working tree is audited as it stands; say so in the report. At the end, run the same status again. Anything new or changed outside `.dashworthy/`, a test cache included, goes at the top of the report and in chat. Without git, say the baseline couldn't be checked.

## Options

| Given | Does |
|---|---|
| nothing | Audits the whole project, up to 5 auditors at a time |
| `-agents <n>` (or `--agents <n>`) | Runs at most n auditors at a time. `-agents 1` runs every auditor in this session, one after another |
| a directory, package or area | Audits that, following calls and dependencies out of it where they matter |
| an app URL | The UI auditors inspect the running app there |
| a run folder | Resumes that audit |

**Resuming.** inventory.md's roster records each auditor's status. Given a run folder, or when one from today already covers the same target, continue from the first unfinished step. An auditor marked `done` whose report exists is not run again.

## The run folder

```
<run-dir>/
├── inventory.md          # Discovery: baseline, project, technology inventory, roster with status, checks; approved at the stop
├── checks/<name>.txt     # each approved check's output, run once for every auditor to read
├── agents/<id>.md        # one report per auditor (T1.md, A05.md, F1.md), and verification.md
├── screenshots/          # from the UI auditors
└── report.md             # the consolidated report
```

## 1. Discovery

This session works alone here, with no agents yet: every brief is built from what Discovery finds.

**The project.** What it does and for whom, its major features, its architecture, external integrations, deployment model, development workflow, documented requirements and known limitations. Read the docs, then check them against the code: docs say what someone meant, not what the code does. A documented feature that isn't there, or a feature nobody documented, goes in inventory.md under "Docs against code".

**The stack.** Assume no language, framework or platform. Read the manifests and lock files, the source, configuration, build, test and CI/CD config, Docker and infrastructure files, deploy scripts and docs. Look for: languages; backend and frontend frameworks; UI component libraries; databases, ORMs and data access; build tools and bundlers; test frameworks; static analysis, linters and formatters; CSS and styling; state management; API technologies; authentication; queues and background processing; infrastructure and deployment; third-party integrations; package managers.

A manifest entry isn't use. Search the code for each significant technology and classify it: **active**, **partial**, **legacy**, or **unused / possibly redundant**.

**Versions.** For each significant technology: installed (from the lock file), constraint (from the manifest), latest (the newest stable release, and the newest in the installed major version when that differs; from the package registry or web search, otherwise "not checked"), compatibility needs, support status, and upgrade notes. Keep installed, constraint and latest apart: a recommendation that needs a newer version than the installed one names that upgrade as its prerequisite. Deprecations in the code are the technology auditors' to find.

A technology is **significant** when the code is built on it or shaped by it: a language, a framework, or a library that decides how a large part of the code is written (an ORM, a UI framework, Inertia). Build tools, linters, test runners and small utilities aren't; the dependency, testing, enforcement and developer-experience auditors cover them.

**History.** Note which of the sources in [A26 Decision history](references/auditors.md#a26-decision-history) exist here. Don't read them yet; that's A26's work.

**Checks.** Find the project's own commands for tests, type checks, static analysis, lint and dependency audits (its scripts, Makefile and CI config). For each, work out what it writes (caches, coverage, snapshots, a database) and what it needs (installed dependencies, services, network). Propose the ones that can run without changing the project, in their check or dry-run form (`pint --test`, `prettier --check`, and dependency audits that read the lock file, such as `composer audit --locked` and `npm audit --package-lock-only`). A check that needs `npm install` or `composer install` first, migrates a shared database, or writes into tracked files is listed as not run, with why.

**The roster.** Build it from the inventory with [references/auditors.md](references/auditors.md):

- **Technology auditors, T1 to Tn:** one per significant language, framework and library. A language and its framework are separate auditors: PHP and Laravel are two, TypeScript and React are two. Minor dependencies get none; the dependency auditor covers them.
- **Cross-cutting auditors, A01 to A27:** all of them, each adapted to this project. Mark one `skip` only when Discovery shows its subject doesn't exist here (no UI at all for A10 to A12, nothing running in the background for A09), and give that evidence. Its area is "Not assessed" in the report.
- On a small project, propose merging auditors that would read the same few files into one agent (for example A01 with A03, A10 with A11 and A12, A16 with A17, A18 with A19), each keeping its own report sections. When one agent could read the whole project, say so at the stop and offer a lighter roster too. The user decides.

Write `<run-dir>/inventory.md`:

```markdown
# Audit inventory: <project or area>

Baseline: <commit> · <clean | dirty: n files> · started <date>
Scope: <whole project | the area, and where it follows out of it>
Approved: <not yet | date, and what the user changed>

## Project
<purpose, users, major features, architecture, integrations, deployment, workflow, documented requirements, known limitations>

## Requirements
<each one the user confirmed, and each assumption still unconfirmed, marked as an assumption>

## Docs against code
<each place the docs and the code disagree, with file:line>

## Technology inventory
| Technology | Installed | Constraint | Latest | Role | Usage | Support and upgrade notes | Auditor |
|---|---|---|---|---|---|---|---|

## Roster
| Id | Auditor | Focus | Browser | Status |
|---|---|---|---|---|
<Status: planned, skip (why), running, done, failed>

## Checks
| Check | Command | Writes or needs | Run? |
|---|---|---|---|

## History sources
<each source, available or not>

## App
<URL, who is signed in, whether forms may be submitted with test data; or "none: UI reviewed from source">
```

**Stop.** In chat, show:

- The project in five lines: what it does, for whom, its main features, how it's deployed. Ask the user to correct it.
- Where the docs and the code disagree.
- The technology inventory.
- The roster: how many auditors, which are skipped and why, any merges proposed.
- The checks that will run, and those that won't, with why.
- The cost: the number of agents, at most `-agents` at a time, and a rough wall time. Say plainly that it is a large, billed run.

Then ask, with AskUserQuestion (up to four questions a call, your recommendation first), whatever the docs, the code and the user's own words haven't settled:

- **Requirements that change recommendations:** who the users are, what must stay backwards compatible and for whom, the scale it must handle, whether reuse in other projects is a goal. Never invent a requirement. One left unanswered becomes an assumption, marked as one in every brief and in the report.
- **The app,** when the UI auditors will run: its URL, who is signed in, and whether forms may be submitted with test data. Only in a local or review environment, never production. The user signs in; never type credentials. With no app, the UI auditors review the source and say so.
- **Transcripts:** when this project has Claude Code session transcripts (check that the folder exists, without reading it), whether A26 may read them. They're private and outside the repo.
- **Approval** of the roster and the checks, or changes to them.

Write the answers into inventory.md and set `Approved`. Start nothing before approval: the cost of the run is the user's to choose, and the requirements they confirm here shape every recommendation.

## 2. Checks

Run each approved check once, here, and save its full output to `<run-dir>/checks/<name>.txt`, with the command and its exit code at the top. Run long ones in the background. Auditors read these files instead of running the checks themselves: thirty runs of one test suite cost time, fight over the same test database, and can disagree. A check that fails to run is evidence for the developer-experience auditor, not something to fix.

## 3. Auditors

Brief each auditor with [references/brief.md](references/brief.md). The brief carries the project's facts and the rules, and points the auditor to its role in auditors.md and to the report format in [references/agent-report.md](references/agent-report.md). Keep your own hypotheses out of it: an auditor handed a suspicion tends to come back confirming it, and two auditors agreeing is only evidence when they worked independently.

1. Queue the technology auditors first, then A01 to A27.
2. Start up to `-agents` at a time with the Agent tool (`run_in_background: true`), and set each one's status to `running` in inventory.md.
3. Run the browser auditors (A10, A11 and A12, when there's an app) one at a time: they share one browser and one signed-in session.
4. When an auditor finishes, check that `agents/<id>.md` exists and ends with its Register. Set it `done`, save inventory.md, and start the next. Keep its reply (summary, coverage verdict and register): consolidation works from those, and you read the full report only for the findings you need in detail.
5. An auditor that errors or leaves no report is `failed`. Run it once more; if it fails again, it is a blind spot in the report.

Without the Agent tool (Codex, a restricted session), or with `-agents 1`, run each brief here, one auditor at a time, finishing each report before starting the next. Before starting, say how long that will take and offer to trim the roster. The report notes that one session wrote every auditor report, so they aren't independent.

## 4. Coverage and verification

The audit isn't complete just because every auditor has returned.

**Coverage.** Read each report's coverage section, and look for: an important directory or component that no auditor examined, an auditor that says it didn't finish, a blind spot that matters, a question another auditor could answer from the code. For each gap that matters, brief a follow-up auditor (F1, F2 …) with a narrow scope, and add it to the roster. Stop when what's left is minor, or needs something only the user or another environment can give; that goes to the report's Unresolved questions.

**Verification.** Check a finding against the code before it reaches the report when it is Critical or High, when it may reach the top improvements, or when another finding contradicts it. Give a verifier agent the claim and its location only, not the auditor's reasoning, and ask it to confirm, refute or qualify each one with evidence ([references/brief.md](references/brief.md#verifier)). Send about ten findings to each verifier. With only a handful of findings, check them yourself by reading the cited lines. Record each verdict, `confirmed`, `qualified` or `refuted`, in `agents/verification.md`. A refuted finding is rejected, and listed in the report's appendix with why.

## 5. Consolidation

Don't concatenate the reports. Work from the registers, and read full findings where a judgment needs them:

1. **Deduplicate.** One master finding (M1, M2 …) per underlying issue. Keep all its evidence, and name every auditor that found it independently.
2. **Resolve conflicts.** One auditor wants an abstraction and another wants it gone; one would extract a package and another keep the code in the app; one would add a dependency and another use what's there. Weigh the reasoning against the project's confirmed requirements and the principles, and make one clear call. When it can't be settled, say what would settle it.
3. **Map dependencies.** Which recommendations stand alone, which must come first, which go together, which make others unnecessary, and which could conflict with a later architectural decision.
4. **Find leverage.** A change that solves several problems at once (one simplification that improves clarity, testing, performance and developer experience) ranks above several changes that each solve one.
5. **Reprioritize.** Don't inherit an auditor's priority. Rank across the whole project by impact, effort, risk, maintenance saved, reusability and confidence ([opportunity scoring](references/final-report.md#opportunity-scoring)).
6. **Challenge the recommendations.** Reject or downgrade any that add more complexity than they remove, solve a hypothetical problem, overlap another, lack justification, need a disproportionate migration, add a dependency the project doesn't need, rest on a practice that is outdated or doesn't apply here, or create upkeep without real benefit. The roadmap is what this project needs, not everything that could be improved.

## 6. Report

1. Write `<run-dir>/report.md` from [references/final-report.md](references/final-report.md): sections A to R, then the appendices. Each finding names the auditor findings behind it; their reports stay in `agents/` as the supporting detail.
2. Check the baseline (see [Read-only](#read-only)) and put the result at the top of the report.
3. In chat, give: the report's path; the overall assessment in a few lines; the top five improvements; how many auditors ran, were skipped and failed, and which areas weren't assessed; any change to the project that the baseline check found. If `.dashworthy/.gitignore` already existed and doesn't ignore `audit/`, say so, so the user can add it.
4. Offer `/dashworthy:document` to turn report.md into a designed PDF.

## Red flags

| Thought | Reality |
|---|---|
| "Every auditor returned, so we're done." | Done is when coverage has been reviewed and the gaps that matter are filled. |
| "I'll merge the reports into one file." | Consolidation deduplicates, resolves conflicts and reprioritizes. A concatenation isn't a report. |
| "I'll tell the auditor what I suspect, to save it time." | Then its finding is your suspicion, repeated. Briefs carry facts and rules, never hypotheses. |
| "`npm install` and the tests will run." | Installing changes the project. Record that the suite couldn't run, and why. |
| "I'll run the formatter to see what it changes." | Only in check or dry-run mode. |
| "The README says it does this." | Compare it with the code. Docs are a claim, not evidence. |
| "It's in composer.json, so it's used." | Search the code before calling it active. |
| "It's best practice." | Say why it helps this project at its installed version, or drop it. |
| "There are twenty slots in the top list." | List what's worth doing. Fewer is fine; invented ones aren't. |
| "Security looks Good." | If no auditor examined it, it's Not assessed. |
| "A 7/10 makes it concrete." | The scorecard is qualitative. Don't imply measurements nobody made. |
| "The auditor marked it High." | Reprioritize across the project, and verify it before it reaches the top list. |
| "Let's add a layer so it's flexible." | Flexibility nobody needs is complexity. Recommend what the real requirements justify. |

## References

- [references/principles.md](references/principles.md): the operating principles, how to treat what exists, evidence standards and the rating scales. Every auditor reads it.
- [references/auditors.md](references/auditors.md): the technology auditors and the 27 cross-cutting auditors, each with its mission, what it looks at and what it delivers, and the rules for inspecting the running app.
- [references/brief.md](references/brief.md): the briefs for an auditor, a follow-up and a verifier.
- [references/agent-report.md](references/agent-report.md): the report every auditor writes, and the reply it sends.
- [references/final-report.md](references/final-report.md): report.md, sections A to R, the scorecard, the roadmap and opportunity scoring.
