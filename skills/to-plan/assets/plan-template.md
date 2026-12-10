# ‹Project› ‹feature›

‹YYYY-MM-DD› · ‹ticket id or link› · Every gap cites file:line. An item is marked AGREED when the user agrees it.

> **Using this template.** It mirrors `plan-template.tldraw` page for page: one `#`-level part per canvas page. Replace every ‹…› and delete what does not apply. Keep the numbering and the state words (AGREED, OPEN, ALREADY PLANNED, APPROVED). Discovery keeps the history. The parts after it hold only the agreed outcome.
>
> The interview skill fills **Discovery**. The to-plan skill fills everything after it, and only once the gate is passed.

---

# Discovery

## The gate

Nothing after Discovery is built until every box is ticked. How it works, Proposal, Data, Structure, Stories, Mockups and specs all wait. Grill until the frontier is empty, not until the questions feel answered.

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

- **ALREADY PLANNED, ‹Mon D›:** ‹which plan or slice›

### O1 ‹An open question› · OPEN

- **Options so far:** ‹A›, ‹B›
- **Blocks:** F1, ‹the box it holds up›
- **OPEN, revisit later**

## 6. Follow-ups

Bugs and side issues found on the way. Each approved one becomes its own slice.

### FU1 ‹What is broken›

- ‹What breaks, in one line›
- `‹path:line›`

---

# Definitions

Every word in this plan that someone with no knowledge of ‹the business›, this codebase or software would need explained. Built last, from every other part, and kept in step with them.

Each entry gives the term, its meaning in plain words, an example from this feature, and the parts that use it. **Narrower here** marks a word this project uses in a narrower sense than everyday speech. Alphabetical within each group.

## The business

| Term | Meaning | Example | Used in |
|---|---|---|---|
| ‹Term› | ‹What it means, in one or two plain sentences that use no undefined word› | ‹A realistic value, from the record traced through on Data› | ‹How it works, Data› |

## This feature's names

The roles, statuses, screens, settings and records this feature names.

| Term | Meaning | Example | Used in |
|---|---|---|---|
| ‹Role, status or screen› | ‹What it means› | ‹Example› | ‹Parts› |

## Technical words

| Term | Meaning | Example | Used in |
|---|---|---|---|
| ‹Table› | ‹A list the app keeps, like a spreadsheet: one row per record, one column per detail› | ‹A table from Data, and what one row holds› | ‹Data› |

## Plan words

The words this plan uses about itself. Delete the rows the plan doesn't use.

| Term | Meaning | Example | Used in |
|---|---|---|---|
| D1, D2 … | A decision: a question about the feature and the answer the user agreed | ‹From this plan› | Discovery, Stories |
| Discovery | The first part of the plan: what the code does today, what's missing, and every question asked and answered before anything was planned | ‹From this plan› | Discovery |
| Done when | The checks that prove a story works, each with a real value going in and the result coming out | ‹From this plan› | Stories |
| existing, MODIFIED, NEW | On Mockups and Structure: a part of a screen used as it is, changed, or built for this feature | ‹From this plan› | Structure, Mockups |
| F0, F1 … | A process flow: the steps someone or something goes through, from start to finish | ‹From this plan› | Discovery, How it works |
| FU1, FU2 … | A follow-up: a problem found along the way that is not part of this feature | ‹From this plan› | Discovery, Stories |
| G1, G2 … | A gap: something the feature needs that the code doesn't do today | ‹From this plan› | Discovery |
| Gate | The point where the user confirmed that the questions are answered and the flows are right. Nothing after Discovery is built before it | ‹From this plan› | Discovery |
| Provisional | Written before the question it rests on was answered, so it may change | ‹From this plan› | any part |
| Story | One piece of the feature, small enough to build and check on its own, that ends with something working | ‹From this plan› | Stories, Mockups |
| To decide | A question still open. Nothing in the plan answers it until the user does | ‹From this plan› | Stories, Mockups |

---

# How it works

For ‹the people who use it›. No technical knowledge needed. Built after the gate, from the agreed flows.

**Summary.** ‹Three to five sentences a user could follow: what the feature does, who does what and when, and what happens when something goes wrong.›

