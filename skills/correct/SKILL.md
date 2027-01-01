---
name: correct
description: Find the mistakes that keep coming back in a codebase (the same review comment, correction or fix, twice) and make each one impossible to write again. Tries, in order, a change to the architecture so the mistake can't be written, a type or schema constraint, a lint rule or architecture test whose error names the fix, and a behaviour test, and writes an agent rule or doc only for a judgment call. Uses the project's own tools (arch tests, PHPStan, ESLint, TypeScript, database constraints), proves each new check fails on a real past mistake and passes today, and keeps a table in the project's agent file pairing every rule with what enforces it. Use when someone says an agent or the team keeps making the same mistake, wants a review comment to stop recurring, asks to turn the rules in CLAUDE.md or AGENTS.md into checks, asks for an architecture test or lint rule for a convention, or corrects something a second time, even if they never say "lint" or "correct". For a one-off bug, fix the bug instead.
argument-hint: "[the mistake, a PR or a review comment; default: mine the history]"
---

# Correct

Say this first: `Using the correct skill on <the mistake | this repo's history>. Nothing is written until the plan is approved.`

The question: **what would have to be true of this repo for the next person or agent to be unable to make this mistake?**

Assume every contributor is an agent that sees only the files it opened, copies the nearest example and takes the shortest path that passes. It may never open a rule in a doc. It can't miss a check that fails.

## What this guarantees

- Every class cites at least two real instances, by SHA, link or file and line. One instance is a bug, not a class.
- Every class is fixed at the highest level that works, and the reply says why each higher level didn't.
- Every new check has been seen failing on a real past instance and passing on the current code, or against its baseline.
- Every check's error names the fix: the file, class or function to use instead.
- Checks use the project's installed tools and run in the command CI already runs. A new tool only when none installed can express the rule.
- Every rule in the rule table names what enforces it, or says "nothing yet".
- Nothing is written before the plan is approved.

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open a principle when a decision turns on it.

