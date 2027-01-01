---
name: scoring-pr-risk
description: Score how risky a pull request or branch is to ship, from 0 (a copy change) to 10 (a destructive schema change with a data migration and no way back), with a tier, the reasons tied to files, and what would lower it; or rank several PRs or branches, or every open PR, by that score. Reads the real diff and history. Use whenever the user asks how risky a PR, branch or change is, whether it is safe to merge or deploy, which PRs need the closest review, to triage, rank or order PRs by risk, or to label PRs by risk, even if they don't say "score".
argument-hint: "[PR numbers, branch names, or 'all open'] [-post]"
---

# Scoring PR risk

Say this first: `Using the scoring-pr-risk skill for <PR, branch, or "all open PRs">.`

The score answers one question: **if this change is wrong, how bad is it, and how hard is it to undo?** It is not review effort. A one-line `DROP COLUMN` is small and severe; a 2,000-line lockfile is large and harmless. Size is reported, but it never drives the score on its own.

## Options

| Asked for | Does |
|---|---|
| nothing | Scores the current branch against its base |
| one PR number or branch | Scores that one |
| several PRs or branches | Scores each, then ranks them in one table |
| "all open", "every PR", "the queue" | `gh pr list --state open`, scores each, ranks them |
| `-post`, or "post it", "label them" | Also comments on each PR and sets a `risk:<tier>` label (see Posting) |

Without `-post` or an explicit ask, nothing leaves this session: no comment, no label, no push. Posting is visible to the whole team.

## 1. Gather the evidence

For each PR or branch:

- **Base:** the PR's base (`gh pr view <n> --json baseRefName,headRefName,title,number`), else the repo's default branch, else `main`. Compare with the three-dot diff (`git diff <base>...<head>`) so only this branch's work counts. For a PR whose branch isn't local, use `gh pr diff <n>` and `gh pr diff <n> --name-only`.
- **Files:** `git diff --stat` and `--name-status`, then read the full diff of every file that isn't generated (see the rubric).
- **Tests:** which test files changed, and whether they exercise the changed logic.
- **History:** for the touched files, commits in the last 90 days and any revert (`git log --since=90.days --format=%s -- <files>`).
- **Mitigations in the diff:** a feature flag around the new path, a migration split into expand and contract steps, a `down()` that really restores data.

Read the code, not just the paths. A file under `auth/` that only renames a variable is not an auth change, and a `Helpers.php` that changes who may refund an invoice is one.

## 2. Score

Score four dimensions from 0 to 5 with [references/rubric.md](references/rubric.md), which has the bands, the path and content signals per stack, and calibration anchors:

| Dimension | Asks |
|---|---|
| **Criticality (C)** | What does it touch? Copy and docs 0 … auth, payments, personal data, infrastructure, secrets 5 |
| **Data and reversibility (D)** | What happens to stored data, and can it be undone? No data change 0 … destructive or irreversible 5 |
| **Blast radius (B)** | How far does a mistake reach? One leaf screen 0 … a contract other services or every page depend on 5 |
| **Size and spread (S)** | XS 0 … XXL 5 on hand-written lines, +1 when it spreads across three or more areas |

Then combine, in this order:

1. **Base** = `max(C, D) + floor(max(B, S) / 2)`. Severity takes the highest of criticality and data, never their sum, so one severe factor can't be diluted and many small ones can't add up to danger.
2. **Adjust:** +1 when changed logic has no test that exercises it (not for copy, docs or config values). +1 when a touched file is a hotspot (10 or more commits in 90 days) or was reverted in that time. −1 for a mitigation in the diff: a feature flag off by default, expand-and-contract migration steps, a tested rollback.
3. **Clamp** to 0–10.
4. **Floors**, which win over everything above:
   - Auth, permissions, payments or secrets changed in behaviour: at least **4**.
   - Any backfill or data rewrite, or any destructive schema change (drop, rename, type change): at least **6**.
   - A destructive schema change together with a data migration, without expand-and-contract steps: at least **8**.

| Score | Tier | What it suggests |
|---|---|---|
| 0–1 | **Trivial** | One reviewer; fine to fast-track |
| 2–3 | **Low** | Normal review |
| 4–5 | **Medium** | An owner of the area reviews; tests required |
| 6–7 | **High** | Two reviewers including an owner; a rollout plan; deploy in working hours |
| 8–10 | **Critical** | A written rollback plan, a staged migration, a scheduled deploy window |

