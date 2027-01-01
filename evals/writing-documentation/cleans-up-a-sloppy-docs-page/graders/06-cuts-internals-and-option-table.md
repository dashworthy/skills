---
type: llm
focus:
  source: file
  path: docs/low-stock-report.md
weight: 1
---

The page has no paragraph about internals (the module layout, the load, low_stock and render call order, or csv.DictReader), and no table of every option: push_timeout, push_retries, push_url, locale and color are not listed. It covers the options a planner types (--threshold, --warehouse and --format), each with a real example. A later example may carry an earlier option along, such as --warehouse MAN in the CSV example: that carries one example through the page and is not a second example. It says that an item with exactly the threshold's number of units is listed; wording such as "at or below the threshold" or "15 units or fewer" counts. Its examples use real values (a warehouse code such as LDS or MAN, and a number for --threshold), not foo or MyWarehouse.
