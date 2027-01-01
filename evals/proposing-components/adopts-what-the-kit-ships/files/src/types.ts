export type Invoice = {
  id: number
  number: string
  customer: string
  amountCents: number
  status: "draft" | "sent" | "overdue" | "paid"
  dueOn: string
}
