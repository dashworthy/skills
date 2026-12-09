# How others score change risk

Why the model in SKILL.md looks the way it does. Read this when the user questions the method, or when tuning the rubric. Each source is linked; numbers were taken from the linked pages in December 2026.

## Four families

| Family | Examples | Strength | Weakness |
|---|---|---|---|
| Models trained on defects or incidents | [Kamei et al. 2013](https://sail.cs.queensu.ca/data/pdfs/TSE_ALarge-ScaleEmpiricalStudyOfJust-in-TimeQualityAssurance.pdf), [Meta's Diff Risk Score](https://engineering.fb.com/2025/08/06/developer-tools/diff-risk-score-drs-ai-risk-aware-software-development-meta/) ([paper](https://arxiv.org/html/2410.06351v1)), [DRS-OSS](https://arxiv.org/html/2511.21964v2) | Learns which signals matter from real failures | Needs incident history; misses whole classes of change (Meta's model does poorly on config changes) |
| Review-effort and size scores | [Qodo PR-Agent](https://qodo-merge-docs.qodo.ai/tools/review) and [CodeRabbit](https://docs.coderabbit.ai/pr-reviews/walkthroughs) 1–5 effort, [LinearB estimated review time](https://linearb.io/blog/how-to-add-estimated-review-time), [size labelers](https://github.com/noqcks/pull-request-size) XS–XXL | Cheap and easy to read | Measures how hard a PR is to review, not how dangerous it is to ship |
| Path and content rules | [gitStream risk labels](https://linearb.io/blog/pr-labeling), [strong_migrations](https://github.com/ankane/strong_migrations), [Squawk](https://docs.coderabbit.ai/tools/squawk.md) | Explainable and deterministic | Only knows the rules someone wrote |
| Change-management matrices | [ServiceNow risk calculation](https://www.servicenow.com/docs/r/it-service-management/configure-risk-change-mgmt.html) | Highest risk wins; routine changes skip assessment | A questionnaire, not built for diffs |

## Signals with evidence behind them

- **Diffusion and experience.** How many files, directories and subsystems a change spreads across, and how experienced the author is, predicted failure on Bell Labs' 5ESS updates ([Mockus & Weiss 2000](https://dblp1.uni-trier.de/rec/journals/bell/MockusW00.html)) and across 11 projects in Kamei et al.'s 14 change metrics (size LA/LD/LT, diffusion NS/ND/NF/entropy, purpose FIX, history NDEV/AGE/NUC, experience EXP/REXP/SEXP).
- **Relative churn, not absolute.** Churn normalised by file size and time predicted defect density on Windows Server 2003 with 89% accuracy; raw line counts predicted poorly ([Nagappan & Ball 2005](https://microsoft.com/en-us/research/?p=151819)).
- **Prior incidents and criticality.** Meta's baseline model uses lines changed relative to file size, file count, authors on the touched files, prior incidents in the file or folder, a high-criticality-service flag, and whether the author created the file.
- **Ownership.** Files with many minor contributors had more failures ([Bird et al.](https://www.microsoft.com/en-us/research/?p=161465)), though [replications](https://arxiv.org/pdf/2405.15665) found weaker effects. This skill leaves author experience out: it is noisy and feels punitive.
- **Small changes.** Google's guidance favours small CLs because they are easier to review and to roll back ([eng-practices](https://google.github.io/eng-practices/review/developer/small-cls.html)); [Graphite](https://graphite.com/blog/the-ideal-pr-is-50-lines-long) found 50-line PRs merge about 40% faster than 250-line ones.
- **Unsafe migrations.** Migration linters exist because drops, renames, type changes and indexes on busy tables cause downtime and data loss; they block those operations by default.

## How the numbers are shown and used

- **Scales:** a probability (Meta, DRS-OSS), a percentile within the organisation (Meta's freeze gates block the riskiest 5%, 10% or 50%), 1–10 with 7 or more as high ([CodeScene delivery risk](https://docs.enterprise.codescene.io/latest/guides/pm/risk.html)), 1–5 effort (Qodo, CodeRabbit), tiers (ServiceNow, gitStream).
- **Combining:** weighted regression (Kamei, Meta), a weighted questionnaire against thresholds, or highest-risk-wins (ServiceNow), first-matching rule (gitStream), a model's judgement (Qodo, CodeRabbit, Meta's Llama version).
- **Process:** Meta shows the score with its reasons and the actions that would lower it, and gates deploys during freezes; CodeScene recommends a review depth; gitStream routes high-risk paths to extra reviewers and auto-approves docs-only changes.

## Known limits

- **Precision is low even for the best models.** DRS-OSS flags at precision 0.49: half the flagged changes were fine. Meta's baseline catches 18.7% of incidents at its strictest gate. A low score never means safe.
- **Size alone misleads.** It conflates effort with danger; this skill keeps them separate.
- **Gaming.** Thresholds invite splitting PRs to slip under them or hiding risky code in harmless-looking paths. Reading the diff, not just the paths, is the defence.
- **No history here.** Without an incident tracker, history comes from `git log` (hotspots, reverts), capped at one point so it never dominates.

## What this skill takes from each

| Choice | From |
|---|---|
| Severity is the max of criticality and data, not a sum | ServiceNow's highest-risk-wins |
| Floors for destructive migrations, backfills, auth and payments | Migration linters; gitStream's high-risk paths |
| Size counted on hand-written lines only, and reported apart from risk | Nagappan & Ball; the effort-vs-danger split |
| Diffusion folded into size and blast radius | Mockus & Weiss; Kamei |
| Hotspots and reverts as a +1 | Kamei's history metrics; Meta's prior incidents; CodeScene hotspots |
| Reasons and "would lower it" beside every score | Meta's review UI |
| A 0–10 scale with five tiers | CodeScene's 1–10; ServiceNow and gitStream tiers |
