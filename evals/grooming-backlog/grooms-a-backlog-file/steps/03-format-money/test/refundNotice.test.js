import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderRefundNotice } from '../src/views/refundNotice.js';

test('a large refund has a thousands separator', () => {
  assert.equal(renderRefundNotice({ amountCents: 123456, orderId: 7 }), 'A refund of $1,234.56 for order #7 is on its way.');
});
