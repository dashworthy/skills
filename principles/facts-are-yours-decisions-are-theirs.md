# Facts are yours, decisions are theirs

> Look up anything the code, the data or a tool can answer. Put every decision to the person who owns it, and wait for the answer.

## Why

Asking someone where the code lives wastes their time and gets you a worse answer than the code would. Deciding on their behalf is worse. You end up with your plan presented as theirs, and they find out only when the result surprises them. The two mistakes come from blurring one line: a fact has an answer you can find, and a decision has an owner.

## Ask

- Could I find this out myself, by reading the code, querying the data, running a tool or sending a sub-agent? Then it's a fact. Find it, and don't ask.
- Does the answer depend on what someone wants, has promised or will accept? Then it's a decision. Ask it, with a recommendation they can accept with "yes".
- Am I about to settle an open question indirectly? A worked example, a column comment, a default or a file that assumes one answer has already made the decision.
- Is "I don't know" being treated as an answer? Record it as an open question instead of filling the gap with a guess.
- Does this question depend on an answer I haven't heard yet? Then it waits for a later round.

## Where to look

- Questions about today's behavior that the code answers.
- "Obvious" choices made in passing.
- Placeholder values that quietly become the spec.
- Plans that read as settled when the user only nodded along.
- Scope that grew without anyone saying so.

## Guardrail

Don't turn this into asking about everything. The project's conventions and the code settle most questions, and asking those wastes the user's attention on things that were never theirs to decide. Ask in one round with a recommendation for each question, not a stream of single questions.

## Done well

Every fact in the result was looked up, and every decision has the owner's answer in their words. Anything still open is marked open, not guessed.
