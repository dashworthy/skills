import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { db } from '../src/db.js';
import { createOrder, showOrder } from '../src/controllers/orderController.js';

beforeEach(() => db.reset());

test('an order total is the sum of its lines', () => {
  const { body } = createOrder({
    customerId: 1,
    placedOn: '2026-10-01',
    lines: [
      { name: 'Mug', priceCents: 1200, qty: 2 },
      { name: 'Tea', priceCents: 450, qty: 1 },
    ],
  });
  assert.equal(body.totalCents, 2850);
});

test('a missing order is a 404', () => {
  assert.equal(showOrder(99).status, 404);
});
