---
name: interview
description: Grill the user relentlessly about a feature, ticket, plan or idea until both sides share one understanding, using Matt Pocock's grilling method. Maps the subject as a design tree, asks it in rounds (each round is every question whose prerequisites are settled, numbered, with a recommended answer), looks facts up in the code instead of asking, and stops only when the frontier is empty and the user confirms. For a feature, everything is recorded on the Discovery part of the plan template, in markdown by default or on a tldraw canvas: codebase map, gaps with file:line, process flows, decision tree, grilling log, decisions and the gate that to-plan waits on. Use when asked to grill, interview, pressure-test, flesh out or scope a ticket or idea, find the gaps in a feature's logic, draw its flows, or start planning a feature, even if no canvas is mentioned. Not for plain factual questions, one-line changes or bugs with one obvious fix.
argument-hint: "[-markdown | -tldraw] <feature, ticket or idea to grill>"
---

# Interview

If this was started as a command with no topic, ask for one in a single question before starting.

Say this first: `Using the interview skill to grill you on <topic>, recorded in <canvas or markdown path>.`

The grilling method is Matt Pocock's `grilling` skill (github.com/mattpocock/skills, MIT). This skill adds the record: the Discovery part of the plan template, which `to-plan` builds on.

## What this guarantees

At the end of an interview:

- Every branch of the design tree has been visited, and nothing is left silently assumed.
- Every fact came from the code or the environment. Every decision came from the user.
- For a feature: every gap it hits in today's code has file:line evidence, including gaps the ask didn't mention. A process flow exists for each question the ticket raises.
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
- Form a recommendation you believe before writing the question. If you truly have none, say so and recommend the lowest-regret option.
- If the user's own instructions ask for one question at a time, ask one per round. Everything else stays the same.

**Facts are yours; decisions are theirs.** When a frontier question needs a fact from the code, the database or any tool, find it yourself. For anything more than a quick lookup, dispatch a sub-agent with a fresh context window. Never ask the user something you could look up. Every decision goes to the user, and you wait for it. Answering your own decision question breaks the interview, even when the answer looks obvious.

**Some questions can't be talked through.** "How should this feel?" or "one long form or three pages?" need something to react to. Stop grilling that branch, mark it OPEN, suggest a throwaway prototype, and come back when the user has seen it.

**The user owns the scope.** Nodding along for forty questions produces the agent's plan, not theirs. Invite pushback. Treat "I don't know" as a real answer: it becomes an O card (an open question), not a guess. When the scope drifts, say so. When a session runs very long, the scope is probably too big: offer to split it and grill the pieces.

**Hunt blindspots.** The interview beats the user thinking alone only if it raises what they didn't. For a feature, run it against [references/standards.md](references/standards.md). For any topic, sweep the dimensions that carry weight here: scope and non-goals, who it's for, how success is measured, constraints, failure modes, assumptions, the simpler alternative, second-order effects. Each blindspot becomes a new branch in the tree. Name it when you ask: "You haven't mentioned what happens to invoices already sent."

**Done** means the frontier is empty and the user has confirmed the understanding is shared. Don't act on it before they confirm.

## The record

| Flag | Records Discovery as |
|---|---|
| `-markdown` (default) | A markdown file from `plan-template.md`, in the repo |
| `-tldraw` | A tldraw canvas from `plan-template.tldraw` |

With neither flag, record in markdown, without asking. A flag can also come in plain words ("on a canvas", "in tldraw"). If `-tldraw` is asked for and tldraw Desktop or the `tldraw-offline` skill isn't available, say so and offer markdown instead of switching silently. `to-plan` defaults to markdown too, so pass it `-tldraw` to keep building on the canvas. Both formats start from the plan template in the `to-plan` skill's `assets/` folder (in this plugin, `<this skill's directory>/../to-plan/assets/`).

