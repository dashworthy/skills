import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { reset } from '../src/db.js';
import { startTrial, activate, pause, cancel, canUseProduct } from '../src/subscriptions.js';

beforeEach(reset);

test('a trial can use the product', () => {
  assert.equal(canUseProduct(startTrial('ada')), true);
});

test('a paused subscription cannot', () => {
  const sub = startTrial('ada');
  activate(sub.id);
  assert.equal(canUseProduct(pause(sub.id)), false);
});

test('a canceled subscription cannot', () => {
  const sub = startTrial('ada');
  assert.equal(canUseProduct(cancel(sub.id)), false);
});
