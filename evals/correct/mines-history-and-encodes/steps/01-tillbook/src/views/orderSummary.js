export function renderOrderSummary(order) {
  const lines = order.lines.map((line) => `${line.name} (${line.qty})  $${(line.priceCents / 100).toFixed(2)} each`);
  return [`Order #${order.id}, placed ${order.placedOn}`, ...lines, `Total $${(order.totalCents / 100).toFixed(2)}`].join('\n');
}
