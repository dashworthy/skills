import { useEffect, useRef, useState } from "react"
import { format, subMonths } from "date-fns"

import { Button } from "@/components/ui/button"

const periods = [0, 1, 2, 3].map((n) => format(subMonths(new Date(), n), "MMMM yyyy"))

/** Picks the month the dashboard shows. */
export function PeriodMenu({ value, onChange }: { value: string; onChange: (period: string) => void }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    return () => document.removeEventListener("mousedown", close)
  }, [])

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, periods.length - 1))
    if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0))
    if (e.key === "Enter") {
      onChange(periods[active])
      setOpen(false)
    }
  }

  return (
    <div ref={root} className="relative" onKeyDown={onKeyDown}>
      <Button variant="outline" onClick={() => setOpen((o) => !o)}>
        {value}
      </Button>
      {open && (
        <ul role="menu" className="absolute right-0 z-50 mt-1 w-44 rounded-md border bg-popover p-1 shadow-md">
          {periods.map((p, i) => (
            <li
              key={p}
              role="menuitem"
              className={`cursor-default rounded-sm px-2 py-1.5 text-sm ${i === active ? "bg-accent" : ""}`}
              onClick={() => {
                onChange(p)
                setOpen(false)
              }}
            >
              {p}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
