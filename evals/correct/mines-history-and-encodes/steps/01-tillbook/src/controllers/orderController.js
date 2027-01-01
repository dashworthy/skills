import { orderRepository } from '../repositories/orderRepository.js';
import { renderOrderSummary } from '../views/orderSummary.js';

export function showOrder(id) {
  const order = orderRepository.find(id);
  if (!order) return { status: 404, body: 'Order not found.' };
  return { status: 200, body: renderOrderSummary(order) };
}

export function createOrder(input) {
  const totalCents = input.lines.reduce((sum, line) => sum + line.priceCents * line.qty, 0);
  return { status: 201, body: orderRepository.create({ ...input, totalCents }) };
}
