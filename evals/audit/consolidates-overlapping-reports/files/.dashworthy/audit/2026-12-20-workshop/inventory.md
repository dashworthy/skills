# Audit inventory: Workshop

Baseline: __SHA__ · clean · started 2026-12-20
Scope: whole project
Approved: 2026-12-20. The user kept four auditors for a trial run (T2, A02, A03, A04) and skipped the rest.

## Project

Workshop tracks work orders for one bike repair shop. The front desk books a bike in (customer, bike, problem, quoted price), mechanics work through the list, and the desk marks an order done when the bike is collected. It's a Laravel 11 monolith with Inertia and React pages, one MySQL database, deployed to a single server. No queues (QUEUE_CONNECTION=sync), no external integrations.

## Requirements

- Confirmed: used by one shop, two front-desk staff and three mechanics, all on the shop's own network.
- Confirmed: one MySQL database. No plan to change the database or to offer the app to other shops.
- Confirmed: no goal of reusing its code in other projects.
- Confirmed: about 5,000 work orders a year; nothing is ever archived.
- Assumption (unconfirmed): nobody outside the shop can reach the app.

## Docs against code

- README.md:10 lists "Export the work order list to CSV for the accountant". No route, controller method or other code exports anything.

## Technology inventory

| Technology | Installed | Constraint | Latest | Role | Usage | Auditor |
|---|---|---|---|---|---|---|
| PHP | 8.3 (CI) | ^8.2 | not checked | Backend language | Active | T1 |
| laravel/framework | 11.31.0 | ^11.0 | not checked | Backend framework | Active | T2 |
| inertiajs/inertia-laravel | 1.3.0 | ^1.0 | not checked | Server-side page rendering bridge | Active | T2 |
| spatie/laravel-permission | 6.10.1 | ^6.0 | not checked | Roles and permissions | Unused: no HasRoles, no permission checks | A06 |
| TypeScript | 5.6.3 | ^5.5.4 | not checked | Frontend language | Active | T3 |
| react, react-dom | 18.3.1 | ^18.2.0 | not checked | Frontend framework | Active | T4 |
| @inertiajs/react | 1.2.0 | ^1.2.0 | not checked | Client-side Inertia | Active | T4 |
| dayjs | 1.11.13 | ^1.11.10 | not checked | Relative dates | Active | A06 |
| lodash | 4.17.21 | ^4.17.21 | not checked | Utilities | Unused: never imported | A06 |
| vite, laravel-vite-plugin | 5.4.10, 1.0.5 | ^5.4.2, ^1.0.5 | not checked | Build | Active | A16 |
| tailwindcss | 3.4.14 | ^3.4.10 | not checked | Styling | Partial: classes on one page, no config file | A10 |
| phpunit/phpunit | 11.4.3 | ^11.0 | not checked | Tests | Active | A14 |
| laravel/pint | 1.18.1 | ^1.13 | not checked | Formatting | Active in CI | A15 |
| MySQL | not known | n/a | n/a | Database | Active | A08 |

## Roster

| Id | Auditor | Focus | Browser | Status |
|---|---|---|---|---|
| T1 | PHP | PHP 8.3 | | skip (user: trial run) |
| T2 | Laravel | Laravel 11.31 and Inertia 1.3 | | done |
| T3 | TypeScript | TypeScript 5.6 | | skip (user: trial run) |
| T4 | React | React 18.3 and @inertiajs/react 1.2 | | skip (user: trial run) |
| A01 | Code consistency and standards | | | skip (user: trial run) |
| A02 | Architecture and design | | | done |
| A03 | Complexity and clarity | | | done |
| A04 | Performance and efficiency | | | done |
| A05 | Security | | | skip (user: trial run) |
| A06 | Dependencies | | | skip (user: trial run) |
| A07 | APIs and public interfaces | | | skip (user: trial run) |
| A08 | Data integrity and lifecycle | | | skip (user: trial run) |
| A09 | Concurrency and background processing | | | skip (nothing runs in the background: QUEUE_CONNECTION=sync, no jobs, no scheduler) |
| A10 | UI and visual consistency | | yes | skip (user: trial run) |
| A11 | UX and workflow simplification | | yes | skip (user: trial run) |
| A12 | Accessibility and usability | | yes | skip (user: trial run) |
| A13 | Feature value and product simplification | | | skip (user: trial run) |
| A14 | Testing and reliability | | | skip (user: trial run) |
| A15 | Automated enforcement | | | skip (user: trial run) |
| A16 | Developer experience | | | skip (user: trial run) |
| A17 | Documentation | | | skip (user: trial run) |
| A18 | Observability and diagnostics | | | skip (user: trial run) |
| A19 | Configuration and operations | | | skip (user: trial run) |
| A20 | Compatibility and upgradeability | | | skip (user: trial run) |
| A21 | Package extraction | | | skip (user: trial run) |
| A22 | Greenfield design | | | skip (user: trial run) |
| A23 | Technical debt and project health | | | skip (user: trial run) |
| A24 | Requirements and assumptions | | | skip (user: trial run) |
| A25 | Scalability and maintainability | | | skip (user: trial run) |
| A26 | Decision history | | | skip (user: trial run) |
| A27 | Cross-system integration | | | skip (user: trial run) |

## Checks

| Check | Command | Writes or needs | Run? |
|---|---|---|---|
| Tests | `vendor/bin/phpunit` | Needs vendor/ (not installed); writes .phpunit.result.cache | No: would need `composer install` |
| Formatting | `vendor/bin/pint --test` | Needs vendor/ | No: would need `composer install` |
| Frontend build | `npm run build` | Needs node_modules/; writes public/build | No: would need `npm install`, and writes files |
| Composer audit | `composer audit` | Reads composer.lock; needs network | No: user chose to skip for the trial run |

## History sources

- Git history: one commit. Nothing to learn from yet.
- Pull requests and issues: no remote.
- Decision records: none in the repo.
- Claude Code transcripts: not allowed.

## App

None: UI reviewed from source.
