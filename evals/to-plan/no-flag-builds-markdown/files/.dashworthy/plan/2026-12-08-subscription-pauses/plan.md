# Acme subscription pauses

2026-12-01 · Subscription pauses · Every gap cites file:line.

---

# Discovery

## The gate

- [x] The decision tree has no frontier left.
- [x] Every gap, decision and flow is AGREED or removed.
- [x] No OPEN item.
- [x] Every fact was looked up, not asked.
- [x] The user confirmed the understanding is shared and the flows are agreed.

**Gate passed, Dec 8:** "The flows are right, build it."

## 1. Overview

**The ask** (the ticket, verbatim)

> Customers should be able to pause a subscription for a date range and have it resume on its own.

**Ticket questions**

- **T1** How is a pause recorded? Answered by F0.
- **T2** What happens to invoices during a pause? Answered by F1.
- **T3** What happens to billing during a pause? Answered by F2.

**Today**

- Subscriptions have `status` active or cancelled only (`database/migrations/2025_01_10_000000_create_subscriptions_table.php:16`).
- `DraftInvoices` drafts each active subscription's next invoice nightly, up to 7 days before it's due (`app/Jobs/DraftInvoices.php:13`).
- `ChargeSubscriptions` charges every active subscription the full monthly price on the 1st (`app/Jobs/ChargeSubscriptions.php:13`).

**Words used here**

| Term | Meaning |
|---|---|
| Pause | A date range when a subscription gets no invoices and no charge, then resumes on its own |

**Out of scope, for later:** customers pausing a subscription themselves in the self-serve portal. Billing admins set pauses for now.

## 2. Gaps

### G1 A pause has nowhere to live · blocks the ask · AGREED

- **Today:** a subscription is only active or cancelled (`database/migrations/2025_01_10_000000_create_subscriptions_table.php:16`).
- **AGREED, Dec 5:** a `subscription_pauses` table, one row per pause (D1).

### G2 Invoices are drafted inside a pause · blocks the ask · AGREED

- **Today:** `DraftInvoices` ignores anything but status (`app/Jobs/DraftInvoices.php:13`).
- **AGREED, Dec 5:** skip an invoice date inside a pause and move to the next date (F1).

### G3 Billing charges the full month during a pause · needed for correct data · AGREED

- **Today:** `ChargeSubscriptions` charges `monthly_price` for any active subscription (`app/Jobs/ChargeSubscriptions.php:13`).
- **AGREED, Dec 6:** prorate by day: the charge covers only the days outside a pause (F2, D2).

### G4 Invoices already drafted inside a pause are not cleaned up · needed for correct data · AGREED

- **Today:** draft invoices up to 7 days ahead already exist when a pause is added (`app/Jobs/DraftInvoices.php:14`).
- **AGREED, Dec 6:** adding a pause deletes unsent draft invoices inside it (F0).

## 3. Process flows

### F0. Adding a pause (agreed)

```mermaid
flowchart TD
  A[A billing admin adds a pause: start, end, reason] --> B{End after start and no overlap with another pause?}
  B -->|no| C[Refused with the reason]
  B -->|yes| D[Pause saved with who added it]
  D --> E[Unsent draft invoices inside the pause deleted]
```

### F1. Nightly invoice drafting (agreed)

```mermaid
flowchart TD
  A[Next invoice date] --> B{Inside a pause?}
  B -->|yes| C[Move to the next date after the pause ends]
  B -->|no| D[Draft the invoice]
```

### F2. Monthly charging (agreed)

```mermaid
flowchart TD
  A[1st of the month] --> B[Count days in the month outside any pause]
  B --> C[Charge monthly price x days outside / days in month]
```

## 4. Decision tree and grilling log

Round 1: Q1 where pauses live: yes, a table. Q2 invoices during a pause: yes, skipped. Round 2: Q3 billing: "prorate by day, customers hate paying for nothing". Q4 overlaps: yes, refused. Q5 who can pause: "billing admins only for now; the portal can come later".

## 5. Decisions

### D1 Where a pause is stored · AGREED

- **AGREED, Dec 5:** table `subscription_pauses`: `subscription_id` (required, FK to subscriptions, cascade on delete), `starts_on` and `ends_on` (required dates), `reason` (nullable text), `created_by` (required, FK to users).
- **Rejected:** a `paused_until` column on subscriptions (can't hold more than one pause or its history).

### D2 Billing during a pause · AGREED

- **AGREED, Dec 6:** prorate by day.
- **Rejected:** skip only fully paused months (customers pay for paused days).

### D3 Overlapping pauses · AGREED

- **AGREED, Dec 6:** refused when saving.

## 6. Follow-ups

### FU1 Cancelling deletes future invoices without a reason · APPROVED

- `app/Http/Controllers/SubscriptionController.php:25`

---

# How it works

For ‹the people who use it›. No technical knowledge needed. Built after the gate, from the agreed flows.

**Summary.** ‹Three to five sentences a user could follow: what the feature does, who does what and when, and what happens when something goes wrong.›

**Words used here.** **‹Term›:** ‹plain meaning›. **‹Term›:** ‹plain meaning›.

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
