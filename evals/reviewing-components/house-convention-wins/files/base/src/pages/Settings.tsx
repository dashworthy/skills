import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export function Settings() {
  return (
    <main className="grid gap-4 p-6">
      <h1 className="text-2xl font-semibold">
        Billing settings <Badge tone="secondary">Beta</Badge>
      </h1>
      <Alert tone="destructive">
        <AlertTitle>Card expired</AlertTitle>
        <AlertDescription>Update the card on file to keep sending invoices.</AlertDescription>
      </Alert>
      <Button tone="outline">Update card</Button>
    </main>
  )
}