Words a reader may not know are explained on Definitions.

## A. ‹Setting something up (done once)›

```mermaid
flowchart TD
  A[‹Someone starts it›] --> B[‹They choose something›]
  B --> C{‹More to add?›}
  C -->|yes| B
  C -->|no| D{‹Does it pass its checks?›}
  D -->|no| E[‹Shown what to fix, next to the part that is wrong›]
  E -->|fix it| B
  D -->|yes| F[‹Saved, ready to use›]
```

**What the checks look for:** ‹a check, in plain words›; ‹another›. ‹What the checks do not look at.›

## B. ‹Before it runs›

```mermaid
flowchart TD
  A[‹Someone picks what to run›] --> B{‹Is everything it needs there?›}
  B -->|yes| D[‹It runs: flow C›]
  B -->|no| C[‹Told what is missing and what it affects›]
  C --> E{‹Go on anyway?›}
  E -->|no| F[‹Fix it and try again›]
  E -->|yes| D
```

**Example:** ‹a case that walks through flow B›.

## C. ‹Each time it runs›

```mermaid
flowchart TD
  A[‹Take the next item›] --> B[‹Do the work›]
  B --> C{‹Did it work?›}
  C -->|no| D[‹Left out. The reason is kept.›]
  C -->|yes| E[‹Saved›]
  D --> F{‹More items?›}
  E --> F
  F -->|yes| A
  F -->|no| G[‹Done. A summary is shown.›]
```

**Nothing is guessed:** ‹a rule the user can rely on, said plainly, with one example›.

## Behaviour

For the people who build it. One entry per area. Only agreed behaviour. Mark each **new** or **existing and changed**.

- **F0 ‹The shared rule›** (new): ‹where it lives and what it enforces›. Agreed in D1, G1.
- **‹An action that changes›** (existing and changed): before ‹…›; after ‹…›. Agreed in D2.
- **‹A new process›** (new): trigger ‹…›; steps ‹…›; on failure ‹…›.
- **‹An automation›** (new): when ‹schedule or event›; does ‹…›; calls F0.

---

# Proposal

Optional. New feature development only: delete this part when the feature changes something that already exists.

**Principles**

1. ‹What this feature does, and what it leaves to the host app.›
2. ‹A rule every part follows.›
3. ‹Where each kind of logic lives.›

**Decided in the review, ‹YYYY-MM-DD›**

- ‹A decision that shapes the design, in one line.›

**Stories** (breakdowns are under Stories)

0. ‹Smallest thing that runs.›
1. ‹First vertical slice.›

Later: ‹deferred groups›.

## Components

An arrow runs from a part to what it calls or holds. The host app is outside this feature.

```mermaid
flowchart LR
  H[‹Host app: model, form, page›] --> V[‹Validation: checks what is stored›]
  H --> D[‹Data: what is stored and passed around›]
  D --> E[‹Engine: does the work›]
  E --> K[‹Contract: what every part meets›]
  K --> P[‹The first parts; the rest later›]
  E --> R[‹Result back to the host›]
```

---

# Data

‹YYYY-MM-DD› · Built after the gate. Real tables and columns with foreign keys; child or join tables, never JSON columns, for structured data.

**Depends on:** ‹other plans' slices this needs, or "none"›

## Tables

One table per entry. Each column: type, required or nullable, backfill, a short comment.

### ‹existing_table› (existing and changed)

| Column | Type | Null | Backfill | Comment |
|---|---|---|---|---|
| `‹new_column›` | ‹type› | nullable | ‹value or rule› | ‹why it is needed› |
| `‹changed_column›` | ‹old type› → ‹new type› | required | | ‹why› |

### ‹new_table› (new)

| Column | Type | Null | Comment |
|---|---|---|---|
| `id` | bigint | required | |
| `‹parent›_id` | bigint | required | foreign key to `‹parent›.id`, ‹cascade or restrict› on delete |
| `‹column›` | ‹type› | ‹required or nullable› | ‹comment› |
| `created_at`, `updated_at` | timestamp | | |

### ‹child_or_join_table› (new)

