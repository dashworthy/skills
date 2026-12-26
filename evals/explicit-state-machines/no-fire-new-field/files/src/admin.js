// Builds the admin screen's rows: what each record shows and which buttons it gets.
import { providerLabel } from './payment-provider.js';

export function orderRow(order) {
  const buttons = [];
  if (order.status === 'pending') buttons.push('pay');
  if (order.status === 'paid') buttons.push('ship');
  if (order.status !== 'cancelled') buttons.push('cancel');
  return {
    id: order.id,
    status: order.status,
    provider: order.provider ? providerLabel(order.provider) : '',
    buttons,
  };
}

export function subscriptionRow(sub, now = Date.now()) {
  let badge = 'Trial';
  if (sub.activated_at) badge = 'Active';
  if (sub.paused) badge = 'Paused';
  if (sub.canceled_at) badge = 'Canceled';
  if (!sub.activated_at && !sub.canceled_at && new Date(sub.trial_ends_at).getTime() <= now) badge = 'Expired';
  return {
    id: sub.id,
    badge,
    buttons: sub.canceled_at ? [] : [sub.paused ? 'resume' : 'pause', 'cancel'],
  };
}
