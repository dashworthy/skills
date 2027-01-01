export function renderCustomerBalance(customer, orders) {
  const owed = orders.filter((order) => !order.paid).reduce((sum, order) => sum + order.totalCents, 0);
  const paid = orders.filter((order) => order.paid).reduce((sum, order) => sum + order.totalCents, 0);
  return `${customer.name}: $${(owed / 100).toFixed(2)} owed, $${(paid / 100).toFixed(2)} paid to date`;
}
