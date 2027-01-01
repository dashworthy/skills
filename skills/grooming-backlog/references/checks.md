# Checks

How to read the backlog, how to check each reason for closing, and how to close. Everything here reads, except the closing commands in the last section, which run only for approved items.

## Reading the backlog

Use whatever reaches what the user pointed at:

- **A GitHub repo, label, milestone or search:** `gh issue list --repo <owner/repo> --state open --limit 500 --json number,title,labels,assignees,createdAt,updatedAt,author,url` with `--label`, `--milestone` or `--search` to match. Read each item with `gh issue view <n> --repo <owner/repo> --comments --json title,body,comments,reactionGroups,labels,assignees,createdAt,updatedAt,url`. Linked PRs: `gh pr list --repo <owner/repo> --state all --search "<n> in:body"`.
- **Jira, Linear or another tracker:** the connector's search and read tools, with the filter, view or project the user gave. Read comments and links too. If the connector can't read comments, say so: closing without them is guessing.
- **A file** (a Markdown or CSV export, a JSON dump): read it, and keep its format when you change it.

If the session can read the backlog but not change it, say so before step 2. The skill then proposes, and the user applies.

## Checking each reason

Run these in the repository the backlog is about. If it isn't checked out, say so: Done, Obsolete, Superseded and Can't reproduce can't be verified, so those items become Ask.

**Done.** Find the code that does it, and the change that added it:

```bash
git grep -n -i '<the feature, in the code's words>'
git log -S'<a name the feature would add>' --format='%h %ad %s' --date=short
gh pr list --state merged --search '<the feature> in:title,body' --limit 20
```

Cite the file and line, or the commit or PR. If it's cheap to run (a CLI command, a test, an endpoint on a local server), run it and quote the output.

**Duplicate.** Search the backlog, open and closed, for the same outcome in other words: the page, the table, the user and the verb, not only the title. Two items are duplicates when finishing one would finish the other. Keep the one with more context (the clearer outcome, the reporter's case, the discussion), and note what only the other one has.

**Superseded.** Find the later change or decision that replaced the approach: a commit or PR that solved the problem another way, or a decision record, spec or ADR. Cite it.

**Obsolete.** Check that what the item is about still exists, and find the commit that removed it:

```bash
git log --diff-filter=D --format='%h %ad %s' --date=short -- '<path it names>'
git log -S'<the integration, endpoint or dependency>' --format='%h %ad %s' --date=short
```

A search that finds nothing is evidence only if you say what you searched for.

**Can't reproduce.** Run the item's steps on the current code and record the commit (`git rev-parse --short HEAD`). If the steps are missing or you can't run them, it isn't this reason: the item is Keep, or Ask for the steps.

**No demand.** Check every sign of demand, and list what you checked: reactions, comments after the first week, items or PRs that link to it, duplicates pointing at it, a customer or ticket named in it. Close only when all of them are absent and you couldn't state an outcome in step 2. Mark it **judgment** in the table.

**Won't do.** Find the decision that rules it out: `git grep -n -i '<the topic>' -- 'docs/decisions/*' 'docs/adr/*' '*.md'`, a spec's out-of-scope list, or a comment from the product owner on the item. Cite it.

## Signs it's still wanted

For Keep, say what shows the item is still needed: the code still lacks it (with the search), the bug still fails (with the run), a recent duplicate, reactions, or a customer named in it.

## Closing

Only items the user approved. Comment first, then close, then read the item back:

```bash
gh issue comment <n> --repo <owner/repo> --body-file <comment.md>
gh issue close <n> --repo <owner/repo> --reason "completed"      # Done, Can't reproduce
gh issue close <n> --repo <owner/repo> --reason "not planned"    # every other reason
gh issue view <n> --repo <owner/repo> --json state,stateReason
```

For a duplicate, the comment links the kept item (`Duplicate of #<kept>`), and anything only the duplicate had goes on the kept item as a comment. In another tracker, use its closest resolution (Done, Duplicate, Won't Do, Cannot Reproduce). In a file, mark the item closed in the file's own way and add the comment under it.
