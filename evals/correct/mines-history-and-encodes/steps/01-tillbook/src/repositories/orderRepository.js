import { db } from '../db.js';

export const orderRepository = {
  find(id) {
    return db.find('orders', id);
  },
  forCustomer(customerId) {
    return db.all('orders', { customerId });
  },
  create(order) {
    return db.insert('orders', order);
  },
};
