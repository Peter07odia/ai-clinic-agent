"use client"

import { useEffect, useMemo, useState } from "react"
import { Ban, CalendarDays, Lock, RotateCcw, Sun, Sunset } from "lucide-react"
import { toast } from "sonner"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { formatAppointmentTime } from "@/lib/booking/dashboard-display"

interface Provider {
  id: string
  name: string
}
interface DaySlot {
  id: string
  startAt: string
  status: "open" | "held" | "booked" | "blocked"
  patientName: string | null
}

function todayKey() {
  // Today's date in the clinic timezone, as YYYY-MM-DD.
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date())
  return parts // en-CA gives YYYY-MM-DD
}

function isAfternoon(iso: string) {
  const h = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Toronto",
      hour: "numeric",
      hour12: false,
    }).format(new Date(iso))
  )
  return h >= 12
}

export function DayView({ providers }: { providers: Provider[] }) {
  const [providerId, setProviderId] = useState(providers[0]?.id ?? "")
  const [date, setDate] = useState(todayKey())
  const [slots, setSlots] = useState<DaySlot[]>([])
  const [loading, setLoading] = useState(false)
  const [busy, setBusy] = useState(false)

  async function load() {
    if (!providerId || !date) return
    setLoading(true)
    try {
      const res = await fetch(`/api/staff/slots?provider=${providerId}&date=${date}`)
      const data = await res.json()
      setSlots(res.ok ? (data.slots ?? []) : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [providerId, date])

  const counts = useMemo(() => {
    const c = { open: 0, booked: 0, blocked: 0 }
    for (const s of slots) {
      if (s.status === "open") c.open++
      else if (s.status === "booked" || s.status === "held") c.booked++
      else if (s.status === "blocked") c.blocked++
    }
    return c
  }, [slots])

  const morning = slots.filter((s) => !isAfternoon(s.startAt))
  const afternoon = slots.filter((s) => isAfternoon(s.startAt))

  async function mutate(action: "block" | "unblock", slotIds: string[]) {
    if (slotIds.length === 0) return
    setBusy(true)
    const res = await fetch("/api/staff/slots", {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action, slotIds }),
    })
    setBusy(false)
    if (!res.ok) {
      toast.error("Could not update. Try again.")
      return
    }
    const { changed } = await res.json()
    toast.success(
      action === "block"
        ? `Blocked ${changed} slot${changed === 1 ? "" : "s"}`
        : `Reopened ${changed} slot${changed === 1 ? "" : "s"}`
    )
    load()
  }

  function blockRestOfDay() {
    const now = Date.now()
    const ids = slots
      .filter((s) => s.status === "open" && new Date(s.startAt).getTime() >= now)
      .map((s) => s.id)
    if (ids.length === 0) {
      toast.info("No open slots left today to block.")
      return
    }
    mutate("block", ids)
  }

  return (
    <div className="space-y-5">
      {/* Controls: doctor + date */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {providers.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setProviderId(p.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                providerId === p.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              )}
            >
              {p.name}
            </button>
          ))}
        </div>
        <div className="flex items-end gap-2">
          <div className="space-y-1">
            <label htmlFor="day-date" className="text-xs font-medium text-muted-foreground">
              Date
            </label>
            <Input
              id="day-date"
              type="date"
              value={date}
              min={todayKey()}
              onChange={(e) => setDate(e.target.value)}
              className="w-40"
            />
          </div>
        </div>
      </div>

      {/* Summary + bulk action */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <Badge variant="outline" className="border-primary/25 bg-primary/10 text-primary">
            {counts.open} open
          </Badge>
          <Badge variant="outline" className="border-secondary/20 bg-secondary/10 text-secondary">
            {counts.booked} booked
          </Badge>
          <Badge variant="outline" className="border-border bg-muted text-muted-foreground">
            {counts.blocked} blocked
          </Badge>
        </div>
        {date === todayKey() && counts.open > 0 && (
          <Button size="sm" variant="outline" disabled={busy} onClick={blockRestOfDay}>
            <Ban className="size-4" /> Block rest of today
          </Button>
        )}
      </div>

      {loading ? (
        <Card className="p-10 text-center text-sm text-muted-foreground">Loading…</Card>
      ) : slots.length === 0 ? (
        <Card className="items-center p-10 text-center">
          <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
            <CalendarDays className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-medium text-foreground">No slots this day</p>
            <p className="mt-1 text-sm text-muted-foreground">
              This doctor has no generated availability for the selected date.
            </p>
          </div>
        </Card>
      ) : (
        <>
          <SlotGroup
            icon={Sun}
            label="Morning"
            slots={morning}
            busy={busy}
            onBlock={(id) => mutate("block", [id])}
            onUnblock={(id) => mutate("unblock", [id])}
          />
          <SlotGroup
            icon={Sunset}
            label="Afternoon"
            slots={afternoon}
            busy={busy}
            onBlock={(id) => mutate("block", [id])}
            onUnblock={(id) => mutate("unblock", [id])}
          />
        </>
      )}
    </div>
  )
}

function SlotGroup({
  icon: Icon,
  label,
  slots,
  busy,
  onBlock,
  onUnblock,
}: {
  icon: typeof Sun
  label: string
  slots: DaySlot[]
  busy: boolean
  onBlock: (id: string) => void
  onUnblock: (id: string) => void
}) {
  if (slots.length === 0) return null
  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
        <Icon className="size-4 text-primary" aria-hidden="true" />
        {label}
      </div>
      <Card className="divide-y divide-border p-0">
        {slots.map((s) => (
          <SlotRow
            key={s.id}
            slot={s}
            busy={busy}
            onBlock={() => onBlock(s.id)}
            onUnblock={() => onUnblock(s.id)}
          />
        ))}
      </Card>
    </div>
  )
}

function SlotRow({
  slot,
  busy,
  onBlock,
  onUnblock,
}: {
  slot: DaySlot
  busy: boolean
  onBlock: () => void
  onUnblock: () => void
}) {
  const time = formatAppointmentTime(slot.startAt)
  const isBooked = slot.status === "booked" || slot.status === "held"

  return (
    <div className="grid grid-cols-[5rem_1fr_auto] items-center gap-3 px-4 py-3">
      <div
        className={cn(
          "font-medium tabular-nums",
          slot.status === "blocked" ? "text-muted-foreground line-through" : "text-primary"
        )}
      >
        {time}
      </div>

      <div className="min-w-0 text-sm">
        {isBooked ? (
          <span className="text-foreground">
            <span className="font-medium">{slot.patientName ?? "Booked"}</span>
            <span className="text-muted-foreground"> · confirmed patient</span>
          </span>
        ) : slot.status === "blocked" ? (
          <span className="text-muted-foreground">Blocked — not bookable</span>
        ) : (
          <span className="text-muted-foreground">Open for booking</span>
        )}
      </div>

      <div className="flex items-center gap-2">
        {isBooked ? (
          <span
            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
            title="Cancel the booking from Today/Upcoming to free this time"
          >
            <Lock className="size-3.5" aria-hidden="true" /> Booked
          </span>
        ) : slot.status === "blocked" ? (
          <Button size="sm" variant="outline" disabled={busy} onClick={onUnblock}>
            <RotateCcw className="size-4" /> Reopen
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={onBlock}
            className="text-destructive hover:text-destructive"
          >
            <Ban className="size-4" /> Block
          </Button>
        )}
      </div>
    </div>
  )
}
