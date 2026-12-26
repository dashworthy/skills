# Patterns for an explicit state machine

These are the shapes for each part listed in SKILL.md step 4. They are written in pseudocode, so translate each one into the closest idiom your language has, and into the patterns the app already uses. The example is a made-up invoice. Copy the shape, not the names.

## Contents

- Pick the idiom
- States and transitions
- Hidden machines: derive first, migrate later
- The guard
- Exposure: tell the client what it may do
- One copy of the states on the client
- UI modes as one tagged union
- Tests
- Verification

## Pick the idiom

Find the strongest closed set of values your language offers, and use it:

| You want | Look for, roughly from strongest to weakest |
| --- | --- |
| A closed set of states | a backed or string enum, a sealed type, a union of string literals, a frozen set of constants |
| Exhaustive handling | a match or switch the compiler or type checker checks for completeness; failing that, a default branch that throws "unhandled state X" and a test that visits every state |
| States that carry data | a tagged (discriminated) union, sealed subclasses, or an object with a `kind` field and one shape per kind |

If the app already models one status this way, model the others in the same way.

## States and transitions

Keep the table next to the states: in the same file, ideally on the type itself, beside any label or colour the app already defines for each state.

```
type InvoiceStatus = Draft | Sent | Paid | Void        // stored as 'draft', 'sent', 'paid', 'void'

InvoiceStatus.next(): list of InvoiceStatus
    exhaustive match self:
        Draft       -> [Sent, Void]
        Sent        -> [Paid, Void]
        Paid, Void  -> []                               // final

InvoiceStatus.canMoveTo(target): bool  = target in self.next()
InvoiceStatus.hasEnded(): bool         = self.next() is empty
InvoiceStatus.label(): string          // what users see
```

- Write the table as data, so that it can be read without tracing any branches.
- Make the match exhaustive, with no catch-all branch. Then a new state can't be added without a row.
- If the app already has a predicate such as `isOpen` or `hasEnded`, keep its name and its callers. Base it on `next()` only when the two mean the same thing.
- Have the data layer read the stored value into the type, so that comparisons are between states and never between strings.

## Hidden machines: derive first, migrate later

When the state is worked out from timestamps or flags, add one function that works it out and returns the state type:

```
invoice.status():
    if invoice.voided_at  is set -> Void
    if invoice.paid_at    is set -> Paid
    if invoice.sent_at    is set -> Sent
    otherwise                    -> Draft
```

Move every reader onto it, then send every writer through one guarded function. Don't change any stored data. Moving to a stored status field is a separate change that needs a data migration and the user's approval. Offer it under "Needs your decision".

## The guard

Each move is one named operation, called by a domain verb such as `voidInvoice`, or a shared `changeStatus` if the app already has one. Every write of the state goes through it:

```
voidInvoice(invoiceId, actor, reason):
    in one transaction:
        invoice = load invoiceId, locked for update        // or compare-and-set on the current status
        current = invoice.status
        if not current.canMoveTo(Void):
            refuse "INV-12 is already paid, so it can't be voided."   // names the from-state, the to-state and why
        if actor may not void invoices:
            refuse with the app's permission error
        invoice.status = Void
        record history (from, to, actor, reason, when)  if the app keeps history
        side effects for this move (events, notifications) after the commit
```

- Read the current state from the locked row or the compare-and-set, never from a copy loaded earlier in the request.
- Raise the same kind of error that nearby operations raise for a refused change, so that it reaches the user the way those do (for example as a field error on a form, or as a conflict response from an API).
- Search for direct writes that skip the guard (assignments to the field, bulk updates, raw queries, data-layer hooks) and route each one through it. Seeds and test fixtures may set states directly, because they build data and are not transitions.
- If the UI also has to know whether a move is allowed right now, write that rule once as a reusable check, and call it from the guard and from the code that builds the response.

## Exposure: tell the client what it may do

In the response the client already gets for the record, send:

- `status`: the stored value;
- `status_label`: the label from the type;
- the moves the current user may make now, that is, the state combined with their permissions. Use the shape the app already uses for permissions, such as a map of named booleans or a list of action names. If there isn't one, use a list of transition names.

The client renders its buttons from these and never compares status strings to decide what to show. A refusal that races in after the page loaded still comes back from the guard with its message, so the UI shows that message instead of failing silently.

## One copy of the states on the client

If the client is typed, give each machine one exported type for its states, in the place the app keeps shared client types, and use it everywhere instead of repeating the values inline. Mention in its comment which server type it mirrors, so that an agent changing one can find the other. If the project already generates client types from the server, use the generator. Add a generator only if the user approves.

## UI modes as one tagged union

```
type SaveState =
    | { kind: 'idle' }
    | { kind: 'saving' }
    | { kind: 'saved', at }
    | { kind: 'failed', message }

reduce(state, event):
    exhaustive match event:
        save          -> state.kind == 'saving' ? state : { kind: 'saving' }
        succeed(at)   -> state.kind == 'saving' ? { kind: 'saved', at } : state
        fail(message) -> state.kind == 'saving' ? { kind: 'failed', message } : state
        reset         -> { kind: 'idle' }
```

- An event that isn't allowed in the current state returns the state unchanged. That is the client's guard.
- Render with an exhaustive match on `state.kind`, so that a new mode fails the type check wherever it isn't handled.
- Fire events from the user's actions and from responses. Don't fire them from code that watches other state in order to keep two copies in sync. Anything that can be worked out from the inputs or from the union is derived, not stored.
- Data that belongs to one mode, such as the node being dragged or the record a dialog is editing, lives inside that variant, so it can't exist outside it.
- If a library already tracks a mode (a form helper's submitting state and errors, a request hook's loading state, a router's navigation state), read from it. Don't wrap it in a second machine.

## Tests

One table-driven test per machine, with one row per state. The test is a second copy of the table on purpose: changing a transition then means changing it in two places, deliberately.

```
for (state, expected) in [
    (Draft, [Sent, Void]),
    (Sent,  [Paid, Void]),
    (Paid,  []),
    (Void,  []),
]:
    assert state.next() == expected        // name each case after the state, so a failure says which
```

For each guarded operation, write tests that go through the app's real entry point (a request, a command or a job) and cover:

- an allowed move, which succeeds and records history if the app keeps it;
- a forbidden move, which is refused with its message while the state and history stay unchanged;
- the response, which lists exactly the moves the user may make in each state.

Before refactoring, write tests that pin the old behaviour, and keep them afterwards. Follow the project's test style and its rules on what needs tests.

## Verification

Use the commands step 0 found, through the project's wrappers. For each machine, run its tests, the formatter, the static analysis and the type checks, and the client lint or build when the client changed. When all the machines are done, run the full suite.
