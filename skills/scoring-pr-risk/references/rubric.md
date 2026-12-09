# Risk rubric

Contents: criticality · data and reversibility · blast radius · size and spread · signals by stack · anchors

Score each dimension on what the diff does, not on the folder it sits in. The signals below say where to look; reading the change decides the score.

## Criticality (C)

| Score | The change touches |
|---|---|
| 0 | Copy, translations, docs, comments, tests only, styles with no layout logic |
| 1 | Presentation logic: a component's markup or conditional display, a new read-only screen |
| 2 | Application logic in one feature: validation, a controller action, a query that only reads |
| 3 | Business rules: pricing, totals, scheduling, state transitions, notifications sent to users |
| 4 | Authentication, permissions, personal data, CI or deploy configuration, runtime dependency upgrades across a major version |
| 5 | Payments and money movement, secrets and credentials, infrastructure as code, security controls (CSRF, CORS, encryption, session handling) |

A text-only change inside a code file (a label, a heading, an error message) is still 0. A config value change is scored by what the value controls.

## Data and reversibility (D)

| Score | What happens to stored data |
|---|---|
| 0 | Nothing is stored differently |
| 1 | Additive and harmless: a new table, a nullable column, a new column with a default on a small table |
| 2 | Writes new data in a new shape, or changes what an existing column means going forward |
| 3 | Locking or constraining: an index or `NOT NULL` or unique constraint on a large or busy table, a foreign key added to existing rows |
| 4 | Rewrites existing data: a backfill, a data fix, a re-encoding, a bulk update or delete in a migration or command |
| 5 | Destroys or can't be undone: drop or rename of a table or column, a type change that loses precision, deletes without a copy, side effects outside the system (emails, charges, third-party writes) for existing records |

A `down()` that only restores the schema does not make a destructive change reversible: the data is gone. Expand-and-contract (add the new column, backfill, switch reads, drop the old column in a later PR) splits one 5 into a 4 now and a 5 later.

## Blast radius (B)

| Score | A mistake reaches |
|---|---|
| 0 | One leaf: a single screen, command or test |
| 1 | One feature's screens or endpoints |
| 2 | A module, or code with a handful of callers |
| 3 | Shared code: a base layout, a widely used component or helper, middleware or a policy on many routes, a public API response |
| 4 | Everything in the app: a framework or core dependency upgrade, global config, bootstrapping, a queue or scheduler change |
| 5 | Beyond the app: a contract other services, mobile apps or customers' integrations depend on, a shared database other systems read |

Count callers with a search for the changed symbol (`grep -rn`) before scoring 2 or higher.

## Size and spread (S)

Count added plus deleted lines in hand-written files only. Leave out lockfiles, generated code, vendored code, snapshots, minified or built files and binary assets.

| Score | Label | Lines |
|---|---|---|
| 0 | XS | under 10 |
| 1 | S | 10–29 |
| 2 | M | 30–99 |
| 3 | L | 100–499 |
| 4 | XL | 500–999 |
| 5 | XXL | 1,000 or more |

Add 1 (up to 5) when the change spreads across three or more top-level areas (for example backend, frontend and infrastructure, or three unrelated modules).

## Signals by stack

Paths and patterns that should make you read closely. They raise a dimension only when the change in them does what the band describes.

| Signal | Paths | Content |
|---|---|---|
| Migration | `database/migrations/`, `db/migrate/`, `migrations/`, `alembic/versions/`, `prisma/migrations/`, `*.sql`, `liquibase`, `flyway` | `dropColumn`, `dropIfExists`, `renameColumn`, `->change()`, `remove_column`, `rename_column`, `change_column`, `op.drop_`, `op.alter_column`, `DROP`, `ALTER ... TYPE`, `RENAME` |
| Backfill or data rewrite | migrations, `app/Console/Commands/`, `lib/tasks/`, `management/commands/`, seeders run in production | `DB::table(...)->update`, `UPDATE ... SET`, `chunk`, `chunkById`, `update_all`, `in_batches`, `RunPython`, `bulk_update`, deletes without a backup |
| Auth and permissions | `auth/`, `Policies/`, `Middleware/`, `guards`, `permissions`, `roles`, `security` | `Gate::`, `authorize`, `can(`, `@PreAuthorize`, `before_action :authenticate`, `permission_classes`, session, token, password, OAuth, `is_admin`, role checks |
| Payments | `billing/`, `payments/`, `checkout/`, `invoices/`, `subscriptions/` | Stripe, Braintree, Adyen, PayPal, `charge`, `refund`, `capture`, amounts and currencies, rounding |
| Personal data | user, customer, profile, export, GDPR | emails, addresses, phone numbers, exports, logging of request bodies |
| Infrastructure and deploy | `Dockerfile`, `docker-compose*`, `*.tf`, `helm/`, `k8s/`, `.github/workflows/`, `.gitlab-ci.yml`, `deploy/`, `nginx`, `Procfile` | resource limits, environment, secrets, deploy steps |
| Secrets and config | `.env.example`, `config/`, `settings.py`, `application.yml` | keys, endpoints, feature-flag defaults, timeouts |
| Dependencies | `composer.json`, `package.json`, `Gemfile`, `requirements*.txt`, `pyproject.toml`, `go.mod`, `Cargo.toml` | major versions, removed packages, new runtime dependencies |
| Generated (not counted in size) | `composer.lock`, `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `Gemfile.lock`, `poetry.lock`, `go.sum`, `vendor/`, `node_modules/`, `dist/`, `build/`, `public/build/`, `*.min.*`, `__snapshots__/`, `*.generated.*` | — |
| Copy and docs | `*.md`, `docs/`, `lang/`, `locales/`, `i18n/`, `*.po`, `translations/` | string literals only |

A lockfile change still matters for criticality: read the manifest beside it. A dev-only minor bump is Low; a runtime major upgrade is scored as a dependency upgrade.

## Anchors

Use these to check a score feels right before reporting it.

| Change | C | D | B | S | Adj. | Score | Tier |
|---|---|---|---|---|---|---|---|
| Heading text on one page | 0 | 0 | 0 | 0 | 0 | 0 | Trivial |
| CSS tweak, or a test-only change | 0 | 0 | 0–1 | 0–1 | 0 | 0–1 | Trivial |
| Dev dependency minor bump, 1,500-line lockfile | 1 | 0 | 1 | 0 | 0 | 1–2 | Trivial or Low |
| New read-only endpoint with tests, behind a flag | 2 | 0 | 1 | 2 | −1 | 2 | Low |
| Additive nullable column, used by one new screen | 2 | 1 | 1 | 1 | 0 | 2 | Low |
| Change to a shared button or layout | 1 | 0 | 3 | 1 | 0 | 2–3 | Low |
| CI workflow change | 4 | 0 | 3 | 0 | 0 | 5 | Medium |
| One-line permission widening, no test | 4–5 | 0 | 3 | 0 | +1 | 6–7 | High |
| Payment rounding change with tests | 5 | 0 | 2 | 1 | 0 | 6 | High |
| Unique index on a large, busy table | 2 | 3 | 3 | 0 | 0 | 4 | Medium |
| Major framework upgrade | 4 | 0 | 4 | 3 | 0 | 6 | High |
| Backfill into a new column, old column kept | 3 | 4 | 3 | 1 | 0 | 5 → floor 6 | High |
| Rename a money column, backfill and drop the old one in one migration | 5 | 5 | 3 | 1 | +1 | 7 → floor 8 | Critical |
| Same, untested, in a file reverted last month | 5 | 5 | 3 | 1 | +2 | 8 | Critical |
