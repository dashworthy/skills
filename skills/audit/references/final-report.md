# The report

`<run-dir>/report.md`: sections A to R in this order, then the appendices. Each finding names the auditor findings behind it (`T2-1, A04-1`), linked to their reports in `agents/`. Don't drop a section because it's empty: write "None found" so the reader knows it was considered.

Taken together, the report answers: what is genuinely wrong with the project? What is unnecessarily complicated? What should be simplified, removed, extracted, automated or redesigned? What should be preserved? What would we do differently if we started today?

Contents: header · A to R · appendices · opportunity scoring

```markdown
# Audit: <project or area>

<date> · commit <sha> · <n> auditors run, <n> skipped, <n> failed · Baseline: <unchanged | what changed>
```

## A. Executive summary

An honest assessment of the project's overall health. Name the biggest strengths; the biggest weaknesses; the most significant architectural concerns; the biggest opportunities to simplify; the most important performance and security concerns; the most valuable package opportunities; the most important UI and UX improvements; the most significant developer-experience improvements. End with a short overall assessment.

## B. Technology stack

The final technology inventory: installed versions, frameworks and libraries, legacy and unused technologies, compatibility concerns, upgrade opportunities, which technologies had their own auditor, and the best-practice sources used. Name what is outdated, redundant, unsupported or unnecessary.

## C. Health scorecard

| Area | Rating | Why |
|---|---|---|

One row per area: code consistency, architecture, complexity, performance, security, dependencies, APIs, data integrity, concurrency, UI, UX, accessibility, product scope, testing, automated enforcement, developer experience, documentation, observability, configuration and operations, compatibility, reuse, technical debt, scalability.

Ratings: **Excellent**, **Good**, **Needs improvement**, **Poor** or **Not assessed**, each with a one-line reason. An area no auditor examined is Not assessed, whatever it looks like from outside. No numbers: they would imply measurements nobody made.

## D. Master findings register

Every meaningful finding after consolidation, grouped by category, then by priority:

| Id | Finding | Category | Priority | Impact | Effort | Confidence | Verified | Files | Action | From |
|---|---|---|---|---|---|---|---|---|---|---|

`From` lists every auditor finding merged into it (`T2-1, A04-1`). `Verified` is the verifier's verdict, or "not checked".

## E. Top improvements

Up to 20, highest value first. If fewer than 20 are worth doing, list fewer; never pad. For each: why it matters, what would change, the expected benefit, the effort, its dependencies, and why it ranks where it does.

## F. Before and after

Representative examples of the significant changes: existing and proposed code, architecture, workflows, UI (with screenshots) and API usage. Real existing code only. The point is to make the recommendations understandable and actionable.

## G. Package extraction

Ranked. For each candidate: proposed package name, purpose, existing implementation, proposed API, decoupling needed, dependencies, likely consumers, extraction effort, maintenance considerations, and a recommendation: extract now, defer, or don't extract.

## H. Removal and simplification

Features to remove, consolidate, make optional or simplify; abstractions to eliminate; dependencies to remove; requirements worth challenging. For each, what would be lost and what would be gained.

## I. UI and UX plan

Screenshots of the current UI where available, annotated findings, proposed visual improvements, workflow simplifications, accessibility fixes, component consolidation, and responsive and interaction improvements. Usability before cosmetics.

## J. Automated enforcement plan

Formatting, linting, static analysis, type checking, architecture tests, custom rules, dependency analysis, security scanning, regression tests and CI, each with a concrete rule or test. Say which checks should block a merge and which should start as advisory.

## K. Dependency plan

Dependencies to retain, remove, replace, update and investigate, and where native language or framework features would do instead. For each significant change, its value and what migrating involves.

## L. Developer experience and documentation plan

Development workflow, setup and onboarding, automation, documentation corrections and consolidation, testing workflow and debugging.

## M. Security and reliability plan

Verified security issues, potential security risks, data integrity, concurrency, reliability and operational recommendations. Keep verified issues clearly apart from theoretical concerns.

## N. Roadmap

Four phases. For each: the changes, expected outcomes, effort, dependencies, risks and the order to do them in. No phase holds changes that conflict with each other or with a later phase.

1. **Quick wins:** small changes with real benefit, low-risk simplifications, obvious inconsistencies, unnecessary dependencies, straightforward automated checks.
2. **Structural improvements:** refactoring, architecture, testing, API simplification, documentation consolidation, quality enforcement.
3. **Strategic improvements:** package extraction, major feature simplification, larger architectural changes, significant UI and UX work, replacing dependencies.
4. **Long-term opportunities:** future compatibility, scalability, broader architectural evolution, strategic product changes.

## O. Greenfield assessment

**If we were starting this project from scratch today, what would we do differently?** Cover technology choices, architecture, features, dependencies, public APIs, project structure, user experience, testing, developer experience, and deployment and operations. Separate the changes worth making step by step from those not worth the migration cost.

## P. Technical debt register

Significant debt, concentrated complexity, fragile components, hard-to-test components, high-risk dependencies, architectural compromises, and unfinished or obsolete functionality. Name the highest-risk areas for future maintenance.

## Q. Unresolved questions

The questions that must be answered before some recommendations can be final, and where missing requirements, unavailable information or an unreachable environment kept the assessment from being confident. List each assumption made in place of an answer.

## R. Final recommendations

1. The five most important things to fix.
2. The five most valuable things to simplify or remove.
3. The five most valuable things to automate.
4. The five most valuable opportunities for reuse.
5. The three most important architectural decisions to reconsider.
6. The three most important product or UX decisions to reconsider.

List fewer when fewer are real.

## Appendices

- **Rejected and downgraded:** each recommendation that consolidation rejected or downgraded, and why (refuted by the code, hypothetical, adds more complexity than it removes …).
- **Coverage:** the final roster with each auditor's status, what was skipped and why, what failed, and the blind spots that remain.
- **Auditor reports:** a link to each file in `agents/`.

## Opportunity scoring

Weigh each significant recommendation on:

| Dimension | Asks |
|---|---|
| Impact | How much better would the project become? |
| Effort | How hard is it to do? |
| Risk | What could go wrong? |
| Maintenance saved | How much ongoing complexity disappears? |
| Reusability | Could it help other projects? |
| Confidence | How sure are we that it's worth doing? |

These guide the ranking; they aren't measurements. A small simplification that removes a lot of upkeep can outrank a large architectural refactor. Explain the important judgments.
