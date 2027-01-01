import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatMoney } from '../src/money.js';

test('formats cents as dollars with thousands separators', () => {
  assert.equal(formatMoney(123456), '$1,234.56');
});
