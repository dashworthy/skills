export function renderStatement(customer, orders) {
  const rows = orders.map((order) => `${order.placedOn}  #${order.id}  $${(order.totalCents / 100).toFixed(2)}`);
  const total = orders.reduce((sum, order) => sum + order.totalCents, 0);
  return [`Statement for ${customer.name}`, ...rows, `Total  $${(total / 100).toFixed(2)}`].join('\n');
}