| Column | Type | Null | Comment |
|---|---|---|---|
| `id` | bigint | required | |
| `‹new_table›_id` | bigint | required | foreign key to `‹new_table›.id` |
| `‹other›_id` | bigint | required | foreign key to `‹other›.id` |

Unique on (`‹new_table›_id`, `‹other›_id`).

## ER diagram

Only when the data model changes; delete this section otherwise. The tables above, and the existing tables they touch. Each line is a foreign key, drawn from the table that holds it.

```mermaid
erDiagram
  PARENT_TABLE ||--o{ NEW_TABLE : "has (new)"
  PARENT_TABLE ||--o{ EXISTING_TABLE : "has (unchanged)"
  NEW_TABLE ||--o{ CHILD_OR_JOIN_TABLE : "has"
  OTHER_TABLE ||--o{ CHILD_OR_JOIN_TABLE : "has"

  PARENT_TABLE {
    bigint id PK
  }
  EXISTING_TABLE {
    bigint id PK
    bigint parent_id FK
    type new_column "+ new, nullable"
    type changed_column "~ old type to new type"
  }
  NEW_TABLE {
    bigint id PK
    bigint parent_id FK "cascade or restrict"
    type column "required or nullable"
  }
  CHILD_OR_JOIN_TABLE {
    bigint id PK
    bigint new_table_id FK
    bigint other_id FK
  }
  OTHER_TABLE {
    bigint id PK
  }
```

Mark each table new, existing and changed, or existing and unchanged (shown for context) in the list below the diagram, and each column `+` new or `~` changed. Mermaid entity names can't hold ‹›, so replace the upper-case placeholders with the real table names.

- **‹new_table›, ‹child_or_join_table›:** new
- **‹existing_table›:** existing and changed
- **‹parent_table›, ‹other_table›:** existing and unchanged

**Rules this diagram checks**

- Every line is a real foreign key, with its delete behaviour.
- Many-to-many goes through a join table, never a JSON or delimited column.
- A new required column on an existing table has a backfill in Tables above.

**Migration order**

1. ‹Create the new tables, parents first›
2. ‹Add and backfill columns on existing tables›
3. ‹Add constraints once the backfill is done›

**To decide:** ‹a modelling question still open, such as soft delete or history tables›

## One record through the feature

**What goes in:** ‹a realistic sample input: a row, a form submission or a request, with real-looking values›

**What comes out:** ‹the rows written or the values returned, with the same values traced through›

**The same input with ‹one value› wrong:** ‹which value is wrong, what is refused or left out, and what the user is told›

**Proposals in this sample, not yet agreed:**

- ‹A naming or shape choice the sample assumes›

---

# Structure

‹YYYY-MM-DD› · A proposal, not a decision.

## Proposed folders

```
‹src›/
  ‹Folder›/      ‹what lives here›
  ‹File›         ‹its one job›
‹tests›/
  ‹Folder›/      ‹what is tested here›
```

**New folders need your approval.** Each folder holds one kind of class, so a new kind of class needs a new folder.

- `‹Folder›`: ‹why it is needed›

**Notes on the proposal**

- Every name here is a proposal. None is agreed.
- ‹A trade-off worth flagging›

## Proposed interfaces and classes

What every part must meet:

- **‹ContractName›**: `interface ‹ContractName›`. ‹What every implementation must do, in one line.›
- **‹AnotherContract›**: `interface ‹AnotherContract› extends ‹ContractName›`. ‹What it adds.›

Optional, on top of a contract:

- **‹OptionalMarker›**: `interface ‹OptionalMarker› {}`. ‹What it adds, and who reads it.›
- **‹ExceptionName›** (an exception, not an interface): ‹how a failure is reported›.

## Pages and components

Each screen is drawn on the Mockups part at the end of the plan. Each region names the real component it uses, or says NEW or MODIFIED. Reuse an existing layout; say why when none fits.

- **‹Page name›** (MODIFIED): layout reuses ‹existing page›. ‹Region›: `‹ExistingComponent›`. ‹Region›: NEW `‹NewComponent›`.
- **‹New page›** (NEW): layout ‹existing layout, or why a new one is needed›. Goes through ‹the page-design skill› before its tasks are written.
- **‹Component›** (MODIFIED): ‹what changes›. Used on ‹pages›.

