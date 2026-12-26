import { insert, find } from './db.js';
import { PAYMENT_PROVIDERS } from './payment-provider.js';

// Stored values: 'pending', 'paid', 'shipped', 'cancelled'.
export function createOrder(total) {
  return insert('orders', { total, status: 'pending', provider: null, shipped_at: null });
}

export function payOrder(id, provider) {
  const order = find('orders', id);
  if (!PAYMENT_PROVIDERS.includes(provider)) {
    throw new Error(`Unknown provider ${provider}`);
  }
  order.status = 'paid';
  order.provider = provider;
  return order;
}

export function shipOrder(id) {
  const order = find('orders', id);
  if (order.status !== 'paid') {
    throw new Error('Only paid orders can be shipped');
  }
  order.status = 'shipped';
  order.shipped_at = new Date().toISOString();
  return order;
}

export function cancelOrder(id) {
  const order = find('orders', id);
  if (order.status === 'cancelled') {
    return order;
  }
  order.status = 'cancelled';
  return order;
}
