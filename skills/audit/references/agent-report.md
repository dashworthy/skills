# Auditor report

Write the report to `<run-dir>/agents/<id>.md`, with these headings in this order: the coordinator reads it in parts, by heading.

````markdown
# <id> <name>

## Executive summary
<the most important discoveries, in a few lines>

## Scope and coverage
- **Examined:** <directories, and the key files by name; counts for the rest>
- **Excluded on purpose:** <what, and why>
- **Checks and commands:** <the files in checks/ you relied on, and the commands you ran>
- **Tools:** <…>
- **Sources:** <URLs, each with the version of the docs>
- **Workflows inspected:** <browser auditors: the screens and flows>
- **Blind spots:** <what you couldn't see, and why it matters>
- **Complete:** <yes | no: what's missing>

## Findings

### <id>-<n>: <title>

| | |
|---|---|
| Category | <…> |
| Priority | Critical, High, Medium or Low |
| Impact | Very high, High, Medium or Low |
| Effort | Very small, Small, Medium, Large or Very large |
| Confidence | High, Medium or Low |
| Evidence | verified, suspected or speculative |
| Location | <path:line, with the class and method> |
| Technology | <name and version, when it applies> |

**Current implementation.** <what is there, quoted from the code>

**Problem or opportunity.** <…>

**Recommendation.** <…>

**Before and after.** <the real code, then the proposal; or a diagram, an API, a benchmark or a screenshot>

**Benefits.** <…>

**Trade-offs.** <…>

**Migration.** <what changing it involves, and what it means for compatibility>

**Related.** <what this depends on, or what should go with it>

**Sources.** <documentation, with versions>

## Deliverable
<what your section's "Delivers" asks for that the findings don't already hold: proposed conventions, a structure diagram, proposed journeys, a dependency table, an enforcement strategy …>

## Additional opportunities
<worthwhile improvements that aren't defects>

## Should be removed
<functionality, abstractions, dependencies or complexity that should go>

## Should be preserved
<decisions and functionality that shouldn't change without good reason>

## Unresolved questions
<assumptions, and questions that need an answer>

## Overall assessment
<your judgment of the area, and your most important recommendations>

## Register
| Id | Finding | Category | Priority | Impact | Effort | Confidence | Evidence | Files | Action |
|---|---|---|---|---|---|---|---|---|---|
````

- Every significant finding gets the full block. Lesser ones can go under Additional opportunities.
- Number findings `<id>-1`, `<id>-2` …, and never renumber them: the coordinator cites them by id.
- The Register has one row per finding, with the same values as its block, the files as `path:line`, and the action in a few words. It comes last.
- Invent nothing: no fabricated code, no requirement you weren't given, no source you didn't read. Say "None found" under a heading rather than leaving it out, so the reader knows you looked.

## Reply

Your reply goes to the coordinator, who reads one from every auditor. Reply with only:

1. The executive summary, in at most eight lines.
2. `Complete: yes` or `Complete: no`, with the blind spots that matter.
3. The Register table.
