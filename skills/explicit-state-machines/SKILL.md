---
name: explicit-state-machines
description: Find the implicit state machines in an app, in any language or framework, and make each one explicit, so that every change improves the user experience (UX), the developer experience (DX) and the agent experience (AX) together without breaking behaviour. Implicit state machines include status columns, nullable timestamps that mark a stage, booleans that together make a mode, states compared as strings, loading, saving and error flags in the UI, editor and canvas modes, and lifecycles for jobs, locks and webhooks. Use this skill whenever the user asks to audit, find, untangle or refactor states, statuses, lifecycles, workflows, modes, stages or flags; mentions "state machine", "impossible states", "status logic" or a bug that "can't happen"; or adds or changes a status, a lifecycle step, a mode or a set of loading and error flags, even if they never say "state machine".
---

# Explicit state machines

A state machine is *implicit* when something has a fixed set of modes and only some moves between them are allowed, but those modes, moves and rules are not written down in one place. Instead they sit in `if` chains, nullable columns, pairs of booleans and string comparisons in five different files. They cause bugs users see: a button that does nothing, a record that is "retired" and "editable" at once, a spinner that never stops. Developers have to read every file to learn a rule. Agents copy the one `if` they found and miss the other four.

The job is to find them all, and then to make each one that is a real machine explicit, keeping the app's behaviour the same. The one exception is closing off states that should never have been possible, and every such change is reported.

## The three-way test

Judge every decision in this work against all three experiences. A change goes in only if it improves at least one of them and makes none of them worse. If no option passes, leave the code as it is and say why in the report.

- **UX**: Users only see the actions that are valid right now. Every state has a visible name: a label, a colour, a loading, empty or error view. When a move is refused, the message says what state the thing is in and why the move can't happen. Every state that isn't final has a way forward or a way out. The screen never shows an impossible combination, even for a moment.
- **DX**: The states and the moves between them can be read in one place. When someone adds a state, the code fails to type-check or a test fails everywhere the new state must be handled. Transitions are named with domain verbs (`retire`, `publish`, `abandon`), not `setStatus`. A refusal names the from-state and the to-state.
- **AX**: An agent can find the machine by searching for the column or prop name and lands on one file. The transition table is data, not control flow, so it can be read without tracing branches. The tests are tables, so a failure names the exact transition that broke. The server tells clients which moves are allowed, so an agent using the UI or the API never has to guess the rules.

When the three pull in different directions, prefer the user first, then the smallest change that still passes the test. A clever abstraction that only DX benefits from usually fails AX, because it puts one more step between the column and its rules.

## What "without breaking anything" means

1. **Pin current behaviour before you change it.** For each machine, first write tests for what the code does now: which moves succeed, which are refused, and what the user sees. Run them green against the old code. These tests then prove the refactor kept the behaviour the same.
2. **Keep stored values.** Enum backing values must equal the strings already in the database, event payloads, URLs, API responses and frontend types. Renaming a stored value needs a data migration, and that needs the user's approval.
3. **Keep behaviour by default.** The inventory will find moves the code allows that are clearly bugs, such as finishing a run that was already abandoned, or retiring something that is already retired. Close a move only if no code path, test or user flow depends on it and the state it produces makes no sense. List every move you close as a behaviour change in the report. If the user would notice the change, ask first.
4. **Add no new dependencies without approval.** That includes state machine libraries. The language's own enums, union types or constants cover almost every case. If a package would clearly help, propose it and wait. If the app already uses one, use it.
5. **Extend what exists.** If the app already has a shared status helper, a status-history table or a guard pattern, build on it. Don't start a second, parallel system. Follow the conventions and naming used in nearby files, and the project's own instructions (CLAUDE.md, AGENTS.md, rules files).
6. **Do one machine at a time.** Finish one machine, run its tests, the formatter and the type checks, and only then start the next. If a run of the whole suite shows a failure that wasn't there before, fix it or revert that machine before going on.

## Process

### 0. Learn the stack and the house style

Don't assume a stack. Read the dependency manifests (`composer.json`, `package.json`, `Gemfile`, `pyproject.toml`, `go.mod` and the like) and the project's instructions. Then note four things:

- the languages and frameworks on each side;
- how state is stored (an ORM, raw SQL, a document store, client stores);
- the commands that run the tests, the formatter, static analysis and the type checks (look for wrappers such as container scripts, Make targets and package scripts, and use them);
- the patterns the app already uses for statuses, such as enums with labels, history tables, shared guard helpers, action or service classes, and the way permissions reach the UI.

Check whether the project has its own skills for the areas you will touch, such as tests, the frontend framework or the backend architecture, and load them as you reach each area.

### 1. Inventory: find every candidate

Read [references/detection.md](references/detection.md) for the signals to look for and the commands to search with. Cover the backend (models, migrations, actions, jobs, policies, validation, events), the frontend (components, hooks, pages, types) and the integrations (webhooks, external system states, locks, anything that depends on time).

