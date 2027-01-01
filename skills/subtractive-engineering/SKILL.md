---
name: subtractive-engineering
description: Find what can be removed from an existing product or codebase so the whole problem gets smaller, from features and tables down to columns, states, settings, abstractions, dependencies, integrations and compatibility promises. Lets the data vote with read-only queries (columns always null or one value, states nobody uses, tables written but never read), traces what disappears with each removal (queries, joins, tests, screens, docs, operations), weighs the customer value lost, and offers conservative, aggressive and radical options plus the 10% of functionality worth giving up. Ends with a smaller target and a migration. Report-only, so it never deletes code. Use when asked to simplify, shrink or cut down an existing system, database schema, queries, feature set, API or architecture, to reduce how much code the team maintains, to find dead or rarely used features, or "what can we get rid of", even if they never say "subtractive". For designing something new, use interview, which argues for less as it grills.
argument-hint: "[area, feature, table or module; default the whole project]"
---

# Subtractive engineering

Say this first: `Using the subtractive-engineering skill on <scope>. It's report-only: nothing in the project changes.`

The question: **given what exists today, what is the smallest version of this system we could get away with maintaining?**

Don't start from code quality, refactoring or modernization. Start by asking why the system has the complexity it has, and whether it needs to. Removing something takes its queries, tests, screens, docs and support questions with it; improving it keeps them all.

## What this guarantees

- Every candidate names its evidence, marked verified (the code or the data shows it) or assumed (with what would confirm it).
- Every candidate names its cascade (what else disappears) and the value lost (who loses what).
- Root causes come before symptoms: a complicated query is traced to the schema or rule that causes it.
- There's a conservative, an aggressive and a radical option, and at least one changes a business rule or the product boundary, not only the code.
- Nothing in the project changes. Data is read with read-only statements and reported as counts, never as customer rows.

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open a principle when a decision turns on it.

