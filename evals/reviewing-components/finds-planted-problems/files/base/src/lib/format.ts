/** Formats an amount in cents as money, e.g. 4821000 -> "$48,210.00". */
export function formatMoney(cents: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(cents / 100)
}
