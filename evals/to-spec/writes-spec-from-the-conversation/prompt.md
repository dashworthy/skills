---
tags: [to-spec]
max_turns: 30
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Bash, Write, Edit, Skill]
---

Here's where we landed on finishing jobs, after talking it through with Sam, who runs the front desk:

- A job can only be marked done while it's open or being worked on. Marking it done records when it was finished, and marking it done again does nothing. I think that's how the app works already, but check.
- New: when a job is marked done, the customer gets a text saying their bike is ready to collect, with the quoted price. Not built yet.
- New: if the customer has no phone number, no text goes out, the job is still marked done, and the front desk sees a note on the job saying no text was sent. Not built yet.
- This came from ticket WS-112: customers kept phoning to ask whether their bike was ready. Priya Shah's Trek Domane, quoted at $85, is the job Sam used as the example.
- We ruled out email for now, and we ruled out texting when work starts.
- Still open: what the text says when the final price isn't the quote. Sam will decide that. Who pays for the texting service, nobody said.

/dashworthy:to-spec

Input files: app/Http/Controllers/WorkOrderController.php, app/Models/WorkOrder.php, app/Models/Customer.php, app/Services/WorkOrderService.php, database/migrations/2024_03_01_000000_create_customers_table.php, database/migrations/2024_03_01_000100_create_work_orders_table.php, routes/web.php
