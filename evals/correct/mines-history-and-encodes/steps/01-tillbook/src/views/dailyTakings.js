export function renderDailyTakings(day, payments) {
  const card = payments.filter((payment) => payment.method === 'card').reduce((sum, payment) => sum + payment.amountCents, 0);
  const cash = payments.filter((payment) => payment.method === 'cash').reduce((sum, payment) => sum + payment.amountCents, 0);
  return [`Takings for ${day}`, `Card  $${(card / 100).toFixed(2)}`, `Cash  $${(cash / 100).toFixed(2)}`, `Total $${((card + cash) / 100).toFixed(2)}`].join('\n');
}
