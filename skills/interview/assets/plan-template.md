# ‹Project› ‹feature›

‹YYYY-MM-DD› · ‹ticket id or link› · Every gap cites file:line. An item is marked AGREED when the user agrees it.

> **Using this template.** Replace every ‹…› and delete what does not apply. Keep the numbering and the state words (AGREED, OPEN, ALREADY PLANNED, APPROVED). Discovery keeps the history of the interview.
>
> The interview skill fills **Discovery**. Once the gate is passed, `to-spec` writes `spec.md` beside this file, and `to-stories` writes the stories under `stories/`.

---

# Discovery

## The gate

Nothing is built from Discovery until every box is ticked: the spec and the stories wait. Grill until the frontier is empty, not until the questions feel answered.

- [ ] The decision tree (section 4) has no frontier left: every branch visited, nothing silently assumed.
- [ ] Every gap, decision and flow is AGREED or removed.
- [ ] No OPEN item, unless the user deferred it by name. Anything built on it is marked provisional.
- [ ] Every fact was looked up, not asked. Every question about how something should look or feel was settled with a prototype, not by talking.
- [ ] The user confirmed, in their own words, that the understanding is shared and the flows are agreed.

**Gate passed, ‹Mon D›:** ‹their words›

## 1. Overview

**The ask** (the ticket, verbatim)

> ‹The ticket, quoted. Do not paraphrase it.›

**Ticket questions**

- **T1** ‹A question the ticket raises.› Answered by F1.
- **T2** ‹Another question.› Answered by F2.

**Draft story statements**

- As a ‹role›, I can ‹action›, so ‹outcome›.

**Today** (from the codebase map)

‹What the code does now, in two or three lines.›

- ‹Model, action or page involved› (`‹path:line›`)

**Planned work nearby** (from the backlog, when there is one)

- ‹#item, linked›: ‹what it plans›. ‹Blocked by the obvious design, overlaps this, or changes what this should do›. Settled by ‹D1 or Q4›.

**The proposed shape**

‹One paragraph in the user's terms: what changes, before any decision is made.›

**Context from the user**

> ‹Their use cases or reasoning, verbatim where possible.›

**Words used here**

| Term | Meaning |
|---|---|
| ‹Term› | ‹plain meaning, with an example› |

**Out of scope, for later:** ‹what the user ruled out as a future consideration›. Leave this line out for topics removed outright.

## 2. Gaps

Severity: **blocks the ask** · **needed for correct data** · **can come later**.

### G1 ‹The problem, in today's terms› · blocks the ask

- **Today:** ‹what the code does› (`‹path:line›`)
- **Proposal:** ‹the fix›. Handled by F1, D1.

### G2 ‹The problem, in today's terms› · needed for correct data · AGREED

- **Today:** ‹what the code does› (`‹path:line›`)
- **Proposal:** ‹the fix›. Handled by F2, D2.
- **AGREED, ‹Mon D›:** ‹the answer in one line›

## 3. Process flows

F0 is the shared rule the other flows call. One flow per question, plus the cross-cutting ones. A box that waits on an open item says so in its label.

### F0. ‹The shared rule›

```mermaid
flowchart TD
  A[‹Something happens›] --> B{‹Does the rule hold?›}
  B -->|yes| C[‹Carry on›]
  B -->|no| D[‹Refused, with the reason shown›]
```

**Example:** ‹a case that walks through this flow: concrete values in, what happens at each box, what comes out›.

### F1. ‹T1, in a few words›

```mermaid
flowchart TD
  A[‹Who starts it, and how›] --> B[‹A step›]
  B --> C{‹A question›}
  C -->|yes| D[‹Apply F0›]
  D --> E[‹The outcome›]
  C -->|no| F[‹Waits on O1: OPEN›]
```

**Example:** ‹…›

## 3b. Behaviour matrix

Only when the feature changes existing actions or automations. Rows are the states the data can be in; columns are the actions. Each cell: today → proposed.

| State ↓ Action → | ‹Action 1› | ‹Action 2› | ‹Automation› |
|---|---|---|---|
| ‹State A› | ‹…› → unchanged | ‹…› → **‹…›** | ‹…› → OPEN, see O1 |
| ‹State B› | ‹…› → **‹…›** | ‹…› → unchanged | ‹…› → unchanged |

## 4. Decision tree and grilling log

Ask in rounds. Each round is the frontier: every question whose prerequisites are settled, each with a recommended answer worded so "yes" accepts it. Facts are looked up, never asked.

```mermaid
flowchart LR
  R[‹The root decision: what must be true for this to ship?›] --> A[‹Q1 settled›]
  R --> B[‹Q2 settled›]
  A --> A1[‹Q4 settled›]
  A --> A2[‹Q5 OPEN: O1›]
  B --> B1[‹Q6 in this round›]
  B1 --> B2[‹Q8 waits on Q6›]
```

**Round 1**

- **Q1 ‹title›:** yes, as recommended.
- **Q2 ‹title›:** ‹the user's answer, verbatim›. Recommended was ‹what was offered›.
- **Changed:** ‹G2, F1, D3: every item it touched›
- **Unblocked:** Q4, Q5, Q6

**Round 2**

- **Q4 ‹title›:** yes, as recommended.
- **Q5 ‹title›:** "I don't know." Became O1.
- **Pushed back:** ‹what the user challenged, and what changed›

**Facts looked up, not asked**

- ‹What was checked› → ‹what the code shows› (`‹path:line›`). Settled Q3.

**Round 3, asked now**

- **Q6 ‹title›** ➡️ ‹the recommended answer›
- **Q7 ‹title›** ➡️ ‹the recommended answer›

## 5. Decisions

Ask only the shaping decisions; the rest carry a recommended default.

### D1 ‹The question›

- **Recommended:** ‹the default›, because ‹the reason›. (F1)
- **Alternative:** ‹the other answer›

### D2 ‹The question› · AGREED

- **Recommended:** ‹the default›, because ‹the reason›.
- **Alternative:** ‹the other answer›
- **AGREED, ‹Mon D›:** ‹the answer in one line›
- **Rejected:** ‹option› (‹why›)

### D3 ‹The question› · ALREADY PLANNED

- **ALREADY PLANNED, ‹Mon D›:** ‹which plan or story›

### O1 ‹An open question› · OPEN

- **Options so far:** ‹A›, ‹B›
- **Blocks:** F1, ‹the box it holds up›
- **OPEN, revisit later**

## 6. Follow-ups

Bugs and side issues found on the way. Each approved one becomes its own story.

### FU1 ‹What is broken›

- ‹What breaks, in one line›
- `‹path:line›`
