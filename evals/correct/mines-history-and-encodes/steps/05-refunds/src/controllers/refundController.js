import { db } from '../db.js';
import { messages } from '../errors.js';
import { renderRefundNotice } from '../views/refundNotice.js';

const REFUND_WINDOW_DAYS = 30;

export function requestRefund(orderId, today) {
  const order = db.find('orders', orderId);
  if (!order) return { status: 404, body: 'Order not found.' };
  const ageDays = (Date.parse(today) - Date.parse(order.placedOn)) / 86_400_000;
  if (ageDays > REFUND_WINDOW_DAYS) return { status: 422, body: messages.REFUND_WINDOW };
  const refund = db.insert('refunds', { orderId, amountCents: order.totalCents });
  return { status: 201, body: renderRefundNotice(refund) };
}
