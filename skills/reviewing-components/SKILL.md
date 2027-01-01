---
name: reviewing-components
description: Review UI component code (a branch, a pull request, a folder or one component) against the component principles taken from shadcn/ui. The principles are owned source, behaviour borrowed from a headless primitive, composition from named parts, one shared interface, a declared variant table, semantic tokens, clean layers and declared dependencies. It works in any framework and on any base library, follows the house conventions first, reads each component and its callers, and reports every problem as a finding with file:line evidence, the principle it breaks, a concrete failure, the fix and whether the change introduced it. It checks each finding before reporting it. Use it whenever someone asks to review components, a design system or ui folder, a component PR, or a component's API or props, or asks whether components are composable, themeable, consistent or "done the shadcn way", even if they never say "review". For how a change looks and behaves in the running app, use ux-review. To design a component before it's written, use proposing-components.
---

# Reviewing components

Run this on component code that's already written: a branch, a pull request, a folder or one component. It judges the code (parts, interface, variants, tokens, behaviour, layers and dependencies), not the rendered screen. Work through the steps in order. Don't assume a framework or a base library.

## Step 1: Set the target

- **No target given**: the current branch against its base, with `git diff <base>...HEAD`.
- **A PR number**: `gh pr diff <n>` and `gh pr view <n>`.
- **A path**: every component under it. This is a library review, so no problem counts as "introduced".

List the components in scope: files in the component folders, and any other file where the change adds markup. For a diff, note which lines are new.

**Done when** you have the list and, for a diff, the new lines.

## Step 2: Find the stack and the house baseline

Find the stack as in [proposing-components](../proposing-components/SKILL.md) Step 1. Then read two or three well-built components in the same layer, written by the project's own team, as the baseline.

The house conventions come first. If the project does something one consistent way that differs from a principle, follow the house. Raise the difference once, as a question, not as a finding on every file.

**Done when** you can state the stack, the helpers, the theme and the baseline components you read.

## Step 3: Read each component and its callers

Open each component and read all of it. Then search for its callers. Some problems only show there:

- a prop no caller uses
- the same class override in several features
- a variant rebuilt with classes
- a caller that wraps the component just to add an attribute

For a large target, split the reading across subagents by folder. Give each subagent the checklist and its share of the files, then merge their findings and spot-check them.

**Done when** every component in scope, and its callers, have been read.

## Step 4: Check each principle

Go through [the checklist](references/checklist.md) for each component. It has one section per principle, each with what to look for and the usual fix. Note every candidate finding with the file and line that show it.

Imports are evidence, not the verdict. A file that imports a primitive may still handle the keyboard itself. A file with no primitive may be static and need none. Open the file.

**Done when** every component has been checked against every principle that applies to it.

## Step 5: Try to disprove each finding

For each candidate:

- **Open the evidence again**, and read the code around it.
- **Look for a reason**: a comment, a house convention, a limit in the base library, or a stated exception (such as a black scrim).
- **Check the scope.** Did the change introduce the problem, or was it already in a file the change touches? Leave out anything outside the touched files.
- **Write the failure**: a concrete case where it goes wrong. For example: "A caller passing `aria-label` to `IconButton` gets no label, because the prop isn't spread (`IconButton.tsx:12`)." If you can't write one, the finding is a nit or nothing.

When several findings share one cause (for example, no merge helper, so every component concatenates classes), merge them into one finding that lists every location.

**Done when** every remaining finding has evidence, a failure and a scope.

## Step 6: Rank them

- **important**: the change adds a problem that breaks something or will spread. Examples: hand-written behaviour that fails the keyboard or a screen reader, a native attribute dropped on an interactive element, raw colours that break dark mode, a fork of an existing root, an import against the layers.
- **nit**: a consistency problem that breaks nothing today. Examples: a missing slot attribute, a house name not used, a variant named by colour.
- **pre_existing**: a problem that was already there, in code the change touches.

For a path review, use important and nit only.

**Done when** each finding has a severity, and the list is ordered most severe first.

## Step 7: Report

If the ReportFindings tool is available, report through it once, most severe first. For each finding, give the file, the line, the principle's slug as the category, the summary, the failure and the severity. Without the tool, write a table with columns for severity, file:line, principle, problem, failure and fix.

Then, in a few lines, give the count for each principle, any shared cause, and any questions where the house differs from a principle. Don't change the code unless the user asks. When they do, fix in order of severity and re-check each fix.

**Done when** the findings are reported and the summary is in the reply.

## What this does not do

- Judge the rendered screen. That's ux-review.
- Hunt for logic bugs. That's code-review.
- Design a component before it's written. That's proposing-components.

## Red flags

| Thought | Reality |
|---|---|
| "It imports Radix, so the behaviour's fine." | Imports are evidence, not the verdict. Open the file. |
| "That isn't how shadcn does it." | If the house does it one consistent way, follow the house. Ask once. |
| "Every hex code is a finding." | Check the stated exceptions, and whether the file is a component at all. |
| "It was already there." | In touched code, report it as pre_existing. Don't blame the change for it. |
| "Twenty findings of the same thing." | One cause, one finding, with every location listed. |
| "I'll just fix it." | Report first. Fix when asked. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- The eight principles in the components group: the checklist has one section for each.
- [Claims need evidence](../../principles/claims-need-evidence.md): Step 5. Every finding needs file:line evidence and a failure, and has to survive an attempt to disprove it.
- [Follow the house conventions](../../principles/follow-house-conventions.md): Step 2's baseline comes before the principles.
- [Separate the shape from the domain](../../principles/separate-shape-from-domain.md), [one owner per behavior](../../principles/one-owner-per-behavior.md) and [existing capability wins](../../principles/existing-capability-wins.md): the "Also check" section of the checklist.
- [Change only what's yours](../../principles/change-only-whats-yours.md): report-only unless the user asks for fixes.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md): severity is judged by the worst outcome.
