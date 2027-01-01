# Change only what's yours

> Write only inside the scope you were given, and only to records you created. Report what else you find; don't fix it.

## Why

A task that quietly fixes three other things is harder to review, harder to revert and easier to get wrong, because nobody agreed to those changes. A shared database or canvas is usually someone else's, so touching data you didn't create breaks other people's work. A finding outside the scope is valuable as a report. As an unasked-for change, it's a liability.

## Ask

- Is this file, record or system inside what I was asked to change?
- Did I create this record, or did the user name it as fair game?
- Is this upgrade, reformat, rename or cleanup part of the task, or just nearby?
- Did the project end the way it started, apart from the intended change? Compare a baseline taken at the start with the state at the end.
- Where does this out-of-scope finding go: a follow-up card, an open question, or a line in the report?

## Where to look

- Formatters and fixers that write.
- `npm install` that changes the lockfile.
- Dependency upgrades done in passing.
- Test data left behind.
- Edits to related plans or canvases.
- Bugs found in the middle of something else.
- Refactors of code the change only reads.

## Guardrail

Scope can grow, but only by asking. When a fix truly needs a change outside the scope, such as a shared component, say so and get agreement first. Leaving a known, dangerous problem unmentioned isn't respecting scope; report it at the top.

## Done well

The diff holds only the agreed change. Records you created are cleaned up or labelled. Everything else you found is listed for someone to decide on.
