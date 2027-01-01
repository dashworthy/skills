---
name: to-spec
description: Write the spec for a change from the conversation so far, as a plain-language document for the people it affects. The spec says what the change is for, who it affects, numbered rules that each state one testable behavior (marked planned until built), a worked example with real values, what is out of scope, what to watch, the decisions made, the questions still open with an owner for each, and definitions of the words a reader would stop at. Writes spec.md beside the feature's plan, then publishes it as a doc when a docs tool is available. Run it by typing its name.
disable-model-invocation: true
argument-hint: "[the change or feature; default the one discussed in this conversation]"
---

# To spec

Say this first: `Using the to-spec skill for <change>, written to <spec.md path>.`

A spec tells the people a change affects what will happen, in their words, precisely enough to test. It's built from what the conversation has agreed. It doesn't decide anything new: what's still unsettled goes under Still open, with an owner.

## What this guarantees

- Every rule is one behavior someone could check, numbered once across the whole spec, and either built or marked **(planned)**.
- Every rule traces to something said or agreed in this conversation, or to the code. Nothing was added because it seemed useful.
- A rule is called built only when the code shows it.
- There are no class, table, column, job or field names in the spec. A word a reader would stop at is in Definitions, with an example.
- The example uses one real record, with real values, before and after.
- Every open question has an owner.
- spec.md is the record. The doc is a published copy, and nobody gets sent anything without the user saying so.

## Skip it when

The conversation hasn't agreed any behavior yet, only a problem or a wish. Say what's missing in one line and suggest `/dashworthy:interview` to settle it first.

## 1. Gather what was agreed

Read the conversation so far for:

- the change and the problem it solves, with the ticket and the case that showed the problem;
- who it affects, and who sees no change;
- each behavior agreed, and each one ruled out;
- decisions and their reasons;
- questions nobody has answered.

