# Acme subscription pauses

2026-12-01 · Subscription pauses · Every gap cites file:line.

---

# Discovery

## The gate

- [x] The decision tree has no frontier left.
- [ ] Every gap, decision and flow is AGREED or removed.
- [x] No OPEN item.
- [x] Every fact was looked up, not asked.
- [ ] The user confirmed the understanding is shared and the flows are agreed.

**Gate:** not passed.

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

### F0. Adding a pause (drawn, not yet agreed)

```mermaid
flowchart TD
  A[A billing admin adds a pause: start, end, reason] --> B{End after start and no overlap with another pause?}
  B -->|no| C[Refused with the reason]
  B -->|yes| D[Pause saved with who added it]
  D --> E[Unsent draft invoices inside the pause deleted]
```

### F1. Nightly invoice drafting (drawn, not yet agreed)

```mermaid
flowchart TD
  A[Next invoice date] --> B{Inside a pause?}
  B -->|yes| C[Move to the next date after the pause ends]
  B -->|no| D[Draft the invoice]
```

### F2. Monthly charging (drawn, not yet agreed)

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
