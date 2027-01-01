# Claims need evidence

> Every finding points at the code or data that shows it, says how sure it is, and has survived a check that could have disproved it.

## Why

A finding without evidence costs the reader a round of checking, and one wrong finding makes them doubt the rest. File names, docs, manifests and "best practice" are claims about the code, not evidence of what it does. A check carried out by the same mind that raised the finding tends to confirm it.

## Ask

- Where is it? Give the file and line, the query and its rows, or the command and its output.
- How sure am I?
  - **Verified:** I saw it happen, or it follows from the code with nothing assumed.
  - **Suspected:** the code points to it, but it rests on something I couldn't check.
  - **Speculative:** it depends on how the project is used or will grow.
- What would disprove it, and did I look? For example: is it handled somewhere else, or is the package actually imported?
- Is it missing, or did I just not find it? Show the search.
- Who checked it? Brief a reviewer with the facts and the rules, never with your suspicion, so its verdict is its own.

## Where to look

- "The README says it does this."
- "It's in the manifest, so it's used."
- Gaps reported before the code was read.
- Severity copied from the person who raised it.
- Scores that imply a measurement nobody made.
- Areas reported as fine that nobody examined.

## Guardrail

Evidence should match the claim's weight. A small observation needs a pointer, not a proof. Don't invent precision: "Not assessed" is an honest rating, and a guess isn't.

## Done well

Each significant finding has its location and its confidence. Important ones were checked by someone other than the one who raised them. The report says what wasn't examined.
