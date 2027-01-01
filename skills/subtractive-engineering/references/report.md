# The report

Sections in this order. Scale each to the scope: one table gets a few lines a section, a whole product gets more. Write "None" under a heading rather than dropping it, so the reader knows it was considered.

````markdown
# Simplifying <scope>

<date> · <commit> · Evidence: <code, schema, read-only queries on <which copy, how old>, logs, analytics …>

## Current situation
<what exists, and the customer and business outcome it serves>

## Complexity clusters
<the major sources of complexity and their root causes. Symptom → cause: "the 6-join work order list" → "every table carries shop_id for one shop">

## Candidates
| # | What goes | Operation | Evidence | Cascade | Value lost | Leverage |
|---|---|---|---|---|---|---|
<Operation: delete, reduce, merge, constrain, replace, redefine, relocate, standardize, sunset, freeze, leave alone>
<Evidence: verified (data or code shows it) or assumed (say what would confirm it)>
<Leverage: High, Medium or Low>

## The 10% trade
<the functionality to give up, who it affects and how, and what disappears because of it>

## Three levels
| Level | Changes | What disappears | What we give up | Effort |
|---|---|---|---|---|
| Conservative | <simpler, same product contract> | | | |
| Aggressive | <remove or merge significant behavior or architecture> | | | |
| Radical | <change a rule or the product boundary so a category of complexity can't exist> | | | |

## Ten times smaller
<what we haven't considered that could make this problem ten times smaller>

## Recommended target
<the smallest viable system: what's gone, merged, constrained; what stays; what data is kept, converted or dropped; which contracts change; any new customer or operational work>

## Migration
<steps in order: expand, migrate, contract; data backfill and checks; any compatibility window and sunset date; rollback; who to tell>

## Verification
<before and after, in counts that matter here: tables, columns, states, joins in the main queries, classes, settings, test cases, services, steps in a routine change. Lines of code alone don't prove anything>

## Open questions
<only the ones that would change the recommendation, each with who can answer it>
````
