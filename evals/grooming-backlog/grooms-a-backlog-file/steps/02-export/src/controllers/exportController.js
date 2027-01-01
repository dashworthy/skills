import { db } from '../db.js';

// GET /exports/orders.csv: every order, for the accountant's spreadsheet.
export function exportOrders() {
  const rows = db.all('orders').map((order) => [order.id, order.placedOn ?? '', (order.totalCents / 100).toFixed(2)].join(','));
  return { status: 200, headers: { 'content-type': 'text/csv' }, body: ['id,placed_on,total', ...rows].join('\n') };
}
