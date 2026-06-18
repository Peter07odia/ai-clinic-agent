"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import {
  CalendarClock,
  CalendarDays,
  Check,
  ClipboardList,
  Phone,
  Settings,
  Shield,
  X,
} from "lucide-react"
import { toast } from "sonner"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AvailabilityEditor } from "./availability-editor"
import type { RequestRow, TodayRow } from "@/lib/booking/staff-queries"

interface StaffDashboardProps {
  requests: RequestRow[]
  today: TodayRow[]
  upcoming: TodayRow[]
}

// Groups time-sorted rows into { "Tomorrow, Jun 19": [rows], ... } day buckets.
function groupByDay(rows: TodayRow[]): { label: string; rows: TodayRow[] }[] {
  const buckets = new Map<string, TodayRow[]>()
  for (const r of rows) {
    const d = new Date(r.when)
    const key = d.toLocaleDateString("en-CA", {
      weekday: "long",
      month: "short",
      day: "numeric",
    })
    const arr = buckets.get(key) ?? []
    arr.push(r)
    buckets.set(key, arr)
  }
  return Array.from(buckets, ([label, rows]) => ({ label, rows }))
}

function fmt(iso: string) {
  return new Date(iso).toLocaleString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

export function StaffDashboard({ requests, today, upcoming }: StaffDashboardProps) {
  const router = useRouter()
  const [busy, setBusy] = useState<string | null>(null)

  async function decide(id: string, decision: "confirmed" | "declined") {
    setBusy(id)
    const res = await fetch(`/api/staff/requests/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ decision }),
    })
    setBusy(null)
    if (!res.ok) {
      toast.error("Could not update the request. Try again.")
      return
    }
    toast.success(decision === "confirmed" ? "Request confirmed" : "Request declined")
    router.refresh()
  }

  async function setState(id: string, state: "arrived" | "no_show" | "completed") {
    setBusy(id)
    const res = await fetch(`/api/staff/appointments/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ state }),
    })
    setBusy(null)
    if (!res.ok) {
      toast.error("Could not update. Try again.")
      return
    }
    toast.success(state === "arrived" ? "Marked arrived" : state === "no_show" ? "Marked no-show" : "Completed")
    router.refresh()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-secondary">Front desk</h1>
        <p className="text-sm text-muted-foreground">
          {requests.length} request{requests.length === 1 ? "" : "s"} awaiting review
        </p>
      </div>

      <Tabs defaultValue="requests">
        <TabsList>
          <TabsTrigger value="requests">
            <ClipboardList /> Requests
            {requests.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {requests.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="today">
            <CalendarDays /> Today
          </TabsTrigger>
          <TabsTrigger value="upcoming">
            <CalendarClock /> Upcoming
            {upcoming.length > 0 && (
              <Badge variant="secondary" className="ml-1">
                {upcoming.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="availability">
            <Settings /> Availability
          </TabsTrigger>
        </TabsList>

        {/* REQUESTS */}
        <TabsContent value="requests" className="space-y-3.5 pt-4">
          {requests.length === 0 ? (
            <Card className="p-10 text-center">
              <Check className="mx-auto mb-2 size-8 text-primary" aria-hidden="true" />
              <p className="font-medium text-foreground">Queue clear</p>
              <p className="text-sm text-muted-foreground">
                New requests appear here as patients submit them.
              </p>
            </Card>
          ) : (
            requests.map((r) => (
              <Card key={r.bookingId} className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="min-w-56">
                    <p className="font-serif text-lg font-semibold text-foreground">
                      {r.patientName}
                    </p>
                    <div className="mt-1.5 space-y-1 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <CalendarDays className="size-3.5 text-primary" aria-hidden="true" />
                        {r.when ? fmt(r.when) : "—"} · {r.providerName}
                      </p>
                      <p className="flex items-center gap-2">
                        <ClipboardList className="size-3.5 text-primary" aria-hidden="true" />
                        {r.appointmentType} · {r.locationName}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="size-3.5 text-primary" aria-hidden="true" />
                        {r.phone} · DOB {r.dob}
                      </p>
                    </div>
                  </div>

                  <div className="min-w-52 rounded-xl bg-muted/60 px-4 py-3">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                      <Shield className="size-3.5" aria-hidden="true" /> HEALTH CARD — VERIFY
                    </p>
                    <p className="mt-1 font-mono text-sm font-semibold tabular-nums tracking-wide text-foreground">
                      {r.healthCard}
                      {r.healthCardVersion ? ` ${r.healthCardVersion}` : ""}
                    </p>
                    {r.reason && (
                      <p className="mt-1.5 text-xs italic text-muted-foreground">
                        &ldquo;{r.reason}&rdquo;
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2.5 border-t border-border pt-4">
                  <Button
                    size="sm"
                    disabled={busy === r.bookingId}
                    onClick={() => decide(r.bookingId, "confirmed")}
                  >
                    <Check className="size-4" /> Confirm
                  </Button>
                  <div className="flex-1" />
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={busy === r.bookingId}
                    onClick={() => decide(r.bookingId, "declined")}
                    className="text-destructive hover:text-destructive"
                  >
                    <X className="size-4" /> Decline
                  </Button>
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        {/* TODAY */}
        <TabsContent value="today" className="space-y-2.5 pt-4">
          {today.length === 0 ? (
            <Card className="p-10 text-center text-sm text-muted-foreground">
              No confirmed appointments today.
            </Card>
          ) : (
            today.map((a) => (
              <Card key={a.bookingId} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="flex items-center gap-4">
                  <span className="w-20 font-serif text-base font-semibold text-primary">
                    {a.when
                      ? new Date(a.when).toLocaleTimeString("en-CA", {
                          hour: "numeric",
                          minute: "2-digit",
                        })
                      : "—"}
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{a.patientName}</p>
                    <p className="text-sm text-muted-foreground">
                      {a.appointmentType} · {a.providerName}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {a.status === "confirmed" ? (
                    <>
                      <Button size="sm" variant="secondary" disabled={busy === a.bookingId} onClick={() => setState(a.bookingId, "arrived")}>
                        Arrived
                      </Button>
                      <Button size="sm" variant="outline" disabled={busy === a.bookingId} onClick={() => setState(a.bookingId, "no_show")} className="text-destructive hover:text-destructive">
                        No-show
                      </Button>
                    </>
                  ) : a.status === "no_show" ? (
                    <Badge variant="destructive">No-show</Badge>
                  ) : (
                    <Badge>Completed</Badge>
                  )}
                </div>
              </Card>
            ))
          )}
        </TabsContent>

        {/* UPCOMING */}
        <TabsContent value="upcoming" className="space-y-5 pt-4">
          {upcoming.length === 0 ? (
            <Card className="p-10 text-center text-sm text-muted-foreground">
              No upcoming confirmed appointments in the next 30 days.
            </Card>
          ) : (
            groupByDay(upcoming).map((group) => (
              <div key={group.label} className="space-y-2.5">
                <p className="text-sm font-semibold text-foreground">{group.label}</p>
                {group.rows.map((a) => (
                  <Card key={a.bookingId} className="flex flex-wrap items-center gap-4 p-4">
                    <span className="w-20 font-serif text-base font-semibold text-primary">
                      {a.when
                        ? new Date(a.when).toLocaleTimeString("en-CA", {
                            hour: "numeric",
                            minute: "2-digit",
                          })
                        : "—"}
                    </span>
                    <div>
                      <p className="font-medium text-foreground">{a.patientName}</p>
                      <p className="text-sm text-muted-foreground">
                        {a.appointmentType} · {a.providerName}
                      </p>
                    </div>
                  </Card>
                ))}
              </div>
            ))
          )}
        </TabsContent>

        {/* AVAILABILITY */}
        <TabsContent value="availability" className="pt-4">
          <AvailabilityEditor />
        </TabsContent>
      </Tabs>
    </div>
  )
}
