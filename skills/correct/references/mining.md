# Mining the history

How to find a mistake's instances, group them into classes, and prove a check fails on a past one. Read only: nothing here changes the repo except the temporary worktree, which is removed at the end.

## Commits

The window is the last three months or 200 commits, whichever is fewer:

```bash
git log --since='3 months ago' -n 200 --format='%h %ad %s' --date=short
```

Commits that fixed something, or said what to use instead:

```bash
git log --since='3 months ago' -n 200 -i -E \
  --grep='fix|again|revert|instead|don.?t|do not|should|must|use [A-Za-z_]+' \
  --format='%h %ad %s' --date=short
```

Read each match with `git show --stat <sha>`, then `git show <sha>` for the ones whose files suggest a repeat. The fix is the evidence. The commit before it (`<sha>^`) still holds the mistake, which is what the proof needs.

Reverts, and what each undid:

```bash
git log --since='3 months ago' --grep='^Revert' --format='%h %s'
```

Once you know the pattern, find every commit that added or removed it. `-S` matches a string, `-G` a regular expression:

```bash
git log -S'DB::table' --format='%h %ad %s' --date=short -- app/Http/Controllers
git log -G'toFixed\(2\)' --format='%h %ad %s' --date=short -- src
```

Where the pattern still is today, for the baseline:

```bash
git grep -n -E 'toFixed\(2\)' -- src ':!src/money.js'
```

## Review comments

Only when `gh` is authenticated. `{owner}` and `{repo}` are filled in from the current repository:

```bash
gh api 'repos/{owner}/{repo}/pulls/comments?per_page=100&sort=created&direction=desc' --paginate \
  --jq '.[] | [.created_at[0:10], .path, (.body | gsub("\n"; " ") | .[0:160]), .html_url] | @tsv'
```

A comment asking for the same change on two PRs is two instances. A comment thread the author pushed back on, and won, isn't an instance.

## Agent and contributor files

```bash
git grep -n -i -E '\b(always|never|must|don.?t|do not)\b' -- \
  CLAUDE.md AGENTS.md '.cursor/rules/*' CONTRIBUTING.md '.github/*.md'
```

Each rule is one instance: someone needed it once. Look for the commits it was written to prevent.

## Workaround comments

```bash
git grep -n -i -E "(don.?t|do not|never) (call|use|import|change)|keep in sync|must match|workaround|hack" -- ':!vendor' ':!node_modules'
```

## Grouping

- Group by the rule broken, not the file. "InvoiceController queried the db" and "RefundController queried the db" are one class: controllers query through repositories.
- A commit that made the mistake and the commit that fixed it are one instance.
- Two instances make a class. Rank the classes by how often they happen times what a miss costs: data loss and security first, then behaviour users see, then shape.
- List the one-offs you set aside with their SHAs, so the user can see they were considered.

## Prove a check fails

Run the new check against the code as it was just before an instance was fixed. Use a worktree outside the repo, so nothing in the working tree changes:

```bash
fix=<sha of the commit that fixed the instance>
tmp="$(mktemp -d)"
git worktree add --detach "$tmp/before" "$fix^"

# Copy in the new check, and any config it changed, at the same paths:
cp tests/Arch/ControllersTest.php "$tmp/before/tests/Arch/"

# Reuse installed dependencies instead of installing again:
ln -s "$PWD/vendor" "$tmp/before/vendor"            # or node_modules

(cd "$tmp/before" && vendor/bin/pest tests/Arch)    # the same command CI runs; it must fail
git worktree remove --force "$tmp/before"
```

The failure must name the file that broke the rule and print the fix. Keep those lines for the reply. If it fails for another reason (a missing file, a syntax error in the older code), the proof doesn't count. Adjust the copy and run again.

Then run the check on the current code. It passes, or passes against its baseline. If the baseline would have hidden the past instance, the proof doesn't count: the past instance must not be in it.

If no commit holds the mistake (the only instances are review comments fixed before merge), write the bad lines into a scratch copy of the current code, run the check there, and say in the reply that the proof is a reconstruction.