The app is probably large and has a lot of these. If you can start subagents, split the search by area: one per backend domain or module, one for the frontend and one for jobs and integrations. Give each one detection.md and the row format below, and tell it to return rows only, without suggesting fixes. Then merge the rows and remove duplicates yourself. The same machine often shows up on both sides, for example a status column on the server and the client type that mirrors it. That is one machine with two ends.

Write one row per candidate:

| Field | What to record |
| --- | --- |
| Machine | A domain name ("run lifecycle", "flow lock", "builder save state") |
| Lives in | The column, prop or variable that holds the state, or the several fields it is worked out from |
| States | Every value, including the ones that are only implied (`null` often means a state) |
| Writes | Every place that sets it, with file:line |
| Reads | Every place that branches on it, with file:line |
| Moves | Every from→to pair the code allows, and who or what triggers it (user, job, webhook, clock) |
| Guards | What stops a bad move today, if anything |
| Gaps | Impossible states that can be reached, unguarded writes, rules repeated in several places, UI that shows invalid actions, states with no UI, races |

### 2. Classify: is it really a machine?

Not every enum is a state machine. Putting a transition table on a classification only adds noise, which makes DX and AX worse.

- **Classification**: a kind, provider or category that never changes, or that can change to any value with no consequences. Leave it as it is and record it as "not a machine".
- **Free toggle**: two states, either move allowed, no side effects. Do only light work here: refuse a change to the state it already has, cast it to an enum, and expose a label.
- **Machine**: some moves are forbidden, some moves have side effects, or some states are final. Make it fully explicit.
- **Hidden machine**: no single field holds the state. It is worked out from nullable timestamps, combined booleans, or the presence of related rows. These are the most valuable to fix and the riskiest. Usually you start with a derived accessor and change no stored data.

### 3. Rank, share, then work

Order the machines by how much harm they do to users now. Then order by how scattered the rules are. When two are equal, do the lower-risk one first. Share the ranked inventory with the user as a short table so they can see the whole picture. Then work through it in order without waiting for a reply, unless the user asked you to stop after the inventory. Stop and ask only for things that need approval: data migrations, new dependencies, new top-level directories, and behaviour changes users would notice.

### 4. Make each machine explicit

Each explicit machine has the same parts, whatever the stack:

- **States**: a single named type, such as a backed enum or a union of literals, that every layer uses. No layer has its own copy written as raw strings.
- **Transitions as data**: in the same file as the states, list the allowed next states for each state, or list the named transitions. Final states list none. Make the code exhaustive (a match or switch that the compiler or type checker checks for completeness) so that a new state can't be added without saying where it may go.
- **One guard**: every write of the state goes through one function that checks the move and refuses with a message naming the from-state, the to-state and the reason, in words a user would understand. Search for direct writes and send each one through the guard.
- **Predicates on the type**: questions such as `hasEnded()`, `isOpen()` or `isEditable()` live on the state type. Call sites don't rebuild them by checking lists of states.
- **Concurrency**: read the current state under a lock, or with a compare-and-set, inside the same transaction as the write. Two requests can race, and the guard is only as good as the read it checks.
- **History**: if the app records state changes for this kind of record, keep recording them through the guard.
- **Exposure**: the server sends the state, its label, and the moves the current user is allowed to make now (the state combined with their permissions). The UI only shows those moves and never works the rules out again. This one step does the most for UX and AX.
- **UI state**: a component's modes become one tagged union, moved only by named events. Don't wrap state that a library already manages, such as a form library's submitting flag and errors, in a second machine. Read from the library's state instead.
- **Tests**: one table-driven test of the transitions, with one row per state listing the states it may move to. Add a feature test for each write path, showing that a forbidden move is refused and leaves the state unchanged.

For concrete shapes, read [references/patterns.md](references/patterns.md). It gives each part in pseudocode, with notes on choosing the closest idiom in your language.

Write docblocks and comments in the voice of the files around them. The code, its docblocks and its tests are the documentation. Don't create separate documentation files unless the user asks for them.

### 5. Verify

For each machine, run the tests that pin its old behaviour, the new transition tests, the formatter, the static analysis and type checks, and the frontend build or lint when the frontend changed. Once all the machines are done, run the full test suite. Don't report a machine as done until its checks pass. If a check could not run, say so.

### 6. Report

End with this structure:

1. **Inventory**: every candidate found, including the ones left alone, with the class and the reason for each.
2. **Made explicit**: for each machine, what changed (files), plus one line each on how it improves UX, DX and AX.
3. **Behaviour changes**: every move that was closed, why it was safe to close, and what a user would now see instead.
4. **Needs your decision**: the items waiting for approval, each with a recommendation.
5. **Verification**: the commands you ran and their results, including any failures.