- [Make complexity impossible](../../principles/make-complexity-impossible.md): the ladder. Change the model so the category can't happen before you police it.
- [One owner per behavior](../../principles/one-owner-per-behavior.md), [make state explicit](../../principles/make-state-explicit.md), [reduce the state space](../../principles/reduce-state-space.md) and [layer from primitive to page](../../principles/layer-primitive-to-page.md): what a level 1 or level 2 fix looks like.
- [Existing capability wins](../../principles/existing-capability-wins.md) and [follow the house conventions](../../principles/follow-house-conventions.md): configure a rule the installed linter already has, then write a custom rule, then add a tool.
- [Default to less](../../principles/default-to-less.md): the smallest check that catches the class. No rule framework, no new config layer.
- [Claims need evidence](../../principles/claims-need-evidence.md): every class cites its instances.
- [Verify the real thing](../../principles/verify-the-real-thing.md): a check counts only once it has been seen failing on the real mistake.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md) and [match care to reversibility](../../principles/match-care-to-reversibility.md): mine the history yourself; stop for approval before writing.
- [Change only what's yours](../../principles/change-only-whats-yours.md): fix the class, not everything near it.

## 1. Find the classes

An **instance** is one time the mistake happened or was caught: a commit that made it, a commit that fixed it, a revert, a review comment, a correction from the user in this conversation, or a rule in an agent file (someone needed it once). A commit that made the mistake and the commit that fixed it are one instance, not two.

With an argument, start from the mistake it names and look for its other instances. If there are none, it's a one-off: fix it and stop, unless the user says it recurs. Their word counts as an instance: cite it.

With no argument, read the last three months or 200 commits, whichever is fewer, using the commands in [references/mining.md](references/mining.md):

- Commits whose message says fix, again, revert, "don't", "instead" or "use X".
- Reverts, and what they undid.
- Review comments on merged PRs, when `gh` is authenticated.
- The agent and contributor files (CLAUDE.md, AGENTS.md, `.cursor/rules`, CONTRIBUTING). Every "always", "never", "must" and "don't" is a rule someone needed.
- Comments that explain a workaround ("don't call this directly", "keep in sync with").

Group the findings by the rule broken, not by the file. A class counts once it has two instances. Rank the classes by how often they happen times what a miss costs. List the one-offs you set aside, so the user can see they were considered.

## 2. Pick the level

For each class, go down the ladder and stop at the first level that works. [references/enforcers.md](references/enforcers.md) has the tools for each stack.

1. **Architecture: the wrong code can't be written.** Give the state one owner and the task one supported way. Hide the internals (private, internal namespace, not exported) so the wrong import fails. Replace a hand-synced list with one source. Delete the old way an agent would copy.
2. **Types and schema: the bad state can't be represented.** An enum, not a string. A value object, not a primitive. A NOT NULL, UNIQUE, foreign key or CHECK constraint. An exhaustive match.
3. **Lint or architecture test: wrong code still compiles, but the build fails.** The error names the fix. If the pattern is already common, ratchet: record what exists as a baseline and fail only on new cases. Fixing the existing ones is a separate change.
4. **Behaviour test: the mistake is in what the code does, not its shape.** Fix or delete any test that still passes when the behaviour breaks.
5. **Agent rule or doc: only for a judgment call no check can settle.** A check that matches wording or guesses at intent is level 5 pretending to be level 3: it fails on good code and passes bad code. Write the rule with one real violation and its fix from the history.

For each class, write down the level chosen and, for each higher level, why it doesn't work.

## 3. Stop: approve the plan

Show one row per class: the class, its instances, the level, the check (tool, file, the error message it will print), how you'll prove it, and anything else that moves. Then the one-offs set aside. Ask for approval with AskUserQuestion, up to four classes per call, with your recommendation first, and ask whether to commit each class.

- A level 1 fix that moves code other people own, or changes a public contract, is proposed here and not written. Hand it to interview to design.
- If the request already approves the plan ("go ahead", "treat it as approved"), show the plan and carry on. With no one to ask and no approval in the request, write nothing and report the plan.

## 4. Write and prove

Work on a branch, not the default branch. Keep each class in its own commit when commits were approved; otherwise leave the changes uncommitted and group the files by class in the reply. For each check:

- **Prove it fails.** Run it against a real past instance: the parent of the commit that fixed it, checked out in a temporary `git worktree` outside the repo with the new check copied in. [references/mining.md](references/mining.md#prove-a-check-fails) has the steps. Keep the failing output. If no past commit holds the mistake (the instance is a review comment that was fixed before merging), reapply the bad lines on a scratch copy instead, and say so.
- **Prove it passes.** Run it on the current code, or against its baseline.
- **Wire it in.** Put it where the command CI already runs (`composer test`, `npm test`, `npm run lint`) will pick it up, so it's the same check locally and in CI. Read the CI config to confirm which command that is.
- **Exceptions.** Use the tool's own suppression, on the line, with a reason, an expiry date and who approved it.
- **Retire the prose.** Remove the doc or agent rule the check replaces, or move it into the rule table.

## 5. Keep the rule table

In the project's agent file (CLAUDE.md, or AGENTS.md if that's the one it uses), keep one section, "Rules and what enforces them", with the columns Rule, Enforced by, Since and Source.

- Add a row for every class fixed at levels 2 to 5. A level 5 row says "nothing yet (judgment call)".
- A level 1 fix needs no row: the code is the rule.
- A rule already in the file that nothing enforces gets a row with "nothing yet". That row is work for the next run.
- When a correction repeats a rule already in the table, that's another instance. Fix it at the highest level in the same change.

## The reply

For each class: its instances, the level by its number and name on the ladder ("3, lint or architecture test"), why each higher level didn't work, the check and its file, its failing output (trimmed to the lines that name the mistake), its passing run, and the commit. Then the rule table as changed. Then the classes found but not fixed and the one-offs set aside, and why.

## Red flags

| Thought | Reality |
|---|---|
| "I'll add it to CLAUDE.md." | Nothing fails when an agent skips it. Go down the ladder first. |
| "It only happened once, but it's bad." | One instance is a bug. Fix it and stop. |
| "I'll write a custom PHPStan rule." | Check the installed rules and an arch test first. |
| "The check passes, so it works." | A check never seen failing proves nothing. Run it on the past mistake. |
| "There are 40 existing violations. I'll fix them all." | Ratchet. Baseline them and fail on new ones. Fixing them is its own change. |
| "The error says 'Forbidden dependency'." | Name the fix: "Controllers query through repositories. Use OrderRepository, not db." |
| "I'll add a linter for this." | Only if no installed tool can express it. |
| "A regex on the wording will catch vague messages." | That's a judgment call. Write the rule with a real before and after. |
| "While I'm here, I'll fix these other smells." | One class per commit. Report the rest. |

## References

- [references/enforcers.md](references/enforcers.md): for each stack, the tool for each level, how to name the fix in its error, and how it ratchets.
- [references/mining.md](references/mining.md): the git and gh commands that find instances, how to group them, and how to prove a check fails on a past commit.
- [principles/](../../principles/README.md): the shared principles, one file each.
