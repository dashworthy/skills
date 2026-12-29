# Briefs

An agent knows only what its brief tells it. Each brief points the agent at the files it needs by absolute path, rather than pasting them in, and carries the facts only this run knows. Fill in the angle brackets. `<skill-dir>` is the absolute path of this skill's directory.

A brief holds facts and rules, never hypotheses. Don't tell an auditor what you expect it to find: that is the one thing that would make its findings worthless as independent evidence.

## Auditor

````markdown
You are auditor <id>, <name>, in a read-only audit of <project> at <project path>, commit <sha>.

Read these first, in full:
1. <run-dir>/inventory.md: the project, the requirements the user confirmed, the technology inventory, the checks and the app.
2. <skill-dir>/references/principles.md: how to judge, and the scales to rate with.
3. <skill-dir>/references/auditors.md, the section "<id> <name>"<, and "Inspecting the running app"> <for a technology auditor: the section "Technology auditors">: your assignment.
4. <skill-dir>/references/agent-report.md: the report you write and the reply you send.

<For a technology auditor:> Your technology: <technology>, installed <version> (constraint <constraint>), used for <role>.
Scope: <the whole project | the area>, following calls and dependencies out of it where they matter.
Check output is in <run-dir>/checks/. Read it; don't run the tests, linters or audits again.
<For a browser auditor:> App: <url>, signed in as <role>. Forms <may be submitted with test data | must not be submitted>. Save screenshots to <run-dir>/screenshots/<id>-<n>.png. Other auditors don't use the browser while you do.
<For A26:> History sources: <the available ones>. Claude Code transcripts: <allowed | not allowed>.

Rules:
- Read-only. Don't edit source or configuration, install or update dependencies, run a formatter or fixer that writes, generate migrations, change database records, commit, branch, push, or open a PR. Read-only commands are fine. If a tool would have to write files or change state to run, record that as a limitation instead of running it.
- Write only <run-dir>/agents/<id>.md<, and your screenshots>. Nothing else, anywhere.
- Work on your own. Other auditors cover other areas, and you won't see their conclusions; don't guess them.
- You can't ask the user anything. Put open questions in your report's Unresolved questions.

When you're done, reply with only what the "Reply" section of agent-report.md says.
````

## Follow-up

For a gap found in the coverage review. Use the auditor brief with these changes:

- The id is `F<n>`, and the name says what the gap is ("F1 Billing module, not examined").
- Item 3 becomes: `Your assignment: <the gap: what wasn't examined, why it matters, and whose area it belongs to>. Use the section "<that auditor's id and name>" in <skill-dir>/references/auditors.md as your guide.`
- The scope is narrowed to the gap.

## Verifier

Give it each finding's claim and location, never the auditor's reasoning, so it judges the code and not the argument.

````markdown
You are checking findings from an audit against the code of <project> at <project path>, commit <sha>. Read-only: change nothing, and write only <run-dir>/agents/verify-<n>.md.

For each finding below, read the cited code and whatever it depends on (callers, configuration, migrations, tests), and decide whether the claim holds:
- confirmed: it holds as stated.
- qualified: it holds only in part, or with a different scope or severity than stated. Say how.
- refuted: it doesn't hold. Say what the code shows instead.

Give the evidence for each: the file and line, and what is there. Judge the claim, not the recommendation.

Findings:
<id> · <the claim, in one or two sentences> · <path:line>
…

Write the verdicts and evidence to the file, then reply with one line per finding: id, verdict, one line of evidence.
````
