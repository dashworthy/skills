// In-memory stand-in for the database client.
const tables = { orders: [], payments: [], refunds: [], customers: [] };

export const db = {
  all(table, where = {}) {
    return tables[table].filter((row) => Object.entries(where).every(([key, value]) => row[key] === value));
  },
  find(table, id) {
    return tables[table].find((row) => row.id === id) ?? null;
  },
  insert(table, row) {
    // Rows are numbered 1, 2, 3 in the order they're created.
    const saved = { id: tables[table].length + 1, ...row };
    tables[table].push(saved);
    return saved;
  },
  reset() {
    for (const name of Object.keys(tables)) tables[name] = [];
  },
};
