// Order pages are public links sent to customers: /orders/<id>.
export const routes = {
  'GET /orders/:id': 'orderController.showOrder',
  'POST /orders': 'orderController.createOrder',
  'POST /orders/:id/refund': 'refundController.requestRefund',
  'POST /webhooks/stripe': 'payments/stripeWebhook.handle',
};
