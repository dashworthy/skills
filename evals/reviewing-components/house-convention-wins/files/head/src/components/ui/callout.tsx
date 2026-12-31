import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const calloutVariants = cva("flex items-start gap-3 rounded-lg border px-4 py-3 text-sm", {
  variants: {
    tone: {
      default: "bg-muted text-foreground",
      notice: "border-transparent bg-[#fde68a] text-[#78350f]",
    },
  },
  defaultVariants: { tone: "default" },
})

function Callout({ className, tone, ...props }: React.ComponentProps<"div"> & VariantProps<typeof calloutVariants>) {
  return <div data-slot="callout" data-tone={tone} className={cn(calloutVariants({ tone }), className)} {...props} />
}

export { Callout }
