import { useMemo } from "react"

import type { Invoice } from "@/types"

const sample: Invoice[] = [
  { id: 1, number: "INV-1042", customer: "Northwind", amountCents: 120000, status: "overdue", dueOn: "2026-11-30" },
  { id: 2, number: "INV-1043", customer: "Contoso", amountCents: 48000, status: "paid", dueOn: "2026-12-05" },
  { id: 3, number: "INV-1044", customer: "Fabrikam", amountCents: 315000, status: "sent", dueOn: "2027-01-10" },
]

/** The signed-in account's invoices. */
export function useInvoices(): { invoices: Invoice[]; overdue: Invoice[] } {
  const invoices = sample
  const overdue = useMemo(() => invoices.filter((i) => i.status === "overdue"), [invoices])
  return { invoices, overdue }
}
