# One owner per behavior

> Each rule lives in one place. Merge real duplicates into that owner and delete the copies. Don't abstract over code that only looks alike.

## Why

When the same rule lives in two places, the copies drift apart. A fix lands in one and not the other, and every change costs twice. The worst cases aren't copied lines. They're rules rebuilt independently in different places: validation, state transitions, authorization, query filters, money and date handling. But an abstraction that merges code which merely looks alike is worse than the duplication. It couples things that should change separately, and it adds indirection and vocabulary for nothing.

## Ask

- Do these places mean the same thing? Compare behavior, not text. Different syntax can encode one rule, and similar syntax can encode two different ones.
- Must they change together? If the rule changed tomorrow, would every copy have to change?
- Who should own it? Look for an existing class, module, component or package first, then a focused new one. Extract a reusable package only when reuse across projects is real and stable.
- Can the duplicate paths simply be merged, with no new abstraction?
- Does the owner lack something this caller needs, such as a variant, an export or behavior in a new context? Change the owner. Don't redraw or re-implement it locally, or later fixes to the owner will miss your copy.
- Is a new owner justified? It is when two places need the behavior now, or when it's hard to get right (focus, keyboard, positioning, concurrency, money), even with one user. Otherwise keep it local.
- Once it's merged, what can be deleted? That includes the old copies, their tests of copied logic, and any alias or wrapper kept "for compatibility".

## Where to look

Rules:

- validation repeated across a request, a model and a form;
- status checks rebuilt in a policy, a controller and a component;
- the same query filter written in several places;
- copy-pasted fixes and near-identical conditionals.

Pass-through layers:

- interfaces with one implementation;
- strategy or plugin systems with one strategy;
- base classes with one child;
- services that pass straight through to the ORM;
- near-identical screens, endpoints or jobs.

## Guardrail

- Keep separate what really is separate: different domain rules, owners, lifecycles, security boundaries, or reasons to change.
- Code that looks alike by coincidence isn't duplication.
- Don't build a generic framework, registry or configuration layer to hide a little duplication.
- A one-off that may be shared later should be built with parts named by role and data passed in, so lifting it out is cheap when the second use arrives.
- Keep public APIs, stored formats and observable behavior the same unless you've traced who depends on them.
- When a copy you'd keep separate looks like a duplicate, write down the evidence for keeping it; similarity alone decides nothing.

## Done well

Each rule has one owner that every caller uses. The old copies are deleted, not wrapped, and tests prove the behavior didn't change. No new abstraction was introduced just to organize the change.
