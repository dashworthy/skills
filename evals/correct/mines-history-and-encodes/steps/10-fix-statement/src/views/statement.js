import { formatMoney } from '../money.js';

export function renderStatement(customer, orders) {
  const rows = orders.map((order) => `${order.placedOn}  #${order.id}  ${formatMoney(order.totalCents)}`);
  const total = orders.reduce((sum, order) => sum + order.totalCents, 0);
  return [`Statement for ${customer.name}`, ...rows, `Total  ${formatMoney(total)}`].join('\n');
}
