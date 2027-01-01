import { db } from '../db.js';

export const customerRepository = {
  find(id) {
    return db.find('customers', id);
  },
  create(customer) {
    return db.insert('customers', customer);
  },
};
