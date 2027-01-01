export function renderRefundNotice(refund) {
  return `A refund of $${(refund.amountCents / 100).toFixed(2)} for order #${refund.orderId} is on its way.`;
}
