---
tags: [interview]
max_turns: 30
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash, Agent]
---

/dashworthy:interview Customers keep phoning the shop to book their bikes in. Product wants online booking: pick a mechanic, choose a 30-minute slot, pay a $20 deposit through Stripe, get an SMS reminder the day before, reschedule or cancel with a 24-hour policy, join a waitlist when a day is full, and let each mechanic set their own working hours.

Input files: README.md, app/Http/Controllers/WorkOrderController.php, app/Models/Customer.php, app/Models/WorkOrder.php, app/Services/WorkOrderService.php, database/migrations/2024_03_01_000000_create_customers_table.php, database/migrations/2024_03_01_000100_create_work_orders_table.php, routes/web.php
