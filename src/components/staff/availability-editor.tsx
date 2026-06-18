"use client"

import { useEffect, useMemo, useState } from "react"
import { Check, Plus, Settings, Trash2 } from "lucide-react"
import { toast } from "sonner"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"

interface Provider {
  id: string
  name: string
  location_id: string
}
interface AppointmentType {
  id: string
  name: string
  default_minutes: number
}
interface DayRow {
  weekday: number // 0 = Sunday
  label: string
  on: boolean
  start: string
  end: string
  slotMinutes: number
}
interface ExceptionRow {
  id: string
  date: string
  reason: string
}

// weekday index 0..6 = Sun..Sat (matches Postgres extract(dow)).
const WEEK_LABELS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
const TIME_OPTIONS = (() => {
  const out: string[] = []
  for (let m = 7 * 60; m <= 18 * 60; m += 30) {
    const h = Math.floor(m / 60)
    const mm = m % 60
    out.push(`${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`)
  }
  return out
})()
const SLOT_LENGTHS = [10, 15, 20, 30, 45, 60]

function defaultWeek(): DayRow[] {
  // Mon–Fri open 09:00–16:00, 30-min slots; weekends off.
  return WEEK_LABELS.map((label, weekday) => ({
    weekday,
    label,
    on: weekday >= 1 && weekday <= 5,
    start: "09:00",
    end: "16:00",
    slotMinutes: 30,
  }))
}

function fmtTime(t: string) {
  const [h, m] = t.split(":").map(Number)
  const ap = h >= 12 ? "PM" : "AM"
  const h12 = h % 12 || 12
  return `${h12}:${String(m).padStart(2, "0")} ${ap}`
}
function slotsFor(row: DayRow) {
  if (!row.on) return 0
  const [sh, sm] = row.start.split(":").map(Number)
  const [eh, em] = row.end.split(":").map(Number)
  const mins = eh * 60 + em - (sh * 60 + sm)
  return mins > 0 ? Math.floor(mins / row.slotMinutes) : 0
}

