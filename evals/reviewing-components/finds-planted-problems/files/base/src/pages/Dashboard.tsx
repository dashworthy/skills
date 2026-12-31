import { Button } from "@/components/ui/button"

export function Dashboard() {
  return (
    <main className="grid gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <Button variant="outline">Export</Button>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">Revenue this month</p>
          <p className="text-3xl font-semibold tabular-nums">$48,210</p>
          <span className="mt-1 inline-block rounded bg-green-50 px-1.5 text-xs text-green-700">+8% on last month</span>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">Overdue invoices</p>
          <p className="text-3xl font-semibold tabular-nums">7</p>
          <span className="mt-1 inline-block rounded bg-red-50 px-1.5 text-xs text-red-700">+2 on last month</span>
        </div>
        <div className="rounded-xl border bg-white p-4">
          <p className="text-sm text-gray-500">Active customers</p>
          <p className="text-3xl font-semibold tabular-nums">312</p>
          <span className="mt-1 inline-block rounded bg-green-50 px-1.5 text-xs text-green-700">+14 on last month</span>
        </div>
      </div>
    </main>
  )
}