- [Deletion first](../../principles/deletion-first.md): ask whether it can go before improving it.
- [Interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md): a feature built for a requirement nobody had is the cheapest cut. Ask who asked for it.
- [Question requirements](../../principles/question-requirements.md): find the outcome a requirement serves.
- [Complexity is a liability](../../principles/complexity-is-a-liability.md) and [optimize lifetime cost](../../principles/optimize-lifetime-cost.md): count what it costs to keep, every month.
- [Complexity leverage](../../principles/complexity-leverage.md): prefer the removal with the longest cascade for its cost.
- [Reduce the state space](../../principles/reduce-state-space.md), [make complexity impossible](../../principles/make-complexity-impossible.md) and [constraints over flexibility](../../principles/constraints-over-flexibility.md): fewer states, modes and options, enforced.
- [Make state explicit](../../principles/make-state-explicit.md): a hidden state machine (status checks in many files, timestamps that mark a stage) is where complexity hides. Once its states and moves are written down, the unused ones are easy to see and remove. Making the ones that stay explicit is its own change, after the cuts.
- [Fewer concepts](../../principles/fewer-concepts.md), [one owner per behavior](../../principles/one-owner-per-behavior.md) and [defaults over configuration](../../principles/defaults-over-configuration.md): merge real duplicates into one owner and delete the copies; default, don't configure.
- [Existing capability wins](../../principles/existing-capability-wins.md): code and dependencies that redo what the framework or another installed package already does can be replaced by it.
- [Minimum viable functionality](../../principles/minimum-viable-functionality.md): the 10% trade.
- [Break compatibility deliberately](../../principles/break-compatibility-deliberately.md): every compatibility promise needs an owner and a reason.
- [Claims need evidence](../../principles/claims-need-evidence.md): let the data vote. Each candidate cites the code or the rows that show it can go.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): query and read for the facts; ask only what only the user knows.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md) and [change only what's yours](../../principles/change-only-whats-yours.md): it's report-only, and the migration puts the irreversible drops last.
- [Preserve customer value](../../principles/preserve-customer-value.md) and [avoid complexity displacement](../../principles/avoid-complexity-displacement.md): the guardrails. A removal only counts if customers still get what matters and the cost didn't just move.

## 1. Set the boundary

The scope is what the user named (a table, a module, a feature, the whole product), following dependencies out of it far enough to see the cascade. Establish:

- The customer and business outcome the scope serves, and for whom.
- Its components, data and responsibilities.
- The contracts and integrations other things rely on.
- What's non-negotiable: legal, security, safety, data and operational constraints.
- The evidence available: code, migrations and schema, a way to read the data, logs, analytics, support history, `git log`.

Read before you ask. Anything the repository can tell you, look up.

## 2. Inventory the complexity

Go through the families in [references/attack-vectors.md](references/attack-vectors.md) that touch the scope: schema, queries, features, states and modes, configuration, code structure, dependencies, integrations and infrastructure, compatibility, permissions, tests and tooling, data retention, and business rules. Note each thing that looks removable or reducible, with its file and line.

**Let the data vote.** If the user gave a way to read the database, or the project has one (a local SQLite file, a dev database the scripts connect to), run the read-only queries in attack-vectors.md: which columns are always null or one value, which states occur, which tables are still written, how many tenants or currencies are really in use. Use a local copy or a read replica, and production only when the user says so. Say where the data came from: a dev seed isn't production.

## 3. Find the root causes

Group what you found into a few clusters, and for each one ask:

- Why does it exist, and which outcome needs it?
- Is it a real requirement, a historical leftover, or a workaround for another design choice?
- Does it exist only because of other complexity?
- Would changing a business rule or the product boundary remove it?

A symptom (a six-join query, a branch in every controller) points to a cause (a dimension with one value, a state nobody uses). Recommend removing the cause.

## 4. Ask what only the user knows

Some decisions turn on facts the code and data can't give: who still uses a feature, whether a contract requires it, whether a second tenant is planned. Ask them in one AskUserQuestion (up to four questions, your recommendation first), only where the answer would change a recommendation. When there's no one to ask, carry on, and mark each dependent candidate "assumed" with what would confirm it.

## 5. Generate the candidates

For each cluster, consider each operation: **delete** it, **reduce** it to a subset, **merge** overlapping things, **constrain** it so a combination can't happen, **replace** it with something native, **redefine** the rule behind it, **relocate** it (only if total cost falls), **standardize** on one convention or default, **sunset** it with a date, **freeze** it (no new callers, no new features), or **leave it alone** because removal costs more than it saves.

For each candidate, trace the **cascade**: the queries, joins, scopes, validations, serializers, factories, tests, screens, API variants, docs, settings, jobs, alerts and runbooks that go with it. Count the downstream work removed, not the lines changed. Then weigh it: value lost and for whom, how often it's used, contracts and data at stake, migration effort, reversibility, and your confidence. Rate leverage High, Medium or Low. Don't invent numbers.

## 6. The 10% trade

Name the small share of functionality whose removal would shrink the problem most, even though someone would lose something. Say exactly what goes, who loses what, and what disappears with it. It's a trade for the product owner to accept or refuse, so make the loss as concrete as the gain.

## 7. Three levels, then ten times smaller

- **Conservative:** simpler, with the same product contract.
- **Aggressive:** significant behavior or architecture removed or merged.
- **Radical:** a rule or the product boundary changed, so a whole category of complexity can't exist.

Then ask: **what are we not considering that could make this problem ten times smaller?** Try changing the business rule, the workflow, the domain boundary or the product promise, not just the technology. Write down the best answer even if you don't recommend it.

## 8. Recommend a target and a migration

Describe the smallest viable system: what's gone, merged and constrained; what stays; what data is kept, converted or dropped; which contracts change; and any new work for customers or operations (if there is some, check it against avoid-complexity-displacement).

Then the migration: expand, migrate, contract for schema changes; backfills with checks; a compatibility window with a sunset date where callers exist; rollback; who to tell. Don't build migration machinery a one-time change doesn't need.

End with how to verify it: before-and-after counts that matter for this scope (tables, columns, states, joins in the main queries, classes, settings, test cases, services, steps in a routine change). Fewer lines alone proves nothing.

## The report

Use [references/report.md](references/report.md). For a narrow question (one table, one feature) answer in chat with the same sections, briefly. For anything larger, write `.dashworthy/simplify/<YYYY-MM-DD>-<slug>.md` and give a summary in chat: the top candidates with their cascades, the 10% trade, and the recommended level. The file is a decision record, so it isn't gitignored. If the user asks to keep it in chat, keep it in chat. However short the chat version is, it always keeps four things: the candidates with their cascades, the 10% trade, the three levels (a row each is enough) and the ten-times-smaller answer. Shorten everything else first.

## Red flags

| Thought | Reality |
|---|---|
| "Let me clean up this code." | Cleaning keeps it. First ask whether it can go. |
| "This query is slow, so I'll optimize it." | Trace it to the cause. The schema or a rule usually made it complicated. |
| "Nobody uses it, so delete it." | Show the evidence, or mark it assumed. Rare isn't worthless. |
| "The dev database has no rows for it." | A seed isn't production. Say where the data came from. |
| "Customers can do it by hand instead." | That's displacement. Count their work too. |
| "I'll add an abstraction to organize the simplification." | The target has fewer concepts, not new ones. |
| "Removing this saves 400 lines." | Count the cascade: tests, queries, screens, docs, settings, support. |
| "I'll just delete it while I'm here." | Report-only. The user decides what goes. |
| "We can't break compatibility." | Find out who relies on it, and whether a date and a migration would end it. |

## References

- [references/attack-vectors.md](references/attack-vectors.md): where complexity hides, with the read-only queries that let the data vote and what usually goes with each removal.
- [references/report.md](references/report.md): the report's sections.
- [principles/](../../principles/README.md): the shared principles, one file each.
