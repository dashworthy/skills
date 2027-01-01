import type { ReactNode } from "react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { formatMoney } from "@/lib/format"
import type { Invoice } from "@/types"

type Props = {
  invoice: Invoice
  title?: ReactNode
  subtitle?: ReactNode
  headerRight?: ReactNode
  footer?: ReactNode
}

/** One invoice in the list. */
export function InvoiceCard({ invoice, title, subtitle, headerRight, footer }: Props) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle>{title ?? invoice.number}</CardTitle>
            <CardDescription>{subtitle ?? invoice.customer}</CardDescription>
          </div>
          {headerRight ?? <Badge variant={invoice.status === "overdue" ? "destructive" : "secondary"}>{invoice.status}</Badge>}
        </div>
      </CardHeader>
      <CardContent className="text-2xl font-semibold tabular-nums">{formatMoney(invoice.amountCents)}</CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  )
}
