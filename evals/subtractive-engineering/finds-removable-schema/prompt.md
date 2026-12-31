---
tags: [subtractive-engineering]
max_turns: 40
timeout_seconds: 1200
allowed_tools: [Read, Glob, Grep, Bash, Write, Skill]
---

Our workshop app has got way more complicated than it needs to be for one little bike shop. I want the database schema simpler so the queries we write get simpler, and I'm fine giving up maybe 10% of what it does if that buys us a lot. database/database.sqlite is a recent copy of production. What would you cut? Just give me the answer here, don't write a file.

Input files: README.md, composer.json, config/shop.php, config/features.php, app/Models/Concerns/BelongsToShop.php, app/Models/Shop.php, app/Models/Customer.php, app/Models/WorkOrder.php, app/Models/WorkOrderRevision.php, app/Models/Note.php, app/Models/Setting.php, app/Http/Middleware/SetCurrentShop.php, app/Observers/WorkOrderObserver.php, app/Providers/AppServiceProvider.php, app/Support/Money.php, app/Http/Controllers/Controller.php, app/Http/Controllers/WorkOrderController.php, app/Http/Controllers/NoteController.php, routes/web.php, database/migrations/2024_01_01_000000_create_shops_table.php, database/migrations/2024_01_01_000100_create_customers_table.php, database/migrations/2024_01_01_000200_create_work_orders_table.php, database/migrations/2024_01_01_000300_create_work_order_revisions_table.php, database/migrations/2024_01_01_000400_create_notes_table.php, database/migrations/2024_01_01_000500_create_settings_table.php, resources/js/Pages/WorkOrders/Index.tsx, resources/js/Pages/WorkOrders/LegacyIndex.tsx, tests/Feature/ShopIsolationTest.php, tests/Feature/WorkOrderTest.php
