import { orderRepository } from '../repositories/orderRepository.js';

export function exportOrders(customerId) {
  const rows = orderRepository.forCustomer(customerId).map((order) => [order.id, order.placedOn, order.totalCents].join(','));
  return { status: 200, body: ['id,placed_on,total_cents', ...rows].join('\n') };
}
