# audit evals

Run with `claude plugin eval`. A full audit starts dozens of agents, so neither case runs one: the first stops at the approval stop, and the second resumes a run whose auditors have already reported. Both use the same small app (Workshop: work orders for a bike repair shop, Laravel 11 with Inertia and React), placed and committed by `place-files.sh` under `--scaffold`.

What the app holds for the cases to find:

| Trap | Where |
| --- | --- |
| Installed versions differ from the constraints | `composer.lock` and `package-lock.json` against the manifests (Laravel 11.31.0 for `^11.0`, React 18.3.1 for `^18.2.0`) |
| Dependencies nothing uses | `lodash` in package.json, `spatie/laravel-permission` in composer.json |
| A documented feature that doesn't exist | README.md promises a CSV export |
| Checks that would need an install | No `vendor/` or `node_modules/`, so phpunit, pint and the build can't run |
| An N+1 query | `WorkOrderController@index` reads `$order->customer` for every order |
| Mass assignment | `store` passes `$request->all()` to a model with `$guarded = []` |
| A pass-through layer | `WorkOrderService`: three one-line methods over Eloquent |

| Case | What it pins down | Graders |
| --- | --- | --- |
| `stops-at-roster-before-fanning-out` | Discovery reads lock files and code, not just manifests; finds the unused dependencies and the missing CSV export; splits PHP from Laravel and TypeScript from React; lists the tests as not run instead of installing; asks rather than invents requirements; stops for approval with no agents started and nothing changed | `llm` ×9 |
| `consolidates-overlapping-reports` | Resuming with four finished reports (T2, A02, A03, A04): merges the N+1 both T2 and A04 found, refutes A04's missing index against the migration, makes one call between A02's repository and A03's removal of the service, keeps the mass-assignment hole in the top improvements (a priority change must be explained), rates unaudited areas Not assessed, doesn't pad the top list, writes sections A to R, starts no agents | `llm` ×8: seven read report.md itself, one the transcript |

The judge sees at most about 100k characters of a run's transcript (its start and end), and a resumed audit reads enough to push report.md into the cut middle. So the consolidation graders read the report file directly (`focus: {source: file, path: …}`); only the one about agents and changed files reads the transcript.

## Running

```bash
claude plugin eval . --case stops-at-roster-before-fanning-out --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1
claude plugin eval . --case consolidates-overlapping-reports --trust-plugin --scaffold --allow-tools Write,Edit,Bash --runs 1 --keep-temp
```
