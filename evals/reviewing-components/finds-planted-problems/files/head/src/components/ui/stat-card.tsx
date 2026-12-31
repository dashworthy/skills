import type { ReactNode } from "react"

import { useInvoices } from "@/hooks/useInvoices"
import type { Invoice } from "@/types"

type Props = {
  title: string
  value?: ReactNode
  headerRight?: ReactNode
  footer?: ReactNode
  isDanger?: boolean
  small?: boolean
  overdueFrom?: Invoice[]
  className?: string
}

/** A tile on the dashboard: a label, a big number and a change line. */
export function StatCard({ title, value, headerRight, footer, isDanger, small, overdueFrom }: Props) {
  const { overdue } = useInvoices()
  const shown = value ?? (overdueFrom ?? overdue).length

  return (
    <div className={`rounded-xl border border-[#e5e7eb] bg-white ${small ? "p-3" : "p-4"}`}>
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>
        {headerRight}
      </div>
      <p className={`${small ? "text-xl" : "text-3xl"} font-semibold tabular-nums ${isDanger ? "text-red-600" : ""}`}>{shown}</p>
      {footer && <div className="mt-1 text-xs text-gray-500">{footer}</div>}
    </div>
  )
}
