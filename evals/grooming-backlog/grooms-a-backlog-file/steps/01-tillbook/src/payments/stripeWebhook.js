import { db } from '../db.js';

// Stripe calls this when a card payment settles. Retries reuse the same event id.
export function handle(event) {
  if (event.type !== 'charge.succeeded') return { status: 200 };
  db.insert('payments', { orderId: Number(event.data.metadata.orderId), method: 'card', amountCents: event.data.amount });
  return { status: 200 };
}
