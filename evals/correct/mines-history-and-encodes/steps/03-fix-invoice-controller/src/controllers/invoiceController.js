import { invoiceRepository } from '../repositories/invoiceRepository.js';

export function listInvoices(customerId) {
  return { status: 200, body: invoiceRepository.forCustomer(customerId) };
}

export function createInvoice(input) {
  return { status: 201, body: invoiceRepository.create({ ...input, status: 'open' }) };
}
