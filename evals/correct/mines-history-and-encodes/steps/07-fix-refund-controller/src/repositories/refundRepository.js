import { db } from '../db.js';

export const refundRepository = {
  create(refund) {
    return db.insert('refunds', refund);
  },
};