export function AvailabilityEditor() {
  const [providers, setProviders] = useState<Provider[]>([])
  const [types, setTypes] = useState<AppointmentType[]>([])
  const [providerId, setProviderId] = useState<string>("")
  const [week, setWeek] = useState<DayRow[]>(defaultWeek())
  const [exceptions, setExceptions] = useState<ExceptionRow[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  // Load providers + types once.
  useEffect(() => {
    let active = true
    fetch("/api/staff/providers")
      .then((r) => r.json())
      .then((data) => {
        if (!active) return
        setProviders(data.providers ?? [])
        setTypes(data.types ?? [])
        if (data.providers?.[0]) setProviderId(data.providers[0].id)
      })
      .finally(() => active && setLoading(false))
    return () => {
      active = false
    }
  }, [])

  // Load the selected provider's existing schedule.
  useEffect(() => {
    if (!providerId) return
    let active = true
    fetch(`/api/staff/availability?provider=${providerId}`)
      .then((r) => r.json())
      .then((data: { templates: TemplateRow[]; exceptions: ExceptionApiRow[] }) => {
        if (!active) return
        const base = defaultWeek().map((d) => ({ ...d, on: false }))
        for (const t of data.templates ?? []) {
          const row = base.find((d) => d.weekday === t.weekday)
          if (row) {
            row.on = true
            row.start = t.start_time.slice(0, 5)
            row.end = t.end_time.slice(0, 5)
            row.slotMinutes = t.slot_minutes
          }
        }
        // If the provider has no templates yet, fall back to a sensible default.
        setWeek(data.templates?.length ? base : defaultWeek())
        setExceptions(
          (data.exceptions ?? []).map((e) => ({
            id: e.id,
            date: e.date,
            reason: e.reason ?? "",
          }))
        )
      })
    return () => {
      active = false
    }
  }, [providerId])

  const weeklyTotal = useMemo(
    () => week.reduce((sum, d) => sum + slotsFor(d), 0),
    [week]
  )

  function update(weekday: number, patch: Partial<DayRow>) {
    setWeek((w) => w.map((d) => (d.weekday === weekday ? { ...d, ...patch } : d)))
  }

  async function save() {
    if (!providerId) return
    setSaving(true)
    const res = await fetch("/api/staff/availability", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        providerId,
        appointmentTypeId: types[0]?.id ?? null,
        week: week.map(({ weekday, on, start, end, slotMinutes }) => ({
          weekday,
          on,
          start,
          end,
          slotMinutes,
        })),
        exceptions: exceptions
          .filter((e) => e.date)
          .map((e) => ({ date: e.date, reason: e.reason || undefined })),
      }),
    })
    setSaving(false)
    if (!res.ok) {
      toast.error("Could not save the schedule. Try again.")
      return
    }
    toast.success("Schedule saved and slots regenerated")
  }

  if (loading) return <p className="text-sm text-muted-foreground">Loading…</p>
  if (providers.length === 0)
    return (
      <Card className="p-8 text-center text-sm text-muted-foreground">
        No providers found for your location.
      </Card>
    )

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-3 rounded-xl bg-primary/5 p-4">
        <Settings className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-sm text-primary">
          <b>Set weekly hours once.</b> The system turns them into bookable slots
          automatically — you never enter individual appointments. Add exceptions
          below to close specific dates.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {providers.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setProviderId(p.id)}
              className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                providerId === p.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {p.name}
            </button>
          ))}
        </div>
        <Badge variant="secondary">≈ {weeklyTotal} bookable slots / week</Badge>
      </div>

      <Card className="divide-y divide-border overflow-hidden p-0">
        {week.map((row) => (
          <div
            key={row.weekday}
            className={`flex flex-wrap items-center gap-4 px-4 py-3 ${row.on ? "" : "bg-muted/40"}`}
          >
            <button
              type="button"
              onClick={() => update(row.weekday, { on: !row.on })}
              className="flex w-32 items-center gap-3"
              aria-pressed={row.on}
            >
              <span
                className={`relative h-5 w-9 shrink-0 rounded-full transition-colors ${row.on ? "bg-primary" : "bg-muted-foreground/30"}`}
              >
                <span
                  className={`absolute top-0.5 size-4 rounded-full bg-white shadow transition-all ${row.on ? "left-4" : "left-0.5"}`}
                />
              </span>
              <span className={`text-sm font-medium ${row.on ? "text-foreground" : "text-muted-foreground"}`}>
                {row.label}
              </span>
            </button>

            {row.on ? (
              <div className="flex flex-1 flex-wrap items-center gap-2">
                <TimeSelect value={row.start} onChange={(v) => update(row.weekday, { start: v })} options={TIME_OPTIONS} />
                <span className="text-sm text-muted-foreground">to</span>
                <TimeSelect value={row.end} onChange={(v) => update(row.weekday, { end: v })} options={TIME_OPTIONS.filter((t) => t > row.start)} />
                <span className="ml-1 text-sm text-muted-foreground">in</span>
                <select
                  value={row.slotMinutes}
                  onChange={(e) => update(row.weekday, { slotMinutes: Number(e.target.value) })}
                  className="rounded-md border border-border bg-card px-2 py-1.5 text-sm"
                >
                  {SLOT_LENGTHS.map((s) => (
                    <option key={s} value={s}>
                      {s} min
                    </option>
                  ))}
                </select>
                <Badge variant="secondary" className="ml-auto">
                  {slotsFor(row)} slots
                </Badge>
              </div>
            ) : (
              <span className="flex-1 text-sm text-muted-foreground">
                Closed — tap the toggle to open this day
              </span>
            )}
          </div>
        ))}
      </Card>

      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-foreground">Exceptions</p>
          <p className="text-sm text-muted-foreground">
            Close specific dates (holidays, time off). These override weekly hours.
          </p>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setExceptions((e) => [...e, { id: crypto.randomUUID(), date: "", reason: "" }])}
        >
          <Plus className="size-4" /> Add date
        </Button>
      </div>

      <div className="space-y-2.5">
        {exceptions.length === 0 ? (
          <p className="text-sm text-muted-foreground">No exceptions set.</p>
        ) : (
          exceptions.map((ex) => (
            <Card key={ex.id} className="flex flex-wrap items-end gap-3 p-3.5">
              <div className="w-44 space-y-1">
                <label className="text-xs font-medium text-foreground">Date to close</label>
                <Input
                  type="date"
                  value={ex.date}
                  onChange={(e) =>
                    setExceptions((list) => list.map((x) => (x.id === ex.id ? { ...x, date: e.target.value } : x)))
                  }
                />
              </div>
              <div className="min-w-44 flex-1 space-y-1">
                <label className="text-xs font-medium text-foreground">Reason</label>
                <Input
                  placeholder="e.g. Vacation"
                  value={ex.reason}
                  onChange={(e) =>
                    setExceptions((list) => list.map((x) => (x.id === ex.id ? { ...x, reason: e.target.value } : x)))
                  }
                />
              </div>
              <Button
                size="icon"
                variant="outline"
                onClick={() => setExceptions((list) => list.filter((x) => x.id !== ex.id))}
                className="text-destructive hover:text-destructive"
                aria-label="Remove exception"
              >
                <Trash2 className="size-4" />
              </Button>
            </Card>
          ))
        )}
      </div>

      <Button onClick={save} disabled={saving}>
        <Check className="size-4" /> {saving ? "Saving…" : "Save schedule"}
      </Button>
    </div>
  )
}

interface TemplateRow {
  weekday: number
  start_time: string
  end_time: string
  slot_minutes: number
}
interface ExceptionApiRow {
  id: string
  date: string
  reason: string | null
}

function TimeSelect({
  value,
  onChange,
  options,
}: {
  value: string
  onChange: (v: string) => void
  options: string[]
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-md border border-border bg-card px-2 py-1.5 text-sm"
    >
      {options.map((t) => (
        <option key={t} value={t}>
          {fmtTime(t)}
        </option>
      ))}
    </select>
  )
}
