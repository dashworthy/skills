# Acme invoices page customer filter

2026-12-02 · Customer filter · Every gap cites file:line.

---

# Discovery

## The gate

- [x] The decision tree has no frontier left.
- [x] Every gap, decision and flow is AGREED or removed.
- [x] No OPEN item.
- [x] Every fact was looked up, not asked.
- [x] The user confirmed the understanding is shared and the flows are agreed.

**Gate passed, Dec 8:** "Yes, that's it. Plan it."

## 1. Overview

**The ask** (the ticket, verbatim)

> Billing admins want to filter the invoices page by customer.

**Ticket questions**

- **T1** Where do the customers in the filter come from? Answered by F1.
- **T2** Does the filter stick between page loads? Answered by D2.

**Today**

- The invoices page lists invoices for a date range (`resources/js/Pages/Invoices/Index.tsx:40`), loaded by `InvoiceController@index` (`app/Http/Controllers/InvoiceController.php:18`).
- Every invoice already has `customer_id`, a foreign key to customers (`database/migrations/2025_03_02_000000_create_invoices_table.php:12`).
- The Payments page already has a customer filter built with `FilterSelect` (`resources/js/Pages/Payments/Index.tsx:55`).

## 2. Gaps

### G1 The invoices page can't be narrowed to one customer · blocks the ask · AGREED

- **Today:** the controller filters by date only (`app/Http/Controllers/InvoiceController.php:21`).
- **AGREED, Dec 4:** add an optional `customer_id` query filter on the existing column (F1, D1).

## 3. Process flows

### F1. Filtering the invoices page (agreed)

```mermaid
flowchart TD
  A[Billing admin picks a customer in the filter] --> B[Page reloads with ?customer_id=]
  B --> C[Only that customer's invoices show]
  A --> D[Clear the filter] --> E[All invoices show]
```

## 4. Decision tree and grilling log

Round 1: Q1 data change needed: no, `invoices.customer_id` exists. Q2 filter control: yes, reuse `FilterSelect` from Payments. Round 2: Q3 remember the filter: "no, it resets each time".

## 5. Decisions

### D1 Data · AGREED

- **AGREED, Dec 4:** no data model change. The filter reads the existing `invoices.customer_id`.

### D2 Does the filter persist · AGREED

- **AGREED, Dec 5:** no. It lives in the URL only and resets on a fresh page load.

## 6. Follow-ups

None.
