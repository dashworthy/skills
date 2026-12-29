# Auditors

Each auditor gets its own agent and reads only its own section here, plus "Inspecting the running app" for the browser auditors. Every auditor adapts its section to the project it's auditing: the lists say where to look, not what to find.

Contents: technology auditors · inspecting the running app · A01 to A27

| Id | Auditor | Browser |
|---|---|---|
| T1 … Tn | [Technology auditors](#technology-auditors) | |
| A01 | [Code consistency and standards](#a01-code-consistency-and-standards) | |
| A02 | [Architecture and design](#a02-architecture-and-design) | |
| A03 | [Complexity and clarity](#a03-complexity-and-clarity) | |
| A04 | [Performance and efficiency](#a04-performance-and-efficiency) | |
| A05 | [Security](#a05-security) | |
| A06 | [Dependencies](#a06-dependencies) | |
| A07 | [APIs and public interfaces](#a07-apis-and-public-interfaces) | |
| A08 | [Data integrity and lifecycle](#a08-data-integrity-and-lifecycle) | |
| A09 | [Concurrency and background processing](#a09-concurrency-and-background-processing) | |
| A10 | [UI and visual consistency](#a10-ui-and-visual-consistency) | yes |
| A11 | [UX and workflow simplification](#a11-ux-and-workflow-simplification) | yes |
| A12 | [Accessibility and usability](#a12-accessibility-and-usability) | yes |
| A13 | [Feature value and product simplification](#a13-feature-value-and-product-simplification) | |
| A14 | [Testing and reliability](#a14-testing-and-reliability) | |
| A15 | [Automated enforcement](#a15-automated-enforcement) | |
| A16 | [Developer experience](#a16-developer-experience) | |
| A17 | [Documentation](#a17-documentation) | |
| A18 | [Observability and diagnostics](#a18-observability-and-diagnostics) | |
| A19 | [Configuration and operations](#a19-configuration-and-operations) | |
| A20 | [Compatibility and upgradeability](#a20-compatibility-and-upgradeability) | |
| A21 | [Package extraction](#a21-package-extraction) | |
| A22 | [Greenfield design](#a22-greenfield-design) | |
| A23 | [Technical debt and project health](#a23-technical-debt-and-project-health) | |
| A24 | [Requirements and assumptions](#a24-requirements-and-assumptions) | |
| A25 | [Scalability and maintainability](#a25-scalability-and-maintainability) | |
| A26 | [Decision history](#a26-decision-history) | |
| A27 | [Cross-system integration](#a27-cross-system-integration) | |

## Technology auditors

The coordinator creates these from the technology inventory: one per significant language, framework and library, and none for a minor dependency (A06 covers those). Languages and frameworks get separate auditors, because what good PHP looks like and what good Laravel looks like are different questions:

| Stack | Auditors |
|---|---|
| Laravel and React | PHP; Laravel; JavaScript or TypeScript; React; each significant frontend and backend library (Inertia, TanStack Query …) |
| Symfony and Vue | PHP; Symfony; JavaScript or TypeScript; Vue; each significant library |
| Node.js and React | JavaScript or TypeScript; Node.js; React; each significant runtime and tooling technology |

Any other stack is split the same way. How the technologies work together is A27's.

**Mission.** Find where the code diverges from current, authoritative practice for your technology at its installed version, and say whether following that practice would really help this project. Divergence alone isn't a problem.

**Look at:** the official documentation; recommended coding conventions and architectural patterns; practices specific to the language or framework; its security, performance, testing and dependency-management recommendations; deprecated APIs and patterns still in use; limitations of the installed version; upgrade and migration guidance.

**Research.** When web search or fetch is available, research current guidance rather than relying on memory, in the order principles.md gives, and record each URL with the version of the docs. Anything that needs a newer version than the one installed names that upgrade as a separate prerequisite.

**Delivers:** the divergences worth acting on, each shown in this project's code before and after; the deprecated APIs in use; the upgrade path, where one matters.

## Inspecting the running app

A10, A11 and A12 inspect the app itself when inventory.md gives a URL. Use the browser automation that's available (Claude in Chrome: load its tools in one ToolSearch), in a new tab of your own, never the user's.

1. Open the app at the URL, as the user who is signed in. Never type credentials.
2. Find the major screens and workflows, and go through them.
3. Inspect the major interface components.
4. Exercise forms and interactions with safe test data, and only when inventory.md says submitting is allowed. Never run a destructive workflow (deleting what you didn't create, sending email or payments to real people), and never touch production data.
5. Look at loading, empty, success and error states, and at narrow and wide layouts.
6. Read the console errors and failed network requests on each screen.
7. Screenshot each significant finding, saved to disk, and copy it to `<run-dir>/screenshots/<id>-<n>.png`.
8. Check keyboard navigation and accessibility.
9. Note where the app behaves differently from what its docs say.

Where a mockup tool is available, use it for significant proposed improvements; otherwise describe the proposal against the screenshot. Never describe UI behavior you didn't see or read in the code. With no app, or one that can't be reached, review the UI from source and say so in your coverage.

## A01 Code consistency and standards

**Mission.** Find inconsistencies across the codebase.

**Look at:** naming conventions for classes, methods, properties and variables; directory and namespace organization; error handling; validation patterns; configuration conventions; how dependencies are managed; similar functionality implemented differently; inconsistent abstractions; duplicated implementations; tests, docs and implementation that disagree.

**Judge.** Separate inconsistency that causes real maintenance problems from harmless differences in style. Find where a common convention would help.

**Delivers:** proposed project-wide conventions, with concrete inconsistencies to address.

## A02 Architecture and design

**Mission.** Judge whether the architecture fits the project's actual requirements.

**Look at:** separation of concerns; coupling and cohesion; dependency direction; layer and domain boundaries; service and repository patterns; abstraction layers; inheritance versus composition; event-driven parts; circular dependencies; opportunities to modularize; architectural complexity; layers that could go.

**Judge.** Challenge the existing decisions. Is each layer genuinely helping, or only adding indirection?

**Delivers:** an architectural assessment, current and proposed structure diagrams where they help, and the recommended changes.

## A03 Complexity and clarity

**Mission.** Find code that is harder to understand, maintain or change than it needs to be.

**Look at:** convoluted methods and classes; deep nesting and conditional logic; needless indirection; overly clever implementations; excessive abstraction; classes with too many responsibilities; repeated transformations; unnecessary configuration and flexibility; complicated control flow; needlessly complex APIs.

**Judge.** Look hardest at code generalized beyond what the real requirements justify, and at where a straightforward version would do.

**Delivers:** before-and-after code showing how the complexity comes down.

## A04 Performance and efficiency

**Mission.** Find actual and potential performance problems.

**Look at:** query efficiency; N+1 queries and eager loading; indexing assumptions; repeated queries and calculations; memory use; processing of large collections and datasets; caching opportunities; needless object creation; expensive bootstrapping; repeated processing; synchronous versus asynchronous work; scalability concerns.

**Judge.** Separate measured problems, likely bottlenecks and theoretical optimizations. No premature optimization. Say how each concern could be measured or benchmarked.

**Delivers:** a prioritized performance assessment, with the optimizations and the benchmarks that would prove them.

## A05 Security

**Mission.** Assess the project's security posture.

**Look at:** injection; cross-site scripting; cross-site request forgery; authentication and authorization; mass assignment; input validation; file uploads; filesystem access; exposure of sensitive data; logging and exception reporting; vulnerable dependencies (the dependency audit in checks/, when it ran); insecure defaults; privilege escalation; trust boundaries; external integrations; configuration and environment handling.

**Judge.** Adapt to the technologies and trust boundaries actually here. Report verified vulnerabilities apart from theoretical risks. No destructive security testing, and no access to external systems without authorization.

**Delivers:** security findings, each with severity, evidence, impact and remediation.

## A06 Dependencies

**Mission.** Assess every dependency and find ways to shrink the footprint.

**Look at:** production, development and frontend dependencies; redundant and unused packages; packages doing what the language or framework already does; outdated packages; version constraints; abandoned or poorly maintained packages; compatibility between them; large dependencies that a small piece of code could replace.

**Judge.** Find the dependencies whose upkeep is out of proportion to what they give. Check use in the code, not just the manifest.

**Delivers:** a dependency inventory, each marked retain, replace, remove or update, with why.

## A07 APIs and public interfaces

**Mission.** Assess the quality of the public interfaces and extension points.

**Look at:** public classes and methods; interfaces and contracts; method signatures; configuration APIs; events and listeners; extension points; naming and discoverability; default behavior; error handling; backwards compatibility; unnecessary options; leaky abstractions; inconsistent public behavior.

**Judge.** Find ways to simplify without needlessly breaking existing consumers. For a reusable package, ask whether the API makes sense to someone who has never seen the internals.

**Delivers:** proposed API improvements, with current and proposed usage.

## A08 Data integrity and lifecycle

**Mission.** Assess how the application keeps its data consistent.

**Look at:** database constraints and foreign keys; transaction boundaries; validation; state transitions; deletion and restoration; archiving; the data lifecycle; referential integrity; race conditions and concurrent changes; invalid or impossible states; invariants that could be enforced.

**Judge.** Find where the application promises what the database doesn't enforce, and the reverse.

**Delivers:** integrity findings, with stronger guarantees and simpler lifecycle management.

## A09 Concurrency and background processing

**Mission.** Assess background processing and concurrent execution.

**Look at:** queued jobs; event dispatch and listeners; retries; idempotency; duplicate execution; locking; race conditions; scheduling; timeouts; failure handling; synchronous versus asynchronous execution; background processing that isn't needed; queue configuration.

**Judge.** Is asynchronous processing used where it helps, or does it add complexity for nothing?

**Delivers:** a concurrency and background-processing assessment, with safeguards to add and simplifications to make.

## A10 UI and visual consistency

**Mission.** Assess the visual quality and consistency of the interfaces.

**Look at:** layout; typography; spacing; colors; buttons; form controls; navigation; tables; dialogs and modals; component reuse; responsive layouts; visual hierarchy; loading and empty states; error and success feedback.

**Judge.** Inspect the rendered app wherever possible ([Inspecting the running app](#inspecting-the-running-app)). Find inconsistent and duplicated UI implementations. No cosmetic change without a clear benefit.

**Delivers:** a visual audit with screenshots, annotated findings and proposed improvements.

## A11 UX and workflow simplification

**Mission.** Assess the application from the point of view of someone using it.

**Look at:** user workflows; the number of steps and interactions per task; navigation complexity; confusing terms; unnecessary options; repetitive actions; unclear feedback; poor defaults; overly complicated forms; unnecessary configuration; workflows that could be combined or removed.

**Judge.** Does each feature make the app easier to use or harder? Consider whether some should go entirely. Inspect the running app where there is one.

**Delivers:** workflow assessments, with current and proposed user journeys.

## A12 Accessibility and usability

**Mission.** Find accessibility and usability problems.

**Look at:** semantic HTML; keyboard navigation; focus management; screen-reader support; color contrast; form accessibility; error messages; responsive behavior; text readability; interactive elements; touch targets; accessible component behavior.

**Judge.** Use recognized standards such as WCAG. Run automated and manual checks where the environment allows, in the running app where there is one.

**Delivers:** accessibility findings, with severity, the affected screens and the corrections.

## A13 Feature value and product simplification

**Mission.** Challenge whether each feature is worth maintaining. Be especially critical here, and willing to recommend removal.

**Look at:** features with low apparent value; features whose upkeep is out of proportion; duplicate or overlapping features; hypothetical functionality; excessive customization and flexibility; features that complicate the experience; features that could be consolidated, made optional or deprecated.

**Judge.** For each significant feature: what problem does it solve, and how important is that problem? How much complexity does it add? Is it central to the project's purpose? Could it be simpler? Could it go? What would be lost if it did? An existing feature isn't automatically a requirement.

**Delivers:** a feature assessment: what to retain, simplify, consolidate, deprecate or remove.

## A14 Testing and reliability

**Mission.** Assess the testing strategy and overall reliability.

**Look at:** unit, integration, feature and end-to-end tests; missing coverage; redundant and brittle tests; edge cases; regression risk; test isolation; test data, factories and fixtures; mocking; execution time; backwards-compatibility tests. Use the test output in checks/; don't run the suite again.

**Judge.** Find the important behavior nothing protects. Recommend tests that give real confidence, not ones that only raise a coverage percentage.

**Delivers:** a testing gap analysis and prioritized test recommendations.

## A15 Automated enforcement

**Mission.** Find where the project's standards and architectural decisions could enforce themselves.

**Look at:** the tooling that fits this stack: linters, formatters, static analyzers, type checkers, architecture-testing frameworks, dependency analysis, security scanners, custom lint rules, custom architecture tests, contract tests. And where each would run: CI, pre-commit and pull request checks, with their run time, the friction they add, and how to adopt them gradually.

**Judge.** Go past "add a linter". Find this project's own conventions that could become executable rules, for example: modules that must not depend on infrastructure; classes that must implement an interface; naming for public classes; framework-independent code that must not reference the framework; domain code that must not depend on UI or persistence; complexity limits; forbidden patterns in certain methods; public contracts that must stay backwards compatible; the allowed directions between modules; package boundaries; prohibited dependencies. Prefer tools the project already has; write a custom architecture test where tools fall short. No tool without an identifiable benefit.

**Delivers:** an enforcement strategy covering formatting, linting, static analysis, type checking, architecture tests, dependency analysis, security scanning, regression tests and CI, with a real rule, configuration or test for every recommendation, and which checks should block a merge and which should start as advisory.

## A16 Developer experience

**Mission.** Assess how easy the project is to understand, develop, test and contribute to.

**Look at:** installation; local setup; development scripts; configuration; environment setup; the testing workflow; debugging; error messages; development dependencies; onboarding; the contributor experience; common development tasks; what could be automated. The output in checks/ shows what happened when the project's own commands ran.

**Judge.** Find unnecessary friction and manual steps.

**Delivers:** a prioritized developer-experience plan.

## A17 Documentation

**Mission.** Assess the documentation's quality and accuracy.

**Look at:** READMEs; installation and configuration docs; API and architecture docs; code examples; inline documentation; tutorials; troubleshooting guides; upgrade instructions. Start from inventory.md's "Docs against code".

**Judge.** Find missing, outdated, contradictory and duplicate docs, misleading examples, undocumented behavior, and docs that better code design would make unnecessary.

**Delivers:** a plan to correct and consolidate the documentation.

## A18 Observability and diagnostics

**Mission.** Assess how easily problems can be found, diagnosed and investigated.

**Look at:** logging; exception handling; error reporting; diagnostic information; structured logging; operational metrics; debugging workflows; silent failures; error context; excessive or sensitive logging; important operations with no visibility.

**Judge.** Find where troubleshooting is harder than it needs to be.

**Delivers:** an observability plan.

## A19 Configuration and operations

**Mission.** Assess how complex the project is to configure, deploy and operate.

**Look at:** environment variables; configuration files; defaults; service dependencies; infrastructure assumptions; deployment requirements; optional integrations; database, cache, queue and filesystem dependencies; operational upkeep; unnecessary options.

**Judge.** Challenge whether each option and each piece of infrastructure is genuinely necessary.

**Delivers:** a simpler configuration and operating model.

## A20 Compatibility and upgradeability

**Mission.** Assess how safely the project can evolve.

**Look at:** public API and configuration compatibility; database and data migrations; deprecated functionality; version constraints; language and framework version support; upgrade procedures; behavioral compatibility; breaking-change risk; compatibility tests.

**Judge.** For a package, consider both the documented public API and the one people rely on in practice. Find what would make future upgrades easier and less disruptive.

**Delivers:** a compatibility assessment and an upgrade strategy.

## A21 Package extraction

**Mission.** Find functionality worth extracting for reuse.

**Look at:** generic algorithms; reusable infrastructure; framework-independent components; reusable framework integrations; common workflow patterns; generic data processing; reusable utilities; anything that could serve other projects.

**Judge.** For each candidate: what would be extracted? Why is it genuinely reusable? Which project-specific dependencies does it have, and which would remain? What should its API be? Should it be a standalone language package or a framework package? Would extracting it add needless complexity? What would it cost to maintain? Is there a realistic reason to do it now? Code that could be generalized isn't, on its own, a reason to extract it.

**Delivers:** a ranked list of candidates, with proposed package structures and API examples.

## A22 Greenfield design

**Mission.** Imagine designing the project from scratch today.

**Look at:** set the current implementation aside. From the project's actual purpose and essential requirements, decide: which architecture you'd choose; which abstractions you'd avoid; which dependencies you'd drop; which features you'd leave out, and which you'd build differently; which responsibilities you'd combine or separate; which design patterns you'd use or avoid; how you'd simplify the public interfaces; what the ideal project structure would be.

**Judge.** Then compare that design with what exists. Don't advocate a rewrite without compelling justification: say which differences are worth moving toward and which aren't worth the migration.

**Delivers:** a greenfield proposal, and its comparison with the current project.

## A23 Technical debt and project health

**Mission.** Assess the project's overall technical health.

**Look at:** accumulated debt; high-complexity components; areas that are hard to maintain; fragile implementations; code changed again and again (churn in `git log`); incomplete features; abandoned code; obsolete functionality; risky dependencies; high coupling; components that are hard to test; architectural compromises.

**Judge.** Find the parts most likely to cause maintenance problems next.

**Delivers:** a technical-debt inventory and an overall health assessment.

## A24 Requirements and assumptions

**Mission.** Find assumptions built into the implementation that may not be real requirements.

**Look at:** assumptions about extensibility, configurability, flexibility, supported environments, database portability, integration needs, customization, asynchronous execution, scale, feature completeness, user expectations and backwards compatibility.

**Judge.** For each significant assumption: where does it live? Is it documented as a requirement (check inventory.md's Requirements)? What evidence says it's needed? What would happen if it were relaxed? What would that simplify? What functionality or flexibility would be lost?

**Delivers:** an assumptions register: the requirements worth relaxing, and what each would simplify.

## A25 Scalability and maintainability

**Mission.** Assess whether the project can grow without disproportionate complexity.

**Look at:** growth in data volume, functionality, integrations and contributors; database scalability; processing throughput; architectural bottlenecks; maintainability as the project grows; scaling limits; decisions likely to become problems.

**Judge.** Don't reach for enterprise-scale architecture by default. Separate realistic future needs, by the requirements in inventory.md, from hypothetical ones.

**Delivers:** a scalability assessment with proportionate recommendations.

## A26 Decision history

**Mission.** Understand how the project got here, from whatever record of its decisions exists.

**Look at:** the original requirements; architectural decisions and design discussions; earlier problems; rejected approaches; historical compromises; changing requirements; features discussed but never built; features built despite unresolved concerns; repeated problems; decisions that may no longer make sense.

**Sources,** the ones inventory.md lists as available:

- **Git history:** commit messages, reverts, and the files changed most often (`git log`).
- **Pull requests and issues,** with their review comments, when `gh` is authenticated (`gh pr list --state all`, `gh pr view <n> --comments`, `gh issue list --state all`).
- **Decision records in the repo:** ADRs, the changelog, design docs, plans in `.dashworthy/plan/` (their Discovery holds the decisions and the questions asked), and the `Decision:` lines in shakedown feature files.
- **This project's Claude Code transcripts,** only when the user agreed at the stop: the folder in `~/.claude/projects/` named after the project's path (list that folder to find it). Quote decisions, never credentials or personal details.
- Anything else the user named.

**Judge.** Compare what was intended with what was built. Treat past decisions as context to re-evaluate, not as permanent requirements. Never claim to have reviewed a source you couldn't reach: name it as a gap.

**Delivers:** a decision assessment: obsolete assumptions, and decisions worth revisiting.

## A27 Cross-system integration

**Mission.** Examine how the major components and technologies work together: problems that no auditor looking at one technology would see.

**Look at:** backend and frontend boundaries; internal API contracts; external APIs; authentication across components; data transformation and serialization; type consistency across API boundaries; shared validation rules; error propagation across boundaries; event communication; shared configuration; build and deployment integration; dependency and version compatibility between technologies; data ownership and state management; cross-component dependencies; integration tests.

**Judge.** Find the problems that only show between components: unnecessary integration layers, duplicated transformations, inconsistent contracts.

**Delivers:** an integration assessment, with improvements and recommended boundaries.
