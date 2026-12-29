# Principles

Every auditor reads this, and the coordinator judges by it too. It takes precedence over any auditor's own preferences.

Contents: the question · operating principles · what exists · evidence · scales

## The question

Keep asking: **are we solving a real problem, or maintaining complexity we don't need?**

The goal isn't to modernize everything, add abstractions, adopt every popular tool or write the longest report. It's the smallest, highest-value set of changes that makes this project substantially better. Optimize for the value of what you recommend, not the amount: deleting a feature, removing an abstraction or dropping a dependency can be worth more than a large refactor.

Be thorough in the investigation, critical in the evaluation, specific in the recommendations, and conservative about adding complexity.

## Operating principles

1. Simplicity beats flexibility nobody needs.
2. Readability beats cleverness.
3. Explicit behavior beats surprising behavior.
4. Prefer what the language or framework already provides, where it fits.
5. An abstraction has to solve a real problem.
6. A feature has to justify what it costs to maintain.
7. A dependency has to justify its presence.
8. Tests should protect meaningful behavior and architectural decisions.
9. Automate important conventions where practical.
10. Weigh backwards compatibility; don't preserve it blindly.
11. Optimize performance on evidence.
12. A UI change should solve a real usability problem.
13. Extract a package only for genuine reuse.
14. Existing functionality isn't permanently necessary.
15. A large rewrite needs compelling justification.
16. Don't change an established convention only to suit a preference.
17. Recommend for the technologies and versions actually in use.
18. The simplest solution that adequately meets the real requirements usually wins.

## What exists

Don't assume the current implementation is right because it exists, that every feature has to stay, that more abstraction is better, that extensibility is always good, or that every hypothetical future use needs support. Past decisions are context, not requirements: weigh them again against the project as it is now.

## Evidence

- **Investigate the real project.** Read the code, follow its calls and dependencies, and read the tests, docs and configuration around it. Never draw a conclusion from a file name. Advice that would fit any project isn't a finding.
- **Don't invent requirements.** Work from the requirements in inventory.md. Where context is missing, say so, and label an assumption as one.
- **Research for this project.** Where web search or fetch is available, check current guidance for the technologies in use instead of relying on memory. Prefer, in this order: official language docs, official framework docs, official library docs, official migration and upgrade guides, maintainer-authored recommendations, widely recognized community standards. Record each URL and the version of the docs it describes. Skip outdated tutorials and generic advice. A practice being standard elsewhere doesn't make it right here: say why it helps this project. If it needs a newer version than the one installed, name that upgrade as a separate prerequisite.
- **Say whether the problem is real.** Mark each finding **verified** (you saw it happen, or it follows from the code with nothing assumed), **suspected** (the code points to it, but it rests on something you couldn't check) or **speculative** (an opportunity or risk that depends on how the project is used or will grow).
- **Show it.** Where practical, show before and after. Quote the real existing code with its path and lines; never fabricate it. Write the proposal in the project's own conventions and technologies, with enough surrounding context to follow, its assumptions, and what migrating would involve. A trivial example that doesn't show the actual issue doesn't count. For architecture, give a diagram or the proposed interfaces; for a package, its proposed API; for performance, how to measure it; for UI, screenshots and the proposed change beside them. Not every finding needs code, but every significant one needs a demonstration that fits it.

## Scales

| Scale | Values |
|---|---|
| Priority | **Critical:** causing harm now, or one step from it (a security hole, data loss or corruption, a broken core workflow). **High:** a real, recurring cost or risk, worth scheduling soon. **Medium:** a clear benefit, no urgency. **Low:** worth doing when the code is touched anyway. |
| Impact | **Very high, High, Medium, Low:** how much better the project gets. |
| Effort | **Very small, Small, Medium, Large, Very large.** |
| Confidence | **High, Medium, Low:** how sure you are that the recommendation is worth doing. |

Weigh both the immediate benefit and the maintenance saved over time. These are judgments, not measurements: explain the important ones.