---

# Stories

‹YYYY-MM-DD› · Each story ends with something that runs. File and class names are proposals.

## Delivery order

An arrow runs from a story to each story that needs it. Stories in the same column can be built side by side.

```mermaid
flowchart LR
  S0[0. ‹Smallest thing that runs› - done] --> S1[1. ‹First vertical slice›]
  S1 --> S2[2. ‹A story›]
  S1 --> S3[3. ‹A story›]
  S2 --> S4[4. ‹A story that needs 2 and 3›]
  S3 --> S4
  S4 --> L[Later: ‹deferred groups›]
```

## User stories

### 0. Maintainer: ‹the smallest thing that runs›

‹One sentence: what exists when this is done, with no feature yet.›

**Status:** done. Commit ‹sha›. **Needs:** nothing. **Leads to:** 1.

**Covers:**

- ‹Package or module skeleton›
- ‹The checks running: tests, lint, static analysis›

**Done when:**

- ‹The test command passes.›

**Not checked yet:** ‹anything this machine could not run›

### 1. ‹Role›: ‹what they can do›

As a ‹role›, I can ‹action›, so ‹outcome›.

**Needs:** 0. **Leads to:** 2, 3.

**Covers:**

- ‹Behaviour this story delivers›

**Adds (proposed names):**

- `‹path/File›`

**Decisions it carries:** D‹n›, G‹n›.

**Not covered:** ‹what waits for a later story›.

**Done when:**

- ‹A check with real values: input → output›
- ‹The failure case›

**To decide:** ‹anything still open for this story›

### Later, once ‹the core› has held

One story per group, each specified afresh.

- **‹Group›:** ‹what it holds›

---

# Mockups

‹YYYY-MM-DD› · Every screen the feature adds or changes, built from the project's real components, with values from the record traced through on Data.

Key: **NEW** = a component this feature adds. **MODIFIED** = an existing component that changes. Anything unmarked is an existing component, used as it is. One section per page or component in Structure's Pages and components, in story order.

## 1. ‹Screen name› (MODIFIED)

**Route:** `‹/path›` · **Layout:** reuses ‹existing page› · **Delivered by:** story ‹n› · **Flows:** ‹A, B›

```text
+---------------------------------------------------------------+
| ‹AppHeader›                                                   |
+--------------+------------------------------------------------+
| ‹SideNav›    | ‹PageHeader›: ‹realistic page title›           |
|              | +--------------------------------------------+ |
|              | | (1) ‹NewComponent›                     NEW | |
|              | |     ‹realistic value from Data›            | |
|              | +--------------------------------------------+ |
|              | +--------------------------------------------+ |
|              | | (2) ‹ExistingComponent›           MODIFIED | |
|              | |     ‹a row with realistic values›          | |
|              | |     ‹another row›                          | |
|              | +--------------------------------------------+ |
+--------------+------------------------------------------------+
```

| # | Component | Status | What it shows or does |
|---|---|---|---|
| 1 | `‹NewComponent›` | NEW | ‹what it shows or does› |
| 2 | `‹ExistingComponent›` | MODIFIED | ‹what changes› |
| 3 | `‹InlineError›` | ‹existing, NEW or MODIFIED› | ‹the message, on the Wrong value state› |

**States:**

- **Empty:** ‹what shows when there is nothing yet›
- **Wrong value:** ‹the one-value-wrong record from Data›. (3) shows "‹the exact message›" ‹where›.
- ‹Any other state the behaviour adds: loading, read-only, after success›

**Interactions:**

- ‹Control› → ‹what happens› (flow ‹A›, step ‹n›)

**To decide:** ‹only when the screen rests on an open item. Mark the screen provisional.›

## 2. ‹New screen› (NEW)

**Route:** `‹/path›` · **Layout:** ‹existing layout, or why a new one is needed› · **Delivered by:** story ‹n› · **Flows:** ‹C›

Goes through ‹the page-design skill› before its tasks are written. ‹Same parts as screen 1: wireframe, regions, states, interactions.›