The record lives in the project at `.dashworthy/plan/<YYYY-MM-DD>-<feature-slug>/`, where the date is the day the interview starts. Use the location the project's instructions name instead, if they name one. If `.dashworthy/.gitignore` is missing, create it with the content below. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
audit/
document/
shakedown/*/
!shakedown/features/
```

- **Canvas:** copy `plan-template.tldraw` to `plan.tldraw` in that folder, then `open "<path>"` and find it in `api.getDocs()` by its `filePath` (every plan is named `plan`, so the name alone is not enough). Don't build it from `/api/docs/create`: the template holds the sections, colours and card styles.
- **Markdown:** copy `plan-template.md` to `plan.md` in that folder.

The interview fills only **Discovery**. Leave the later parts as placeholders for `to-plan`. For a topic with no code behind it, delete Gaps, Process flows and the Behaviour matrix, and keep the Overview, the decision tree and log, Decisions and the gate.

Layout, card templates and card states are in [references/discovery-layout.md](references/discovery-layout.md).

## Working the canvas (tldraw-offline)

Load the `tldraw-offline` skill before the first canvas call. Hand long edits (drawing all the flows, renumbering after a removal) to the `tldraw-offline` subagent with short instructions.

- **Keep the template's house style.** Fill and duplicate the template's cards; a shape made with `createShape` comes out in tldraw's handwritten, unfilled defaults. The properties are in the to-plan skill's [canvas-pages.md](../to-plan/references/canvas-pages.md#house-style).
- **Draw flows and the decision tree with tldraw-offline's mermaid recipe**, never node by node, then run to-plan's `scripts/house-style.js` on what it drew (see [Diagrams](../to-plan/references/canvas-pages.md#diagrams)). Flows get redrawn often here, and hand-placed nodes lose their arrow bindings.
- **End every edit by running to-plan's `scripts/page-check.js`** and fixing everything it lists for the Discovery page under `offStyle` and `lints`, then saving. Placeholders in sections not reached yet are expected until the gate. Say "the page check is clean and the canvas is saved" only when both are true.
- **Screenshot after any layout change**, and fix overflowing cards and overlapping sections before reporting.
- **Related canvases are read-only.** Read them for context and style; edit them only when the user asks.

## Workflow

Copy this checklist into your task list and tick it off. Interviews span dozens of turns, and an untracked step gets skipped.

- [ ] 1. Orient: record created from the template, related plans read, codebase map running in the background
- [ ] 2. Overview filled from the ticket
- [ ] 3. Gaps and flows drawn from the map, checked against the standards
- [ ] 4. The design tree drawn; grilling in rounds until the frontier is empty
- [ ] 5. Every gap, decision and flow agreed or removed
- [ ] 6. Gate passed: the user confirms a shared understanding; hand off to `to-plan`

### 1. Orient

- **Related plans:** read the other plans in `.dashworthy/plan/` (canvases or plan files). Build on their deferred or "Later" items instead of re-asking them, and copy their style so the set reads as one system.
- **Codebase map:** launch a background agent with the brief in [references/codebase-map.md](references/codebase-map.md). Fill the Overview while it runs, but hold the gaps, flows and first round until it reports. Questions asked before the map encode guesses about today's behaviour, and the user ends up answering the guesses.

### 2–3. Overview, gaps and flows

- **Every gap has evidence:** today's behaviour with file:line, and a disconfirming check (is it handled somewhere else?) before it goes up. A wrong gap costs a round and makes the user doubt the rest.
- **Call out the gaps the ask didn't cover** in the reply. They're why this beats the user thinking alone.
- **F0 is the shared rule** every other flow calls. Draw it first.

### 4. Grill

Draw the design tree in section 4, then ask the frontier. After each round:

1. Write every answer to the record straight away: the round in the grilling log, the user's words verbatim, and every card, flow box and matrix cell it touches. A session can end at any turn.
2. Recolour the tree: green for settled, orange for open, blue for the next round, grey for waiting on an earlier answer.
3. Reply with the template in [references/review-loop.md](references/review-loop.md): what changed, the status table, then the next round.

Gap and flow reviews are questions too. They join the frontier like any other decision.

### 5–6. The gate

The gate card at the top of Discovery lists the exit criteria. When the frontier is empty, walk the boxes. Then ask the user to confirm the understanding is shared and the flows are agreed. Record their words in the gate's "Gate passed" line and hand off: "Discovery is agreed. Run `to-plan` to build the plan."

When the user asks to skip ahead before the gate, answer with the list of items not yet agreed, not a verdict. If they still want to go on, that's their call: mark the skipped items OPEN, and `to-plan` labels anything built on them as provisional.

## Resuming

Open the record: the path given, else the newest `.dashworthy/plan/*-<feature-slug>/` folder. Rebuild the tree from the grilling log and the card states. Settled decisions are locked context: build on them and never re-ask them. Recompute the frontier from the open and grey nodes, and ask that as the next round. If the files the gaps cite have changed since the record was written, re-check those gaps first.

## What this does not do

- Write the plan, specs, tasks or code. That's `to-plan` and the project's spec workflow.
- Answer its own decision questions, even obvious ones.
- Fix bugs it finds. Those become follow-up cards.
- Edit related canvases or plans.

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

## References

- [references/discovery-layout.md](references/discovery-layout.md): the Discovery sections, the gate, the decision tree and grilling log, card templates and states, removing a topic.
- [references/review-loop.md](references/review-loop.md): handling a round of answers, the reply template, proposals, confusion.
- [references/standards.md](references/standards.md): the standards every feature is checked against.
- [references/codebase-map.md](references/codebase-map.md): the background agent's brief and the evidence rules for gaps.
