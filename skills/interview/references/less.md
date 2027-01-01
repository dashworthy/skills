# Arguing for less

Every recommendation in the interview is the smallest answer that still delivers the outcome ([default to less](../../../principles/default-to-less.md)). The user decides. This page is where to find the smaller answers, and how to put them as questions. Use it for every feature, and add what you find to the frontier like any other decision.

Contents: the outcome first · sort the ask · the 10% trade · a radical alternative · options at one-way doors · where complexity gets designed in

## The outcome first

Before the first round, write the outcome in the Overview's proposed shape, in the user's terms:

- who needs it;
- the job they're trying to get done;
- what result would show it worked.

For example: "Customers book their bike in without phoning, and the shop isn't double-booked." The outcome is how every later question is judged, so get it confirmed in round 1 if it isn't plain from the ask.

## Sort the ask

Put every item in the ask, and every item you were about to add, into one of these:

| Kind | Meaning | The question to ask |
|---|---|---|
| Explicit outcome | The result the user asked for | None. Write it down. |
| Explicit requirement | A condition the outcome can't be met without, which the user stated | None, unless it conflicts with another. Name its source. |
| Proposed solution | One way someone imagined getting there (a deposit, an SMS, a waitlist) | What problem it answers and whether anyone has seen it. Recommend deferring it, or the cheaper answer first. |
| Necessary | Not stated, but the explicit items can't work without it | None. Record it as necessary, citing what needs it. |
| Inferred | Assumed to be wanted, but nobody has said so | Whether it's wanted. Recommend leaving it out. |
| Invented | Added because it seemed useful | Don't ask. Leave it out, or ask only if it's cheap and you'd really recommend it. |

A proposed solution's question asks about the problem before the solution. Don't only ask "Should we launch without it?": the user can't weigh that without the problem in front of them. For example:

```
❓ **Q3** - **Manager approval for refunds**: An approval step answers refunds going out that shouldn't. Has anyone seen one? The refunds table shows 14 last month and nothing marks any as wrong. Should we launch without approval and review the refund list weekly instead?

➡️ Yes, defer approval and review the list weekly, because it avoids a new state, a queue and a waiting customer until we know the problem is real.
```

Edge cases and future flexibility are inferred or invented until someone states them. Recommend designing an edge case away with a rule, or deferring it until it happens.

## The 10% trade

Which small part of the ask would add a large share of the complexity? Ask it as a question:

- name the part, and what it takes to build and keep;
- recommend leaving it out, or building it smaller;
- say who would lose what;
- say what would bring it back.

"10%" is a prompt, not a measure. Count what's lost by customer job, not by feature count.

## A radical alternative

Offer at least one framing that makes the whole problem much smaller, even if you won't recommend it:

- a product rule that designs a subsystem away, such as whole-day bookings instead of slots;
- a step a person does by hand for now;
- a link out instead of an integration;
- a narrower promise.

Then ask: what would make this ten times smaller? Put the best answer to the user as a question, with an honest recommendation.

## Options at one-way doors

When a decision is hard to undo (the schema, a public API, a promise to customers, a vendor), lay out three options in the question:

- **minimal:** the smallest useful version;
- **practical:** the smallest that also covers the near-term needs you know of;
- **flexible:** more extensible, only when there's evidence for it.

For each, say what it commits the team to keep: code, schema, tests, integrations, monitoring and support. Recommend one, and name what would make you revisit it (a second shop, a thousand bookings a day) instead of building for it now. Settle two-way doors quickly.

## Where complexity gets designed in

| Area | The smaller answer to recommend |
|---|---|
| Doing it by hand | A person does the step for now: an admin action instead of self-serve, an email instead of a notification system, an export instead of a dashboard. Automate when the manual cost is known. |
| Reusing what exists | An existing entity, table, screen or service with a field or state more. A booking may be a work order with a date. Look in the code first. |
| Domain model | A new concept only with its own identity, lifecycle, owner or invariants. Otherwise it's a property of something else. |
| Data | Derive rather than store; keep history only if someone reads it; use the cardinality the rule really has; append-only where it removes edit and delete states; decide retention now. |
| States | Only the states the business distinguishes, recorded one way, with the impossible combinations ruled out. |
| Rules | A product rule that removes a subsystem: no edits after confirmation, one active request per customer, full refunds only. State what it costs the customer. |
| Configuration | A default, not a setting. One currency, timezone, locale and tenant until a real customer needs a second. |
| Execution | In the request, not a queue, unless it's slow, must survive a crash or happens later. One deployable. Native platform features first. |
| Integrations | Fewer channels, a link out instead of an integration, a vendor only when building it yourself costs more over its life. An integration for a problem nobody has measured waits. |
| Extensibility | The one case, built plainly. No plugin systems, rule builders or generic engines until a second real case shows what varies. |
| User decisions | Fewer steps and choices. Choose for the user where one answer fits nearly everyone. |
| Removal | How would this be removed if it fails? A design that's easy to delete is usually small. |

## What it does not mean

- **Less is the recommendation, not the decision.** The user can choose more, and the bigger option stays in the question with its cost.
- **Never recommend cutting what a contract, the law, security, accessibility or data integrity needs.** Name it and keep it.
- **Smaller isn't better when it moves the work onto customers or support.** Count their work in the question.
