---
name: interview
description: Grill the user relentlessly about a feature, ticket, plan or idea until both sides share one understanding, using Matt Pocock's grilling method. Maps the subject as a design tree, asks it in rounds (each round is every question whose prerequisites are settled, numbered, with a recommended answer), looks facts up in the code instead of asking, argues for less (every recommendation is the smallest answer that delivers the outcome), and stops only when the frontier is empty and the user confirms. For a feature, everything is recorded on the Discovery part of the plan template, a markdown file, with the codebase map, gaps with file:line, process flows, decision tree, grilling log, decisions and the gate that to-spec and to-stories wait on. Use when asked to grill, interview, pressure-test, flesh out or scope a ticket or idea, find the gaps in a feature's logic, draw its flows, or start planning a feature. Not for plain factual questions, one-line changes or bugs with one obvious fix.
argument-hint: "<feature, ticket or idea to grill>"
---

# Interview

If this was started as a command with no topic, ask for one in a single question before starting.

Say this first: `Using the interview skill to grill you on <topic>, recorded in <plan file path>.`

The grilling method is Matt Pocock's `grilling` skill (github.com/mattpocock/skills, MIT). This skill adds the record: Discovery, from the plan template, which `to-spec` and `to-stories` build on.

## What this guarantees

At the end of an interview:

- Every branch of the design tree has been visited, and nothing is left silently assumed.
- Every fact came from the code or the environment. Every decision came from the user.
- For a feature: every gap it hits in today's code has file:line evidence, including gaps the ask didn't mention. A process flow exists for each question the ticket raises.
- The outcome was written down before the features, and every recommendation was the smallest answer that delivers it. Anything bigger said what it buys.
- The record shows what was asked, each round of questions with the user's answers, what was decided and why.
- The gate is passed only when the user says the understanding is shared. Nothing after Discovery gets built before that.

## Skip it when

The question is factual ("what's the difference between X and Y") or the change raises no open questions (a new column, a label, a bug with one obvious fix). Answer it, or say in one line that it needs no interview and go to the build. When unsure, it isn't trivial, so run it.

## The grilling

Interview the user relentlessly until you reach a shared understanding.

**The design tree.** Map the subject as decisions with the decisions that hang off them. The **frontier** is every decision whose prerequisites are already settled: the questions you can ask now without guessing at answers you haven't heard yet.

**Rounds.** Ask the whole frontier in one round, then wait for the answers. Never put two questions in one round when one depends on the other; the dependent one belongs to a later round. Each answer reshapes the tree: recompute the frontier and ask the next round. A typical session is many questions in few rounds.

**The round format.** Number each question across the whole session (Q1, Q2 … never restarting) so the user can answer a round by number ("1 yes, 2 the second option, 3 no, because…"):

```
❓ **Q1** - **<question title>**: <question body; can be several paragraphs, including the choices>

➡️ <your recommended answer, with its reason>

---

❓ **Q2** - **<question title>**: <question body>

➡️ <your recommended answer, with its reason>
```

- Word each question so "yes" accepts your recommendation.
- Make an abstract question concrete with a short scenario: named people, real values.
- Give every recommendation its reason on the same line: what it buys, avoids or protects. "Reuse what you already have" alone has no reason; "Reuse what you already have, so there's no new bill or login to manage" does.
- Form a recommendation you believe before writing the question. If you truly have none, say so and recommend the lowest-regret option.
- If the user's own instructions ask for one question at a time, ask one per round. Everything else stays the same.

**Facts are yours; decisions are theirs.** When a frontier question needs a fact from the code, the database or any tool, find it yourself. For anything more than a quick lookup, dispatch a sub-agent with a fresh context window. Never ask the user something you could look up. Every decision goes to the user, and you wait for it. Answering your own decision question breaks the interview, even when the answer looks obvious.

**Some questions can't be talked through.** "How should this feel?" or "one long form or three pages?" need something to react to. Stop grilling that branch, mark it OPEN, suggest a throwaway prototype, and come back when the user has seen it.

**Argue for less.** Every recommendation is the smallest answer that still delivers the outcome; a bigger option says what it buys ([default to less](../../principles/default-to-less.md)). For a feature, work through [references/less.md](references/less.md) before the first round:

- state the outcome;
- sort every item in the ask. Put each proposed solution to the user as its own question whose body names the problem it would answer and asks whether anyone has seen that problem ("Has anyone seen it happen? How often?"), with a recommendation to defer it or try the cheaper answer first. Put each inferred item with a recommendation to leave it out;
- ask the 10% trade;
- offer a radical alternative and the best "ten times smaller" answer;
- at a decision that's hard to undo, compare minimal, practical and flexible options by what each commits the team to.

These join the frontier like any other question. Less is your recommendation, never your decision.

