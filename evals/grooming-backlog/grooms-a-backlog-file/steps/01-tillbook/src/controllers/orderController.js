import { db } from '../db.js';
import { renderReceipt } from '../views/receipt.js';

export function showOrder(id) {
  const order = db.find('orders', id);
  if (!order) return { status: 404, body: 'Order not found.' };
  return { status: 200, body: renderReceipt(order) };
}

export function createOrder(input) {
  const totalCents = input.lines.reduce((sum, line) => sum + line.priceCents * line.qty, 0);
  return { status: 201, body: db.insert('orders', { ...input, totalCents }) };
}
