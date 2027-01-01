export function renderQuote(quote) {
  const lines = quote.lines.map((line) => `${line.name}  $${(line.priceCents / 100).toFixed(2)}`);
  const discount = Math.round(quote.subtotalCents * quote.discountRate);
  return [
    `Quote for ${quote.customerName}, valid until ${quote.validUntil}`,
    ...lines,
    `Subtotal  $${(quote.subtotalCents / 100).toFixed(2)}`,
    `Discount  $${(discount / 100).toFixed(2)}`,
    `Total     $${((quote.subtotalCents - discount) / 100).toFixed(2)}`,
  ].join('\n');
}
