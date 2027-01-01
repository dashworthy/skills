import { db } from '../db.js';
import { renderRefundNotice } from '../views/refundNotice.js';

export function requestRefund(orderId) {
  const order = db.find('orders', orderId);
  if (!order) return { status: 404, body: 'Order not found.' };
  const refund = db.insert('refunds', { orderId, amountCents: order.totalCents, on: new Date().toISOString().slice(0, 10) });
  return { status: 201, body: renderRefundNotice(refund) };
}
