// An in-memory store standing in for the database. Rows are plain objects.
export const db = { orders: new Map(), subscriptions: new Map(), nextId: 1 };

export function insert(table, row) {
  const id = db.nextId++;
  const record = { id, ...row };
  db[table].set(id, record);
  return record;
}

export function find(table, id) {
  return db[table].get(id) ?? null;
}

export function reset() {
  db.orders.clear();
  db.subscriptions.clear();
  db.nextId = 1;
}
