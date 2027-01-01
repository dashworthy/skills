export function renderPackingSlip(order) {
  const lines = order.lines.map((line) => `[ ] ${line.qty} x ${line.name}`);
  return [`Packing slip for order #${order.id}`, ...lines, `Declared value $${(order.totalCents / 100).toFixed(2)}`].join('\n');
}
