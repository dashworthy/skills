# Enforcers

For each stack, the tool for each level of the ladder, how to make its error name the fix, and how it ratchets. Check what the project already has installed and configured first (`composer.json`, `package.json`, `pyproject.toml`, the CI config). Use what's there. A new tool is the last choice, and it needs a line in the plan saying why nothing installed can express the rule.

## Naming the fix

Every check's failure says what to do, not only what's wrong. Put the rule and the fix in the message, or in the test's name when the tool prints that:

- Weak: `Forbidden dependency`, `Restricted import`, `Test failed`.
- Strong: `Controllers query through repositories. Use OrderRepository, not the DB facade.`

## Ratcheting

When the pattern is already common, don't fix every existing case in the same change. Record them as a baseline, fail on anything new, and say in the reply how many are baselined. When one is fixed, remove it from the baseline so it can't come back. The baseline is the list of debt. Shrinking it is its own change.

## PHP and Laravel

| Level | Use | Notes |
|---|---|---|
| 1 Architecture | `final` and `private`, one service or action per task, delete the legacy path | A class nothing outside its namespace should call goes behind a service that is the one supported way in. |
| 2 Types and schema | Backed enums with model casts, `readonly` value objects, constraints in migrations (`->constrained()`, `->unique()`, not nullable) | PHPStan reports a `match` on an enum that doesn't handle every case. `Model::shouldBeStrict()` in a service provider turns lazy loading and silently dropped attributes into errors. |
| 3 Pest arch test | `arch('Controllers query through App\Repositories, never the DB facade')->expect('App\Http\Controllers')->not->toUse('Illuminate\Support\Facades\DB');` | The description is the message, so write it as the fix. Also `toOnlyBeUsedIn()`, `toExtend()`, `toBeFinal()`, and `arch()->preset()->laravel()`. Ratchet with `->ignoring([...])`, listing the existing offenders. |
| 3 PHPStan | `spaze/phpstan-disallowed-calls` if installed: `disallowedStaticCalls` with `method`, `message` and `allowIn` | A custom rule (`PHPStan\Rules\Rule`, `RuleErrorBuilder::message(...)->identifier(...)`) only when neither config nor an arch test can express it. Ratchet with `vendor/bin/phpstan analyse --generate-baseline`, included from `phpstan.neon`. |
| 3 Deptrac | Layers and a ruleset in `deptrac.yaml` | For rules about which layer may depend on which. Ratchet with `vendor/bin/deptrac analyse --formatter=baseline`, imported back into the config. |
| 4 Behaviour test | Pest or PHPUnit feature tests | |

## TypeScript and JavaScript

| Level | Use | Notes |
|---|---|---|
| 1 Architecture | Don't export internals. `"exports"` in `package.json` blocks deep imports from other packages. One module per task. | Inside one package, relative imports can't be blocked by the language, so a rule about them is level 3. |
| 2 Types | Union types and discriminated unions, branded types for IDs and money, `satisfies`, a `never` check in every switch over a union | `@typescript-eslint/switch-exhaustiveness-check` makes the `never` check automatic. |
| 3 ESLint | `no-restricted-imports` with `paths` or `patterns`, each with a `message`; `no-restricted-syntax` with a selector and a `message`; scope each to the right folder with `files` in the flat config | Ratchet with `eslint --suppress-rule <rule>` (ESLint 9.24 or later), which writes `eslint-suppressions.json`; older versions list the offending files in `ignores` for that rule. |
| 3 dependency-cruiser or eslint-plugin-boundaries | A `forbidden` rule with `from`, `to` and a `comment` that names the fix | Ratchet with `depcruise --output-type baseline` and `--ignore-known`. |
| 3 The test runner alone | An architecture test in the project's own runner (`node --test`, Vitest, Jest) that reads the source files and fails with the fix in its message | Use this when no linter is installed. Keep it small: read the files under one folder and match one import or call. Ratchet with an allowlist array in the test, of the files that already break the rule. |
| 4 Behaviour test | The project's runner, or Playwright for a screen | |

## Python

| Level | Use | Notes |
|---|---|---|
| 1 Architecture | A leading underscore for internals, `__all__`, one module per task | |
| 2 Types | `Enum`, `Literal`, `NewType`, `assert_never` in a match over a union, checked by mypy or pyright | |
| 3 import-linter | A `forbidden` or `layers` contract | Ratchet with `ignore_imports`. |
| 3 Ruff | `flake8-tidy-imports.banned-api` with a `msg` (TID251) | Ratchet with `ruff check --add-noqa --select TID251`. |
| 4 Behaviour test | pytest | |

## The database

In any stack, a rule about what data may be stored belongs in the schema: NOT NULL, UNIQUE, a foreign key, a CHECK constraint, or an enum type. The migration is the check. Prove it by running the old bad write against it and watching it be refused. Backfill or clean the existing rows first, in the same migration or the one before it.

## Any stack, last

A script in CI that searches the code for the pattern and fails with the fix in its message, with an allowlist file as the ratchet. Use it only when no installed tool and no test can express the rule. Call it from the command CI already runs, not as a separate step that only runs in CI.
