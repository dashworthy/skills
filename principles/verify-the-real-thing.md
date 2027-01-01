# Verify the real thing

> Done means you checked the real result yourself, with a check that could have failed.

## Why

Proxies say a job is done when it isn't. A subagent's "it's clean", a build that passed, and code that should render fine are all proxies. A check that can't fail is worse than none, because it gives false confidence: a database command that ignores its input makes every "nothing stored" check pass.

## Ask

- Did I look at the actual output? That means the rendered PDF, the screen in the browser, the rows in the database or the saved file, not the code that produces them.
- Could this check have failed? Prove it can. Run it once where the answer is known, confirm a failure against the version without the change, or pin today's behavior with tests that pass before you change anything.
- Am I trusting someone else's report? Run the check yourself before ticking the step.
- Is it saved, published or sent, or does it only exist in my session?
- If a check couldn't run, have I said so instead of implying it passed?

## Where to look

- "The tests pass" when no test covers the change.
- Screenshots skipped after layout changes.
- "Saved" said before the save happened.
- Results taken from a subagent without a second look.
- Evals with no comparison to the version without the change.
- Commands whose output nobody read.

## Guardrail

Verify in proportion to the risk. A typo fix doesn't need a browser session. Never verify by changing what you were told to leave alone, such as production data or someone else's records.

## Done well

Each "done" names the check that proved it and its result. Every check that couldn't run is listed as not run, with the reason.
