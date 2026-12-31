import { InvoiceCard } from "@/components/InvoiceCard"
import { Button } from "@/components/ui/button"
import { useInvoices } from "@/hooks/useInvoices"

export function Invoices() {
  const { invoices } = useInvoices()

  if (invoices.length === 0) {
    return (
      <main className="grid place-items-center gap-3 p-12 text-center">
        <p className="text-gray-500">No invoices yet.</p>
        <Button>Create invoice</Button>
      </main>
    )
  }

  return (
    <main className="grid gap-4 p-6">
      {invoices.map((invoice) => (
        <InvoiceCard key={invoice.id} invoice={invoice} />
      ))}
    </main>
  )
}
