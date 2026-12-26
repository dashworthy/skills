import { insert, find } from './db.js';

const DAY = 24 * 60 * 60 * 1000;

export function startTrial(customer, now = Date.now()) {
  return insert('subscriptions', {
    customer,
    trial_ends_at: new Date(now + 14 * DAY).toISOString(),
    activated_at: null,
    canceled_at: null,
    paused: false,
  });
}

export function activate(id, now = Date.now()) {
  const sub = find('subscriptions', id);
  sub.activated_at = new Date(now).toISOString();
  return sub;
}

export function pause(id) {
  const sub = find('subscriptions', id);
  sub.paused = true;
  return sub;
}

export function resume(id) {
  const sub = find('subscriptions', id);
  sub.paused = false;
  return sub;
}

export function cancel(id, now = Date.now()) {
  const sub = find('subscriptions', id);
  sub.canceled_at = new Date(now).toISOString();
  return sub;
}

export function canUseProduct(sub, now = Date.now()) {
  if (sub.canceled_at) return false;
  if (sub.paused) return false;
  if (sub.activated_at) return true;
  return new Date(sub.trial_ends_at).getTime() > now;
}
