# Attack vectors

Where complexity hides in an existing system, and what tends to disappear with it. The principles say how to think; this says where to look. Go through the families that touch the scope, not all of them mechanically.

Contents: let the data vote · schema · queries · features and the 10% trade · states and modes · configuration · code structure · dependencies · integrations and infrastructure · compatibility · permissions · tests and tooling · data retention · business rules · freezing

## Let the data vote

Code shows what the system can do; data shows what it actually does. When there's a way to read the database (a local copy or a read replica, never production unless the user says so), let it settle questions the code can't:

| Question | Query shape |
|---|---|
| Is this column ever set? | `select count(*), count(col), count(distinct col) from t` |
| Does this column ever vary? | `select col, count(*) from t group by col order by 2 desc` |
| Which enum states occur? | `select status, count(*) from t group by status` |
| Is this table still written? | `select count(*), max(created_at), max(updated_at) from t` |
| Is this optional relationship used? | `select count(*) from t where fk is not null` |
| Does this polymorphic relation have more than one type? | `select notable_type, count(*) from notes group by 1` |
| Is a soft-deleted row ever restored? | rows with `deleted_at` that later changed, or audit entries for restores |
| How many tenants, currencies, locales or timezones are really in use? | `select count(distinct tenant_id) from t` |

- **Read only.** Send the engine's read-only statement first, so a mistake can't write: `SET SESSION TRANSACTION READ ONLY;` (MySQL, MariaDB), `SET SESSION CHARACTERISTICS AS TRANSACTION READ ONLY;` (Postgres), `PRAGMA query_only = ON;` (SQLite).
- **Counts, not people.** Aggregate. Never copy customer rows, names, emails or other personal data into the report.
- **Data from a copy is a sample.** Say where it came from and how old it is. A value that never appears in a dev seed may be common in production.

Other evidence that votes: route and endpoint hits in access logs, product analytics, support tickets, error tracking, feature-flag state, `git log` (code nobody has changed in years and nobody calls), and the customers named in a feature's original ticket.

## Schema

The schema shapes every query, test, form and API on top of it, so a schema simplification usually has the longest cascade.

| Look for | Usually takes with it |
|---|---|
| A dimension with one value in practice: one tenant, shop, currency, locale, timezone, region | Global scopes, middleware, a column on many tables, joins, factory states, per-tenant config, tests for isolation |
| A column always null, or always one value | Casts, form fields, validation, serializers, branches that check it |
| Enum values no code sets and no row holds | Labels, filters, transition checks, UI branches, test cases |
| A table written on every change but never read (history, audit, log, revisions) | The writes, an observer or trigger, its model, its migration upkeep, storage |
| Two tables in a strict one-to-one | A join, a model, a relation, eager loading |
| A join table for a relationship that is really one-to-many | The pivot model, sync code, a join in every query |
| A polymorphic relation with one type | The `*_type` column, morph maps, generic code that switches on type |
| Soft deletes nobody restores | `deleted_at` filters in every query, trashed views, restore code |
| Denormalized copies kept in sync | Sync jobs, observers, drift bugs, reconciliation scripts |
| Key-value, EAV or JSON columns hiding a few fixed fields | Parsing, validation in code, untyped access, missing constraints |
| A status column plus timestamps that mean the same stage | Code that keeps them consistent, bugs when they disagree |
| Nullable foreign keys that signal an optional mode | Null checks everywhere, two code paths |

## Queries

A complicated query is usually a symptom. Trace it to the cause before simplifying the query itself.

| Look for | Ask |
|---|---|
| Many joins to show one field | Is the field on the wrong table, or is a relationship unnecessary? |
| The same scope on every query (tenant, active, not deleted, visible to role) | Can the dimension it filters on go? |
| Queries for reports or exports nobody opens | Can the report go? |
| A cache in front of a slow query | Would a schema change make the cache unnecessary? |
| Several near-identical queries for slightly different screens | Can the screens merge? |
| Raw SQL working around the ORM | Is the model shape fighting the real access pattern? |

## Features and the 10% trade

Find the small share of functionality that causes a large share of the complexity. For each candidate, name who uses it, how often, what it costs to keep, and what goes with it.

| Look for | Signals |
|---|---|
| Features built for one customer or one past deal | The original ticket names a customer; that customer has left |
| An advanced mode beside a basic one | Two code paths, two sets of tests; usage mostly in one |
| Reports, dashboards and exports | No views in analytics; nobody asks when they break |
| Import formats and integrations for past systems | No imports in months |
| Near-duplicate pages or workflows | Two screens that edit the same record |
| Notifications and preferences | A preference matrix nobody changes |

## States and modes

| Look for | Usually takes with it |
|---|---|
| Feature flags fully rolled out or never turned on | The dead branch, its tests, the flag check, the flag config |
| Booleans that together make a mode (`is_draft` and `is_published`) | Impossible combinations and the code guarding them |
| States that differ only in a label | Transitions, filters, permissions per state |
| Sync and async versions of the same operation | One of the paths, the queue wiring, retry handling |

## Configuration

Settings never changed from their default; environment variables with the same value in every environment; per-user or per-account options nobody changes; configuration that exists for one deployment. Each takes validation, a settings screen, docs and test combinations with it.

## Code structure

| Look for | Usually takes with it |
|---|---|
| Layers that pass straight through (a service or repository that only calls the ORM) | A class, a binding, an injection, a hop for every reader |
| Interfaces, strategies or plugins with one implementation | The interface, the registration, the indirection |
| Base classes with one child | The hierarchy |
| Unreferenced classes, routes, jobs, commands and views | Their tests and docs |
| Duplicated paths that drifted apart | One of them, and the bugs from their differences |

## Dependencies

Packages that nothing imports; packages for what the language, framework or database already does; a large dependency used for one function; dependencies that pin others to old versions.

## Integrations and infrastructure

Queues and workers for work that could run in the request; several services that could be one deployable; caches nobody measured; cron jobs whose output nobody reads; a vendor for a minor feature (with its credentials, retries, outages and contract); separate datastores for small amounts of data.

## Compatibility

Old API versions and their tests; legacy import or export formats; code branching on a version number; migrations keeping two shapes alive; compatibility kept for one customer. For each: who still uses it, and could a date and a migration path end it?

## Permissions

A role matrix where most roles have the same permissions; per-record permissions where per-type would do; permission checks for roles nobody holds.

## Tests and tooling

Tests for behavior that's being removed; test matrices across database engines, language versions, browsers or locales the product no longer supports; fixtures and factories for removed states.

## Data retention

Old data is often the only reason legacy shapes survive. A retention rule (delete, archive or convert records older than a date) can let a column, a format or a code path go.

## Business rules

The biggest simplifications often come from changing a rule, not the code. No partial refunds removes proration. One shipping address per order removes address books. Bookings in whole days remove a slot engine. Look for a rule whose exceptions cause most of the code, and ask whether the exceptions are worth it.

## Freezing

When something can't be removed yet, freezing it can still be worth recommending: no new features, no new callers, a named owner, and a date to revisit. It stops the complexity from growing while the case for removal builds.
