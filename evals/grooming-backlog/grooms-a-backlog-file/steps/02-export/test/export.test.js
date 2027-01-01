import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { db } from '../src/db.js';
import { exportOrders } from '../src/controllers/exportController.js';

beforeEach(() => db.reset());

test('exports one CSV row per order', () => {
  db.insert('orders', { placedOn: '2025-03-01', totalCents: 2850, lines: [] });
  assert.equal(exportOrders().body, 'id,placed_on,total\n1,2025-03-01,28.50');
});
