import { db } from '../db.js';

export function listInvoices(customerId) {
  return { status: 200, body: db.all('invoices', { customerId }) };
}

export function createInvoice(input) {
  return { status: 201, body: db.insert('invoices', { ...input, status: 'open' }) };
}