If a plan record exists for this change (`.dashworthy/plan/*-<slug>/plan.md`, from `interview`), read it too. Its agreed decisions count as agreed. Its Planned work nearby lists the backlog items this change touches: each one it leaves alone goes under Out of scope with its link, and each overlap nobody settled goes under Still open ([don't block planned work](../../principles/dont-block-planned-work.md)).

Sort what you find with [interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md). What was said or agreed becomes a rule. What you inferred becomes a question under Still open, or is left out. That includes a consequence you worked out from two agreed rules ("marking it done twice changes nothing, so no second text either"): it may be true, but nobody agreed it, so ask it under Still open.

## 2. Look up the facts

Don't ask the user what the code or the data can answer ([facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md)):

- **Built or planned:** for each rule, check the code on the current branch. Call a rule built only if the code does it today. If the code isn't in this checkout, take the status from the conversation, and say so in your reply.
- **Real values:** size limits, formats, counts, names, the stores or products involved, the ticket number. A number taken from a copy or an estimate says where it came from, and that it must be checked on the live system.
- **The example:** use the real record the conversation named, or find one in the data.

The spec itself carries no file:line evidence. It's written for the people the change affects. Keep the evidence for your reply.

## 3. Write spec.md

Copy [references/spec-template.md](references/spec-template.md) and fill it. Its parts, in order:

1. **The opening line:** what the spec covers, in one sentence, then what (planned) means and the state of everything else ("built and in testing", "built and live").
2. **What is it for:** where the information comes from, the problem before this change with its ticket and the case that showed it, then what changes, as bullets.
3. **Who it affects:** each group and how. Then say who sees no change.
4. **Rules:** grouped under headings by situation. Start with the normal case, then problems, then special cases. Number the rules 1, 2, 3 across the groups, never restarting.
5. **Example:** one record: what it has now, what you do, the result, the next step, and what happened before this change, ending with the problem it caused that person (the one in What is it for).
6. **Out of scope:** what this change doesn't cover. Mark the items that were "considered and left out", and link the planned backlog items that cover them.
7. **What to watch:** surprises, risks and one-time effects of the rollout. Start with WARNING anything that undoes someone's work or loses data.
8. **Decisions made:** one line each.
9. **Still open:** a table of each question and its owner.
10. **Definitions:** each word a reader new to the business or the change would stop at, with its meaning, an example from this change, and the rules that use it.

Writing rules:

- **Write for the people it affects,** named in Who it affects. Use short sentences in the present tense. If a sentence needs a technical word, rewrite it; if it truly can't be avoided, define the word.
- **One rule, one behavior:** a condition and its result ("If any picture cannot be copied, none of that product's pictures change."). Refer to other rules by number ("rules 13 and 14").
- **(planned)** goes at the start of every rule, decision or warning that is agreed but not built yet.
- **Concrete over general** ([make it concrete](../../principles/make-it-concrete.md)): real numbers, real names, and the real ticket.
- **Default to less.** Write only the rules the conversation agreed, and none for completeness. Where it left a choice between a bigger and a smaller version open, the Still open question names both and recommends the smaller.
- **Owners are people or roles named in the conversation.** If nobody was named, write "Owner to name" rather than guessing.
- Save the file as soon as it's written, and again after every change.

The file goes in the feature's plan folder: `.dashworthy/plan/<YYYY-MM-DD>-<slug>/spec.md`. Use the newest folder for this change if one exists. Otherwise create one dated today. If `.dashworthy/.gitignore` is missing, create it with the content below. Never overwrite it.

```
# Run output from dashworthy skills. Plans and shakedown feature files are kept.
document/
shakedown/*/
!shakedown/features/
```

## 4. Check it

Before publishing, go through the file once:

- Every rule is one checkable behavior, and every rule number referred to exists.
- Every rule traces to the conversation, a plan record or the code.
- Every rule marked built was found in the code, or your reply says why its status came from the conversation.
- No code, table, class, column, job or field names appear outside Definitions.
- The example's values are real, and its result follows from the rules.
- Every Still open row has an owner.
- No ‹placeholder› is left.

## 5. Publish

If the session has a docs tool (for example the Claude Docs connector), publish spec.md there as a doc, following that tool's own instructions, and give the user the link. spec.md stays the record: when the spec changes, change the file first, then update the doc.

Don't send it for review, share it or post it anywhere. That's an outward step for the user to take from the doc ([match care to reversibility](../../principles/match-care-to-reversibility.md)). If no docs tool is available, say so and give the file's path.

## 6. Reply

In a few lines:

- the file's path and the doc's link;
- how many rules there are, how many are built and how many planned;
- the questions still open;
- any rule whose built status came from the conversation, not the code.

## Updating a spec

Run it again on the same change, and it updates spec.md in place. Keep each rule's number once the spec has been shared, so that references in tickets and messages still point at the right rule. Add new rules at the end of their group. Mark a dropped rule "(removed)" instead of deleting it and renumbering. Move a rule from planned to built when the code shows it. Say what changed in your reply, then update the doc.

## What this does not do

- Grill the user or settle open questions. That's `interview`.
- Break the spec into user stories. That's `to-stories`, which copies the spec's rules into them.
- Send, share or ask anyone for approval.

## Red flags

| Thought | Reality |
|---|---|
| "It's obvious they'd want this too." | If nobody said it, it's not a rule. Put it under Still open, or leave it out. |
| "It follows from rules 3 and 4, so I'll add it as rule 9." | A conclusion you drew is still an inference. Ask it under Still open. |
| "The conversation says it's done, so it's built." | Built means the code does it. Check, or say the status came from the conversation. |
| "The column name is the clearest way to say it." | The spec is for the people it affects. Say what they see, and define a word only if you must. |
| "I'll renumber the rules so they read in order." | Shared numbers are references. Add new rules at the end of the group, and mark dropped ones removed. |
| "I'll pick an owner for this question." | Owners are named by the user. Write "Owner to name". |
| "A generic example is enough." | Use the real record the conversation named, with its real values. |
| "I'll send it for review while I'm at it." | Publishing is yours; sending is the user's. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Default to less](../../principles/default-to-less.md): no rule for completeness, and the smaller version recommended for anything left open.
- [Interpretation is not a requirement](../../principles/interpretation-is-not-a-requirement.md): only what was said or agreed becomes a rule.
- [Facts are yours, decisions are theirs](../../principles/facts-are-yours-decisions-are-theirs.md): look up values and built status, and leave what's unsettled under Still open.
- [Claims need evidence](../../principles/claims-need-evidence.md): a rule is built only when the code shows it.
- [Make it concrete](../../principles/make-it-concrete.md): real records, numbers and names, in the rules and the example.
- [Don't block planned work](../../principles/dont-block-planned-work.md): planned items the change touches are linked under Out of scope, or asked under Still open.
- [Match care to reversibility](../../principles/match-care-to-reversibility.md): publish the doc, but leave sending it to the user.

## References

- [references/spec-template.md](references/spec-template.md): the spec's parts, with placeholders.
