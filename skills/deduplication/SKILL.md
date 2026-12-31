---
name: deduplication
description: Aggressively find and eliminate duplicated behavior, repeated implementation patterns, and missed reusable-package opportunities. Investigate the real codebase, fix accepted findings, and prove the result.
disable-model-invocation: true
---

# Deduplication

Find duplication. Prove it. Eliminate accepted findings at the root. Do not stop at a report.

Duplication is a maintenance liability. Repeated behavior drifts, fixes get applied inconsistently, and every copy increases the cost of change. Treat duplication as guilty until its differences are demonstrated to be intentional.

## Scope

Use the caller's explicit files, directories, diff, or feature area when provided. Otherwise inspect the current working tree and the relevant application code. Expand only far enough to trace shared behavior, callers, tests, and package boundaries.

Do not turn a focused task into a repository-wide rewrite. Record out-of-scope duplication without changing it.

## Rules

- Search before designing. Read the surrounding implementation, callers, tests, interfaces, and package structure before proposing an abstraction.
- Compare behavior, not just matching text. Different syntax can implement the same rule; similar syntax can encode meaningfully different rules.
- Treat duplicated validation, transformations, state transitions, query construction, authorization, serialization, error handling, and orchestration as high-priority findings.
- Treat copy-pasted fixes and near-identical conditionals as duplication even when names or formatting differ.
- Do not preserve duplication merely because it is old, familiar, or spread across multiple files.
- Do not create an abstraction for a coincidence. Similar-looking code is not enough; establish shared semantics, a stable contract, and a credible reason the behavior should change together.
- Prefer the smallest existing abstraction that correctly owns the behavior. Reuse an existing class, service, trait, helper, component, module, or package when it is the right owner.
- When the same capability is independently useful across projects or applications, evaluate extracting it into a reusable package. Follow established package conventions already present in the ecosystem and repository. Do not create a package solely to move a few lines.
- If a reusable package already exists in the project or is already maintained by the team, extend or use it before creating another abstraction.
- Do not introduce indirection, generic frameworks, configuration layers, factories, registries, or plugin systems to hide a small amount of duplication.
- Do not merge code whose differences represent real domain rules, separate ownership, distinct lifecycle, security boundaries, or intentionally independent change.
- Do not change public APIs, persistence formats, observable behavior, or package boundaries without tracing compatibility and impact.
- Tests are evidence, not a reason to preserve duplicated production logic. Consolidate the implementation and retain or improve meaningful behavior coverage.
- Do not add comments to explain the abstraction. Make the code and its contract clear.

## Steps

1. **Establish the scope.** Identify the relevant code, tests, packages, public contracts, and working-tree changes. Preserve unrelated user changes.
2. **Build an implementation map.** Search for repeated symbols, equivalent algorithms, parallel conditionals, duplicated queries, validators, transformations, and repeated workflows. Follow callers to understand actual behavior.
3. **Prove each finding.** For every candidate, record the locations, shared semantics, meaningful differences, and cost or risk of keeping copies. Reject false positives where differences are intentional.
4. **Find the correct owner.** Inspect existing project abstractions and package boundaries. Choose, in order: an existing owner, a focused shared abstraction, or a reusable package when cross-project reuse is real and stable.
5. **Classify the action.** Mark each finding as `CONSOLIDATE`, `EXTRACT`, `KEEP`, or `OUT OF SCOPE`. `KEEP` requires concrete evidence of intentional separation. Similarity alone is not evidence.
6. **Implement accepted findings.** Make the smallest root-cause change that removes the duplicated behavior. Update every in-scope caller. Delete obsolete copies rather than leaving wrappers, aliases, or dead implementations behind.
7. **Prove behavior.** Run focused tests, relevant static analysis, formatting, and the applicable broader test suite. Add regression coverage for behavior that could diverge. Inspect the final diff for accidental API or behavior changes.
8. **Report honestly.** List consolidated locations, abstractions reused or created, package-extraction decisions, tests run, and unresolved or out-of-scope duplication.

## Rejection criteria

Reject a proposed fix if it:

- Merely renames duplicated code or moves it without establishing a shared owner.
- Leaves duplicate implementations active behind compatibility wrappers without a demonstrated compatibility need.
- Introduces a new dependency or package when an existing project capability is sufficient.
- Creates a speculative abstraction for code that does not share a stable contract.
- Changes behavior to make consolidation easier rather than preserving the existing contract.
- Expands beyond the agreed scope.
- Claims success without inspecting the diff and running relevant verification.

If a finding is ambiguous, investigate the callers and tests. Do not silently classify it as intentional. If the evidence remains insufficient, report it as unresolved and do not invent an abstraction.

## Completion report

Report:

- Findings investigated and their locations.
- Findings consolidated, extracted, intentionally kept, or left out of scope.
- The owner selected for each accepted abstraction.
- Whether a reusable package was appropriate and why.
- Files and public contracts changed.
- Tests, static analysis, and formatting commands run, including failures.
- Remaining duplication and the evidence or scope constraint preventing its removal.

A list of opportunities is not completion. Completion means accepted in-scope duplication has been removed, or each remaining item has a specific, evidence-backed reason it was not.
