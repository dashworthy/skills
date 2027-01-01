import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { db } from '../src/db.js';
import { requestRefund } from '../src/controllers/refundController.js';

beforeEach(() => db.reset());

test('an order inside the window is refunded in full', () => {
  db.insert('orders', { placedOn: '2026-10-01', totalCents: 2850, lines: [] });
  const { status, body } = requestRefund(1, '2026-10-20');
  assert.equal(status, 201);
  assert.match(body, /28\.50/);
});

test('an order past the window is refused', () => {
  db.insert('orders', { placedOn: '2026-08-01', totalCents: 2850, lines: [] });
  assert.equal(requestRefund(1, '2026-10-20').status, 422);
});