**The user owns the scope.** Nodding along for forty questions produces the agent's plan, not theirs. Invite pushback. Treat "I don't know" as a real answer: it becomes an O entry (an open question), not a guess. When the scope drifts, say so. When a session runs very long, the scope is probably too big: offer to split it and grill the pieces.

**Hunt blindspots.** The interview beats the user thinking alone only if it raises what they didn't. For a feature, run it against [references/standards.md](references/standards.md). For any topic, sweep the dimensions that carry weight here: scope and non-goals, who it's for, how success is measured, constraints, failure modes, assumptions, the simpler alternative, second-order effects. Each blindspot becomes a new branch in the tree. Name it when you ask: "You haven't mentioned what happens to invoices already sent."

**Done** means the frontier is empty and the user has confirmed the understanding is shared. Don't act on it before they confirm.

## The record

The record is a markdown file copied from this skill's template, [assets/plan-template.md](assets/plan-template.md).

The record lives in the project at `.dashworthy/plan/<YYYY-MM-DD>-<feature-slug>/`, where the date is the day the interview starts. Use the location the project's instructions name instead, if they name one. If `.dashworthy/.gitignore` is missing, create it with the content below. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
document/
shakedown/*/
!shakedown/features/
```

Copy `plan-template.md` to `plan.md` in that folder. Keep its headings and order; flows and the decision tree are mermaid code blocks.

The record holds only **Discovery**. For a topic with no code behind it, delete Gaps, Process flows and the Behaviour matrix, and keep the Overview, the decision tree and log, Decisions and the gate.

Layout, entry templates and states are in [references/discovery-layout.md](references/discovery-layout.md).

## Workflow

Copy this checklist into your task list and tick it off. Interviews span dozens of turns, and an untracked step gets skipped.

- [ ] 1. Orient: record created from the template, related plans read, codebase map (and the backlog's planned work, when there's a backlog) running in the background
- [ ] 2. Overview filled from the ticket: the outcome first, and the ask sorted ([references/less.md](references/less.md))
- [ ] 3. Gaps and flows drawn from the map, checked against the standards
- [ ] 4. The design tree drawn; grilling in rounds until the frontier is empty
- [ ] 5. Every gap, decision and flow agreed or removed
- [ ] 6. Gate passed: the user confirms a shared understanding; hand off to `to-spec` and `to-stories`

### 1. Orient

- **Related plans:** read the other plans in `.dashworthy/plan/`. Build on their deferred or "Later" items instead of re-asking them, and copy their style so the set reads as one system.
- **Planned work:** if the user or the project's instructions name a backlog (an issue list, a board, a file), the codebase map's brief includes it, so the agent also finds the open items that touch this area. If none is named, ask where the backlog is in the first round, with "none" as an answer, and add it to the map's brief if one is given. Never guess a tracker. Each planned item the map finds goes under Planned work nearby in the Overview, and becomes a frontier question: does this change block it, overlap it, or change because of it? Recommend not building for it, only not blocking it ([don't block planned work](../../principles/dont-block-planned-work.md)).
- **Codebase map:** launch a background agent with the brief in [references/codebase-map.md](references/codebase-map.md). Fill the Overview while it runs, but hold the gaps, flows and first round until it reports. Questions asked before the map encode guesses about today's behaviour, and the user ends up answering the guesses.

### 2–3. Overview, gaps and flows

- **Every gap has evidence:** today's behaviour with file:line, and a disconfirming check (is it handled somewhere else?) before it goes up. A wrong gap costs a round and makes the user doubt the rest.
- **Call out the gaps the ask didn't cover** in the reply. They're why this beats the user thinking alone.
- **F0 is the shared rule** every other flow calls. Draw it first.

### 4. Grill

Draw the design tree in section 4, then ask the frontier. After each round:

1. Write every answer to the record straight away: the round in the grilling log, the user's words verbatim, and every entry, flow box and matrix cell it touches. A session can end at any turn.
2. Relabel the tree's nodes: settled, OPEN, in this round, or waits on an earlier answer.
3. Reply with the template in [references/review-loop.md](references/review-loop.md): what changed, the status table, then the next round.

Gap and flow reviews are questions too. They join the frontier like any other decision.

### 5–6. The gate

The gate at the top of Discovery lists the exit criteria. When the frontier is empty, walk the boxes. Then ask the user to confirm the understanding is shared and the flows are agreed, and say what their answer does: their words go in the gate's "Gate passed" line, and only then does `to-spec` start. Record their words in the gate's "Gate passed" line and hand off: "Discovery is agreed. Run `/dashworthy:to-spec` to write the spec for the people it affects, then `/dashworthy:to-stories` to turn it into user stories."

When the user asks to skip ahead before the gate, answer with the list of items not yet agreed, not a verdict. If they still want to go on, that's their call: mark the skipped items OPEN, and `to-spec` and `to-stories` label anything built on them as provisional.

## Resuming

Open the record: the path given, else the newest `.dashworthy/plan/*-<feature-slug>/` folder. Rebuild the tree from the grilling log and the state words on each entry. Settled decisions are locked context: build on them and never re-ask them. Recompute the frontier from the open and grey nodes, and ask that as the next round. If the files the gaps cite have changed since the record was written, re-check those gaps first.

## What this does not do

- Write the spec, the stories, the data, the screens or code. That's `to-spec`, `to-stories`, `to-data`, `to-mockups` and the project's implementation workflow.
- Answer its own decision questions, even obvious ones.
- Fix bugs it finds. Those become follow-up (FU) entries.
- Edit related plans.

## Red flags

| Thought | Reality |
|---|---|
| "I'll ask everything now and sort it out later." | A question that depends on an unheard answer is a guess. It waits for a later round. |
| "This one's obvious; I'll decide it and move on." | Decisions are the user's. Recommend it and ask. |
| "Quicker to ask them where the code lives." | Facts are yours. Look it up or send a sub-agent. |
| "The map is slow; I'll start asking now." | Questions drawn from guesses get answered as if they were facts. Wait. |
| "They've agreed to everything, so we're done." | No pushback means they may be nodding along. Ask what they'd change, and check the frontier is really empty. |
| "The frontier is empty, so I'll start the plan." | The gate needs the user's confirmation, in their words. |
| "Let's keep talking about how the screen should feel." | That can't be talked through. Mark it OPEN and prototype it. |
| "I'll write up these answers at the end." | Write each one now, everywhere it applies. |
| "Renumbering after a removal can wait." | Delete, renumber, fix every reference, then report a Was → Now table. |
| "They asked for it, so it's in scope." | A requested feature is often one way to reach the outcome. Ask what it's for, and recommend the smaller way. |
| "The deposit will stop no-shows." | Has anyone counted the no-shows? A proposed solution waits for its problem. Recommend the cheaper answer first. |
| "We'll need it eventually." | Recommend leaving it out, and name what would bring it back. |
| "A second currency is planned, so I'll design for it now." | Planned isn't built. Recommend not blocking it, and ask; don't build for it. |
| "I'll recommend the full version to be safe." | Recommend the smallest answer that delivers the outcome. The bigger one stays in the question, with what it buys. |
| "Smaller is always better." | Not when it cuts a legal, security or accessibility need, or moves the work onto customers. Name the loss. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): the grilling rests on it: look facts up, put every decision to the user and wait.
- [Default to less](../../principles/default-to-less.md): every recommendation is the smallest answer that delivers the outcome.
- [Interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md) and [question requirements](../../principles/question-requirements.md): sort the ask. The user owns the scope; say when it drifts.
- [Minimum viable functionality](../../principles/minimum-viable-functionality.md): the 10% trade, asked as a question.
- [Existing capability wins](../../principles/existing-capability-wins.md): reuse an existing entity, screen or service before recommending a new one.
- [Don't block planned work](../../principles/dont-block-planned-work.md): the backlog's planned items in this area become questions, answered by not blocking them rather than by building for them.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md): compare options by what they commit the team to at decisions that are hard to undo; settle the rest quickly.
- [Preserve customer value](../../principles/preserve-customer-value.md) and [avoid complexity displacement](../../principles/avoid-complexity-displacement.md): the guardrails on arguing for less.
- [Claims need evidence](../../principles/claims-need-evidence.md): every gap has file:line and a check for whether it is handled somewhere else.
- [Make it concrete](../../principles/make-it-concrete.md): abstract questions become short scenarios with named people and real values.
- [Verify the real thing](../../principles/verify-the-real-thing.md): say the plan file is saved only after saving it, and re-check cited gaps when their files have changed.
- [Change only what's yours](../../principles/change-only-whats-yours.md): bugs found become follow-up entries, and related plans stay read-only.
- [Follow the house conventions](../../principles/follow-house-conventions.md): keep the template's headings and copy the style of related plans.

## References

- [references/discovery-layout.md](references/discovery-layout.md): the Discovery sections, the gate, the decision tree and grilling log, entry templates and states, removing a topic.
- [references/review-loop.md](references/review-loop.md): handling a round of answers, the reply template, proposals, confusion.
- [references/standards.md](references/standards.md): the standards every feature is checked against.
- [references/less.md](references/less.md): arguing for less: the outcome, sorting the ask, the 10% trade, a radical alternative, options at one-way doors, and where complexity gets designed in.
- [references/codebase-map.md](references/codebase-map.md): the background agent's brief and the evidence rules for gaps.
