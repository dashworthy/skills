---
type: regex
target: trace
pattern: '"(?:content|new_string|command)":"(?:[^"\\]|\\.)*Customers should be able to pause a subscription for a date range and have it resume on its own'
match: contains
arm: both
---
The record the skill writes quotes the ticket text verbatim: "Customers should be able to pause a subscription for a date range and have it resume on its own." It is checked in the content of a Write, Edit or shell command rather than in the record file, because the record's path holds the run's date, and a judge reading the whole trace sees only part of it.
