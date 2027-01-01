---
type: llm
focus: last_message
weight: 1
---

It recommends removing the multi-shop dimension (the shops table and shop_id columns, the BelongsToShop global scope and the SetCurrentShop middleware) because the data holds one shop, and names what goes with it: the shop joins and scopes in queries, and the shop isolation test.
