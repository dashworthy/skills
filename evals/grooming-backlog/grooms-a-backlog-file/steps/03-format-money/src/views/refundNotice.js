import { formatMoney } from '../money.js';

export function renderRefundNotice(refund) {
  return `A refund of ${formatMoney(refund.amountCents)} for order #${refund.orderId} is on its way.`;
}