The suggestions are what the tier usually calls for. If the project already defines review or deploy rules (CODEOWNERS, a CONTRIBUTING section, a release checklist), quote those instead.

## 3. Report

One block per PR or branch:

```markdown
### <PR #n or branch>: <title> · **High, 6/10**

| Dimension | Score | Why |
|---|---|---|
| Criticality | 4 | `app/Policies/InvoicePolicy.php`: who may update an invoice |
| Data and reversibility | 0 | No migration or data write |
| Blast radius | 3 | The policy guards every invoice edit route |
| Size and spread | 0 | XS: 1 line in 1 file |
| Adjustments | +1 | No test covers the new condition |
| Floor | 4 | Permissions changed |

**Drivers:** the 1–3 facts that set the score, each with its file and line. For a Trivial or Low score, also say what the change leaves alone: logic, stored data, permissions.
**Would lower it:** concrete changes, each with the tier it would reach (add a test for support staff → Medium; put it behind a flag → …).
**Size:** XS (1 line, 1 file). Separate from risk.

Heuristic from the diff and history, not a guarantee: a low score never means safe.
```

Keep every line of the block. The **Size:** line stays even though size is also a row in the table: it is where the reader sees size apart from risk.

When there is more than one, put a ranking table first, highest score first. Break ties by `max(C, D)`, then by size:

```markdown
| Rank | PR or branch | Tier | Score | Top driver | Size |
|---|---|---|---|---|---|
| 1 | #42 Money in cents | Critical | 9 | Drops `invoices.amount` after a backfill, no way back | M |
| 2 | #40 Support can edit invoices | High | 6 | Widens `InvoicePolicy::update` | XS |
```

Every number in the report comes from the diff or `git log`. When something couldn't be checked (no history in a shallow clone, a PR whose diff `gh` couldn't fetch), say so in that PR's block and score only on what was read.

## Posting

Only when asked. For each PR:

1. **Comment:** write the PR's block to a temp file, starting with the line `<!-- scoring-pr-risk -->`. If a comment from an earlier run starts with that marker (`gh api repos/{owner}/{repo}/issues/<n>/comments`), update it with `gh api -X PATCH repos/{owner}/{repo}/issues/comments/<id> -F body=@<file>`; otherwise `gh pr comment <n> --body-file <file>`.
2. **Label:** create any missing `risk:trivial`, `risk:low`, `risk:medium`, `risk:high`, `risk:critical` labels (`gh label create`), remove any other `risk:*` label from the PR, then add the new one with `gh pr edit <n> --add-label`.

Report which PRs were commented on and labelled, with links.

## What this does not do

- Review the code for bugs. A score says how much a mistake would cost, not whether there is one; for bugs, use a code review.
- Block a merge or change branch protection.
- Learn from past incidents. It reads `git log`, not an incident tracker. If the user names areas that have caused incidents, treat them as hotspots.

## Red flags

| Thought | Reality |
|---|---|
| "It's one line, so it's Trivial." | Size never sets the tier. Read what the line does. |
| "2,000 lines changed, this must be High." | Lockfiles, snapshots and generated files don't count toward size. |
| "The migration has a `down()`, so it's reversible." | A `down()` that re-adds a dropped column doesn't bring the data back. |
| "Criticality 4 and data 4 makes 8." | Severity is the max, not the sum. Floors handle the dangerous combinations. |
| "Nobody asked, but a label would help." | Posting only when asked. |
| "I'll call it Low to be safe on the noise." | Score what the diff shows, and say what would lower it. |

## Principles

These come from the shared library in [`principles/`](../../principles/README.md). Open one when a decision turns on it.

- [Match care to reversibility](../../principles/match-care-to-reversibility.md): the score is the cost of a mistake and how hard it is to undo. Severity is the max, not the sum, and size never sets the tier. It posts only when asked.
- [Claims need evidence](../../principles/claims-need-evidence.md): every reason is tied to a file.

## References

- [references/rubric.md](references/rubric.md): bands for each dimension, the path and content signals per stack, and calibration anchors.
- [references/research.md](references/research.md): how others score change risk, and why this model is built the way it is.
