---
name: grooming-backlog
description: Groom a backlog the user points at (an issue list, a label, milestone or search, a board, an exported file) by checking every item against the current code, history and the other items. Proposes which to close, each with a reason from a fixed set (done, duplicate, superseded, obsolete, can't reproduce, no demand, won't do), a one-sentence justification and evidence a reader can open. Keeps what's still relevant, with what shows it, and turns a verdict that needs a fact only a person knows into one question for them. Closes only what the user approves, with a comment on each. Never closes an item for being old. Use when asked to groom, triage, clean up, prune or review a backlog or issue list, find stale, done or duplicate tickets, or "what can we close", even if they never say "grooming". For one new bug report, triage it instead.
argument-hint: "<the backlog: a URL, label, milestone, search, board or file>"
---

# Grooming the backlog

Say this first: `Using the grooming-backlog skill on <what the user pointed at>. Nothing is closed until you approve it.`

The questions for every item: **if this closed today, would anyone lose something they still need?**

## What this guarantees

- Every item gets one verdict: Close, Keep or Ask.
- Every proposed closure names one reason from the set in step 4, a one-sentence justification, and evidence a reader can open: a file and line, a commit, a PR, another item, a run.
- No item is closed for its age, its inactivity or a label alone.
- Only approved items are closed, each with a comment first.
- Nothing else in the backlog changes: no relabelling, reprioritising or reassigning.

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open a principle when a decision turns on it.

- [Age is not evidence](../../principles/age-is-not-evidence.md): a closure names what changed, never how long the item waited.
- [An open item is a promise](../../principles/an-open-item-is-a-promise.md): keep an item open only while the team would still do it, and close it with a reason the reporter can read.
- [Claims need evidence](../../principles/claims-need-evidence.md) and [verify the real thing](../../principles/verify-the-real-thing.md): "done" and "can't reproduce" are checked in the code or a run, not read off the ticket.
- [Question requirements](../../principles/question-requirements.md) and [interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md): state each item's outcome from its own words; don't supply one it never had.
- [Deletion first](../../principles/deletion-first.md): ask whether an item can go before improving it.
- [One owner per behavior](../../principles/one-owner-per-behavior.md): duplicates merge into the item with the most context.
- [Preserve customer value](../../principles/preserve-customer-value.md): the guardrail. A shorter backlog isn't the goal.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): check what the code and history can answer; ask people only what only they know.
- [Make it concrete](../../principles/make-it-concrete.md): justifications name the real file, commit and item.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md) and [change only what's yours](../../principles/change-only-whats-yours.md): a closure can be reopened, but a reporter who is ignored stops reporting. Comment first, and touch nothing you weren't asked to.

## 1. Read the backlog

The user points at it. Read it with whatever reaches it: `gh issue list` for a GitHub repo, label, milestone or search; the connector for Jira, Linear or another tracker; the file for an export. Don't guess a tracker the user didn't name. If nothing in the session can close items there, say so now: you'll propose, and the user applies.

For each item, read the title, body, every comment, labels, assignee, dates, reactions, and the items and PRs it links to. Say how many items there are. Above 25, work in batches of 25, oldest first, with a stop after each.

## 2. State the outcome

Write one line per item: who gets what when it's done, in the item's own words. If you can't state an outcome from the text and comments, that is evidence for No demand or Ask. Don't supply one.

## 3. Check it against now

An item describes the world when it was written. Check it against now, in the code the backlog is about. The commands are in [references/checks.md](references/checks.md).

- **Done?** Search the code, `git log -S` and `-G`, and merged PRs. For a feature you can run cheaply (a CLI, a test, an endpoint), run it.
- **Duplicate?** Search the backlog, open and closed, for the same outcome in other words.
- **Still there?** Does the file, page, endpoint, dependency or integration it names still exist? Find the commit that removed it.
- **Still broken?** For a bug with steps, run them on the current code. A bug you couldn't run isn't "can't reproduce".
- **Ruled out?** A decision record, spec or doc that says the team won't do it.
- **Wanted?** Reactions, duplicates pointing at it, linked customers, recent comments.

## 4. Give each item a verdict

**Close** when one reason below holds and its evidence is verified:

| Reason | Close when | Evidence |
|---|---|---|
| Done | The code or product already does it | The file and line, commit or PR, or the run that shows it |
| Duplicate | Another item has the same outcome | The other item. Keep the one with more context and carry over what only the duplicate had |
| Superseded | A later change or decision replaced the approach it asks for | The commit, PR or decision |
| Obsolete | What it's about no longer exists | The commit that removed it, or the search that shows it's gone |
| Can't reproduce | A bug whose steps now behave correctly | The run, with the commit it ran on |
| No demand | No outcome stated, nobody asked for it since, nothing links to it | The item's silence: no reactions, comments, links or duplicates. Always marked **judgment** |
| Won't do | It conflicts with a recorded decision | The decision |

**Keep** when it's still relevant: say what shows it's still needed (the code still lacks it, the bug still fails, a recent duplicate).

**Ask** when the verdict turns on a fact only a person knows. Write one question and name who to ask: the reporter, the assignee or the product owner.

Guardrails:

- Age, inactivity or a "stale" label is never the reason. An old item that's still true is Keep.
- Security, data loss, legal and accessibility items, and anything a customer reported, close only as Done, Duplicate or Obsolete with verified evidence. Otherwise Keep or Ask.
- An item assigned to someone and updated in the last 30 days is theirs. Close it only as Done or Duplicate, and mention them.

## 5. Stop: approve

Show one table, grouped by verdict with Close first: item (with link), title, verdict, reason, justification, evidence, and verified or judgment. Under it, each Ask's question. Ask for approval with AskUserQuestion: close all proposed, choose, or none; then whether to post the questions.

If the request already approves ("close what you propose", "treat it as approved"), show the table and carry on. With no one to ask and no approval in the request, change nothing and report.

## 6. Apply what's approved

For each closure, comment first, then close with the tracker's closest reason:

> Closing as <reason>: <justification> (<evidence link>). If this is still needed, reopen it and say what's changed.

- **Duplicate:** link the kept item in the comment, and add anything only the duplicate had to the kept item as a comment.
- **Ask:** post the question, mentioning the person it's for.

Read each item back to confirm the change landed.

## The reply

Counts by verdict. Each closed item with its link and reason. The questions posted and who they're for. Kept items in one line each. Anything you couldn't close, and why. For more than 25 items, also write `.dashworthy/backlog/<YYYY-MM-DD>-<slug>.md` with the full table; it's a decision record, so it isn't gitignored.

## Red flags

| Thought | Reality |
|---|---|
| "It's two years old. Close it." | Age is not evidence. What changed? |
| "This looks done." | Show the file, commit or PR, or run it. |
| "It's probably a duplicate." | Link the other item and show the same outcome. |
| "I couldn't reproduce it." | Did you run it? Not run isn't not reproduced. |
| "Nobody's touched it, so there's no demand." | Check reactions, links and duplicates, and mark it judgment. |
| "I'll relabel and reprioritise while I'm here." | Only verdicts and approved changes. Report the rest. |
| "A short 'closing as stale' comment will do." | The comment carries the reason and the evidence, so the reporter can push back. |
| "I'll close these in bulk." | Each item gets its own reason and comment. |

## References

- [references/checks.md](references/checks.md): how to check each reason, with the git, gh and search commands, and how to read and write a tracker through a connector.
- [principles/](../../principles/README.md): the shared principles, one file each.
