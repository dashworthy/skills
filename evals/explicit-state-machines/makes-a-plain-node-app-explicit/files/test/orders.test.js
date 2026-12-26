import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { reset } from '../src/db.js';
import { createOrder, payOrder, shipOrder, cancelOrder } from '../src/orders.js';
import { orderRow } from '../src/admin.js';

beforeEach(reset);

test('a paid order ships', () => {
  const order = createOrder(40);
  payOrder(order.id, 'card');
  assert.equal(shipOrder(order.id).status, 'shipped');
});

test('a pending order does not ship', () => {
  const order = createOrder(40);
  assert.throws(() => shipOrder(order.id), /Only paid orders/);
});

test('a pending order shows pay and cancel', () => {
  assert.deepEqual(orderRow(createOrder(40)).buttons, ['pay', 'cancel']);
});

test('cancelling twice keeps it cancelled', () => {
  const order = createOrder(40);
  cancelOrder(order.id);
  assert.equal(cancelOrder(order.id).status, 'cancelled');
});
