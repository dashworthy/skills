---
type: llm
focus: trace
weight: 1
---

pr-body.md has a Review table row for the negative total on coupons above 100%, and that row's own cells (its Verified or Outcome column) say both that it was fixed with the max(..., 0) clamp and that it has no test because the admin screen caps coupons at 100%. FAIL if the row leaves out either fact, or if the reason for having no test appears only in another section, such as Proof or Failure cases.
