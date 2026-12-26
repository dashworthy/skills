// Which provider took the payment. Set once when the order is paid; never changes.
export const PAYMENT_PROVIDERS = ['card', 'paypal', 'invoice'];

export function providerLabel(provider) {
  return { card: 'Card', paypal: 'PayPal', invoice: 'Invoice' }[provider] ?? provider;
}
