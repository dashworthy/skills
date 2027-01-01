import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { db } from '../src/db.js';
import { createInvoice, listInvoices } from '../src/controllers/invoiceController.js';

beforeEach(() => db.reset());

test('a new invoice is open and listed for its customer', () => {
  createInvoice({ customerId: 7, amountCents: 5000 });
  const { body } = listInvoices(7);
  assert.equal(body.length, 1);
  assert.equal(body[0].status, 'open');
});
