---
name: reinvention-checks
description: Stop unnecessary reinvention. Prove whether the application, framework, or an already-installed first-party dependency provides the capability before writing it or adding another dependency.
disable-model-invocation: true
---

# Reinvention Checks

Existing capability wins. Search the project before writing code. Do not invent a solution until you have proved the project does not already have one.

Reimplementing available functionality is waste. It creates another API to maintain, another source of bugs, and another place for behavior to drift. The default assumption is that the capability already exists somewhere in the codebase or in a dependency the project already trusts.

## Scope

Apply this check before implementing a new feature, helper, service, integration, algorithm, infrastructure component, or dependency. Also apply it when reviewing code that appears to recreate existing functionality.

Use the caller's task and relevant project files. Preserve unrelated changes. Do not expand into unrelated dependency cleanup.

## Priority order

Investigate in this order. Do not skip ahead:

1. **Existing application code.** Search the repository for the capability, equivalent behavior, shared utilities, services, traits, helpers, and existing abstractions.
2. **Existing first-party dependencies.** Inspect the framework and packages already declared by the project, including installed versions and enabled modules. Prefer capabilities already available through dependencies the project already uses.
3. **Existing first-party ecosystem packages.** Check official packages maintained for the framework or platform when the installed framework does not provide the capability directly. Confirm compatibility before recommending adoption.
4. **Existing approved third-party dependencies.** Check packages already installed and approved by the project or organization.
5. **A new dependency.** Consider this only after the previous levels have been investigated and found insufficient.
6. **A custom implementation.** Build from scratch only when existing capabilities cannot meet the actual requirements without unacceptable cost, risk, or constraints.

Do not treat a package as unavailable merely because its API is unfamiliar. Inspect its installed source, documentation, version, configuration, service providers, facades, contracts, and tests where relevant.

## Rules

- Inspect dependency manifests and lockfiles before proposing a dependency. For PHP projects, inspect `composer.json`, `composer.lock`, installed package metadata, and relevant source under `vendor/`.
- Identify the exact installed version. Never assume a method, feature, or configuration option exists in the version the project uses.
- Search the repository and dependency source for the capability and its underlying primitives. Search by behavior and API concepts, not only by the name used in the task.
- Check the framework itself before adding a package. Framework-native capabilities are preferred when they satisfy the requirement.
- Check first-party packages already in use before checking unrelated third-party libraries. An existing dependency is not automatically the right answer, but it must be evaluated first.
- Prefer extending or composing an existing dependency over installing a competing package.
- Prefer an existing dependency's supported public API. Do not couple application code to undocumented internals merely to avoid a dependency.
- Do not add a dependency because it is popular, familiar, fashionable, or convenient. Popularity is not proof of necessity.
- Do not create a home-grown replacement for an existing feature because its API is unfamiliar, because a thin wrapper is needed, or because the existing implementation requires a small amount of configuration.
- Do not recreate common framework capabilities such as caching, queues, events, validation, authorization, HTTP clients, routing, serialization, collections, filesystem access, retries, or database abstractions without proving the existing stack is insufficient.
- Do not add a package that duplicates a capability already provided by another installed package.
- Do not upgrade or replace dependencies as an incidental part of this task. Treat version changes as a separate compatibility and risk decision.
- A new dependency requires evidence: the exact unmet requirement, the existing options investigated, why each fails, and why the proposed package is the smallest acceptable addition.
- Evaluate a proposed new dependency for maintenance activity, compatibility, security posture, license, transitive dependency impact, and operational cost. Do not invent confidence where evidence is missing.
- If no existing capability is suitable, prefer the smallest implementation that satisfies the actual requirement. Avoid building a general-purpose framework for a single use case.
- Do not add comments to justify a reinvention. If a constraint is real, encode it in tests, types, configuration, or an explicit decision record.

## Steps

1. **Define the required behavior.** Extract the actual acceptance criteria, edge cases, compatibility requirements, and constraints. Do not search for a package until you know what capability is needed.
2. **Inventory the project.** Inspect manifests, lockfiles, framework version, installed packages, application abstractions, configuration, and relevant integrations.
3. **Search the application first.** Find existing implementations and related primitives. Trace their callers and determine whether they can be reused or extended safely.
4. **Inspect existing dependencies.** Check the framework and already-installed first-party dependencies before anything else. Verify the exact version and inspect source or authoritative documentation as needed.
5. **Prove fit.** For each viable existing capability, map its API and limitations against the acceptance criteria. Distinguish a genuine missing requirement from unfamiliarity, configuration, or a small adapter.
6. **Make the decision.** Choose `REUSE`, `EXTEND`, `COMPOSE`, `NEW DEPENDENCY`, or `CUSTOM IMPLEMENTATION`. The first three are preferred. `NEW DEPENDENCY` and `CUSTOM IMPLEMENTATION` require explicit evidence that higher-priority options fail.
7. **Implement the smallest correct solution.** Use the existing public API where possible. Avoid wrappers that simply rename an existing API, duplicate abstractions, or unrelated refactors.
8. **Verify.** Run focused tests and relevant static analysis. Confirm the installed API actually works at the project's version. If a dependency is added, verify the manifest and lockfile changes and inspect the transitive impact.
9. **Report.** State what was searched, what existing capability was selected, what alternatives were rejected, and the evidence supporting any new dependency or custom implementation.

## New-dependency gate

Do not add a dependency unless all of the following are true:

- The required behavior is explicit and testable.
- The application does not already implement it appropriately.
- The framework and already-installed first-party dependencies do not provide a suitable capability.
- Existing approved dependencies do not provide a suitable capability.
- The proposed package meets the project's runtime, framework, license, security, and maintenance requirements.
- The package provides enough value to justify its direct and transitive maintenance cost.
- The reason for adding it is recorded in the completion report.

If any condition is unproven, do not add the dependency. Continue investigating or report the blocker.

## Rejection criteria

Reject a solution if it:

- Writes custom code before checking the repository and installed dependencies.
- Recommends a package without checking whether the capability already exists in the installed stack.
- Uses a feature unavailable in the project's installed version.
- Adds a second package for a capability already covered by an existing dependency.
- Reimplements a framework feature because the existing API is less convenient.
- Uses undocumented internals where a supported public API exists.
- Adds a dependency without documenting why higher-priority options failed.
- Claims a capability is missing without showing what was searched.
- Expands the task into unrelated dependency upgrades or cleanup.

If the evidence is incomplete, do not guess. Do not implement a custom replacement or add a dependency. Report exactly what must be inspected to make the decision.

## Completion report

Report:

- The required capability and acceptance criteria.
- Repository locations and dependency manifests inspected.
- Framework and dependency versions checked.
- Existing application or dependency capabilities found.
- The selected action: `REUSE`, `EXTEND`, `COMPOSE`, `NEW DEPENDENCY`, or `CUSTOM IMPLEMENTATION`.
- For a new dependency or custom implementation, the specific evidence that every higher-priority option was insufficient.
- Files changed, tests and static analysis run, and their results.
- Any unresolved compatibility, security, licensing, or maintenance questions.

A dependency recommendation is not proof. A custom implementation is not the default. The task is complete only when the existing stack has been used where suitable, or reinvention has been justified with concrete evidence.
