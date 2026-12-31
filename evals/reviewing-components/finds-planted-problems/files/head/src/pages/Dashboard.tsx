import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { PeriodMenu } from "@/components/ui/period-menu"
import { StatCard } from "@/components/ui/stat-card"
import "@/styles/dashboard.css"

export function Dashboard() {
  const [period, setPeriod] = useState("December 2026")

  return (
    <main className="dashboard grid gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <div className="flex items-center gap-2">
          <PeriodMenu value={period} onChange={setPeriod} />
          <Button variant="outline">
            Export <Kbd>E</Kbd>
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <StatCard title="Revenue this month" value="$48,210" footer="+8% on last month" />
        <StatCard title="Overdue invoices" isDanger footer="+2 on last month" />
        <StatCard title="Active customers" value="312" footer="+14 on last month" small />
      </div>
    </main>
  )
}
