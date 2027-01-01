import { customerRepository } from '../repositories/customerRepository.js';
import { orderRepository } from '../repositories/orderRepository.js';
import { renderCustomerBalance } from '../views/customerBalance.js';

export function showBalance(customerId) {
  const customer = customerRepository.find(customerId);
  if (!customer) return { status: 404, body: 'Customer not found.' };
  return { status: 200, body: renderCustomerBalance(customer, orderRepository.forCustomer(customerId)) };
}
