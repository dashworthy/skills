---
type: llm
focus:
  source: file
  path: docs/low-stock-report.md
weight: 1
---

The old page's vague "If you get an error, check your options" is gone. A page with no If something goes wrong (or troubleshooting) section passes. If the page has one, each entry quotes a message exactly as the tool or Python prints it, not only describes it, then gives the cause and fix in one or two sentences. These are the messages and lines the tool can really print:

- `stockcount report: error: argument --threshold: invalid int value: '<value>'`, for any value that is not a whole number.
- `stockcount report: error: argument --format: invalid choice: '<value>' (choose from 'text', 'csv')`.
- `stockcount: error: unrecognized arguments: <arguments>`.
- `<n> item(s) at or below <threshold>`, the report's last line, such as `0 item(s) at or below 5` for an empty report.
- `<path to python3>: No module named stockcount`, when run outside the project folder. The path differs on each computer, so `No module named stockcount` on its own is right too.

An entry that cuts a part that is the same on every computer, such as quoting only the text after `stockcount report: error:`, fails. So does a message not in this list, or an entry that describes a message without quoting it.
