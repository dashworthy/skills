export function renderReceipt(order) {
  const lines = order.lines.map((line) => `${line.qty} x ${line.name}  $${((line.priceCents * line.qty) / 100).toFixed(2)}`);
  return ['Tillbook receipt', ...lines, `Total  $${(order.totalCents / 100).toFixed(2)}`, 'Thank you for shopping with us.'].join('\n');
}
