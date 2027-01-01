import { db } from '../db.js';

export const invoiceRepository = {
  forCustomer(customerId) {
    return db.all('invoices', { customerId });
  },
  create(invoice) {
    return db.insert('invoices', invoice);
  },
};
