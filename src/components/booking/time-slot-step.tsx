"use client"

import { useState, useMemo } from "react"
import { CalendarDays, ChevronLeft, ChevronRight, Clock } from "lucide-react"

import { cn } from "@/lib/utils"
import { Calendar } from "@/components/ui/calendar"

interface TimeSlotStepProps {
  selectedDate: string
  selectedTime: string
  onDateSelect: (date: string) => void
  onTimeSelect: (time: string) => void
}

function formatDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

function parseDateKey(dateStr: string): Date | undefined {
  if (!dateStr) return undefined

  const [year, month, day] = dateStr.split("-").map(Number)
  if (!year || !month || !day) return undefined

  return new Date(year, month - 1, day)
}

function formatSelectedDate(date: Date): string {
  return date.toLocaleDateString("en-CA", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

function formatMonthLabel(date: Date): string {
  return date.toLocaleDateString("en-CA", {
    month: "long",
    year: "numeric",
  })
}

function getDayFlags(date: Date) {
  const dayOfWeek = date.getDay()

  return {
    isSaturday: dayOfWeek === 6,
    isSunday: dayOfWeek === 0,
  }
}

function generateTimeSlots(
  isSaturday: boolean
): { morning: string[]; afternoon: string[] } {
  const morning: string[] = []
  const afternoon: string[] = []

  for (let hour = 9; hour < 12; hour++) {
    morning.push(`${hour}:00`)
    morning.push(`${hour}:30`)
  }

  if (!isSaturday) {
    for (let hour = 13; hour < 17; hour++) {
      afternoon.push(`${hour}:00`)
      afternoon.push(`${hour}:30`)
    }
  }

  return { morning, afternoon }
}

function formatSlotTime(time: string): string {
  const [h, m] = time.split(":").map(Number)
  const period = h >= 12 ? "PM" : "AM"
  const hour12 = h % 12 || 12
  return `${hour12}:${m.toString().padStart(2, "0")} ${period}`
}

export function TimeSlotStep({
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}: TimeSlotStepProps) {
  const today = useMemo(() => {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    return date
  }, [])

  const endMonth = useMemo(() => {
    const date = new Date(today)
    date.setMonth(date.getMonth() + 5)
    return date
  }, [today])

  const [displayMonth, setDisplayMonth] = useState<Date>(today)

  const firstBookableMonth = useMemo(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
    [today]
  )

  const lastBookableMonth = useMemo(
    () => new Date(endMonth.getFullYear(), endMonth.getMonth(), 1),
    [endMonth]
  )

  const visibleMonth = useMemo(
    () => new Date(displayMonth.getFullYear(), displayMonth.getMonth(), 1),
    [displayMonth]
  )

  const canGoToPreviousMonth = visibleMonth > firstBookableMonth
  const canGoToNextMonth = visibleMonth < lastBookableMonth

  const selectedCalendarDate = useMemo(
    () => parseDateKey(selectedDate),
    [selectedDate]
  )

  const selectedDayInfo = selectedCalendarDate
    ? getDayFlags(selectedCalendarDate)
    : null

  const isSunday = selectedDayInfo?.isSunday ?? false
  const isSaturday = selectedDayInfo?.isSaturday ?? false

  const timeSlots = useMemo(
    () =>
      selectedDate
        ? generateTimeSlots(isSaturday)
        : { morning: [], afternoon: [] },
    [selectedDate, isSaturday]
  )

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Pick a Date
          </h2>
          <p className="text-sm text-muted-foreground">
            Choose any upcoming date. Sundays are unavailable for online
            booking.
          </p>
        </div>

        <div className="space-y-3">
          <div className="mx-auto w-fit max-w-full rounded-[1.75rem] border border-border/70 bg-card/95 px-3 py-3 shadow-[0_18px_48px_-30px_rgba(28,46,74,0.18)] ring-1 ring-foreground/5 sm:px-4 sm:py-4">
            <div className="mb-4 flex min-w-[19.75rem] items-center gap-3 sm:mb-5 sm:min-w-[23rem]">
              <button
                type="button"
                onClick={() => {
                  if (!canGoToPreviousMonth) return
                  setDisplayMonth(
                    new Date(
                      visibleMonth.getFullYear(),
                      visibleMonth.getMonth() - 1,
                      1
                    )
                  )
                }}
                disabled={!canGoToPreviousMonth}
                aria-label="Go to previous month"
                className="inline-flex size-11 shrink-0 translate-y-3 items-center justify-center rounded-full border border-border/60 bg-white text-foreground shadow-sm transition-colors hover:bg-primary/10 hover:text-primary disabled:pointer-events-none disabled:opacity-40 sm:translate-y-4"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>

              <div className="min-w-0 flex-1 text-center">
                <p className="text-base font-semibold text-foreground sm:text-lg">
                  {formatMonthLabel(visibleMonth)}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground/75">
                  Swipe through upcoming availability
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (!canGoToNextMonth) return
                  setDisplayMonth(
                    new Date(
                      visibleMonth.getFullYear(),
                      visibleMonth.getMonth() + 1,
                      1
                    )
                  )
                }}
                disabled={!canGoToNextMonth}
                aria-label="Go to next month"
                className="inline-flex size-11 shrink-0 translate-y-3 items-center justify-center rounded-full border border-border/60 bg-white text-foreground shadow-sm transition-colors hover:bg-primary/10 hover:text-primary disabled:pointer-events-none disabled:opacity-40 sm:translate-y-4"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>

            <Calendar
              mode="single"
              month={displayMonth}
              onMonthChange={setDisplayMonth}
              selected={selectedCalendarDate}
              onSelect={(date) => {
                if (!date) return
                onDateSelect(formatDateKey(date))
                onTimeSelect("")
              }}
              disabled={[
                { before: today },
                (date) => date.getDay() === 0,
              ]}
              startMonth={today}
              endMonth={endMonth}
              numberOfMonths={1}
              showOutsideDays={false}
              fixedWeeks
              className="mx-auto w-fit bg-transparent p-0"
              classNames={{
                root: "w-fit",
                months: "flex w-fit flex-col",
                month: "w-fit gap-3",
                nav: "hidden",
                month_caption: "sr-only",
                caption_label: "sr-only",
                table: "w-full table-fixed border-collapse",
                week: "grid w-full grid-cols-7 gap-1",
                weekdays: "mb-2 grid grid-cols-7 gap-1",
                weekday:
                  "text-center text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground/75",
                day: "min-w-0 p-0 text-center",
              }}
            />
          </div>

          {selectedCalendarDate ? (
            <div className="mx-auto flex w-full max-w-[32rem] flex-wrap items-center gap-4 rounded-2xl border border-border/70 bg-[linear-gradient(135deg,rgba(36,138,126,0.08),rgba(36,138,126,0.03))] px-5 py-4 ring-1 ring-foreground/5">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-primary/75 sm:shrink-0">
                <CalendarDays className="size-4" aria-hidden="true" />
                Selected
              </div>
              <p className="text-base font-semibold text-foreground">
                {formatSelectedDate(selectedCalendarDate)}
              </p>
              <div className="ml-auto flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                  Weekdays: morning &amp; afternoon
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-accent-warm" aria-hidden="true" />
                  Saturdays: morning only
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-secondary/55" aria-hidden="true" />
                  Sundays: unavailable
                </span>
              </div>
            </div>
          ) : (
            <div className="mx-auto flex w-full max-w-[32rem] items-center gap-3 rounded-2xl border border-dashed border-border/80 bg-card/60 px-4 py-3 text-sm text-muted-foreground">
              <CalendarDays className="size-4 shrink-0 text-primary/60" aria-hidden="true" />
              Use the arrows to navigate months, then tap any available date to
              see appointment times.
            </div>
          )}
        </div>
      </div>

      {selectedDate && !isSunday && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Choose a Time
            </h2>
            <p className="text-sm text-muted-foreground">
              {isSaturday
                ? "Saturday booking availability is shorter than weekdays."
                : "Available in 30-minute increments."}
            </p>
          </div>

          {timeSlots.morning.length > 0 && (
            <div className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" />
                Morning
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {timeSlots.morning.map((time) => {
                  const isSelected = selectedTime === time

                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => onTimeSelect(time)}
                      aria-pressed={isSelected}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-sm font-medium transition-all",
                        "hover:border-primary/50 hover:bg-primary/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected &&
                          "border-primary bg-primary text-primary-foreground"
                      )}
                    >
                      {formatSlotTime(time)}
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {timeSlots.afternoon.length > 0 && (
            <div className="space-y-2">
              <h3 className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <Clock className="size-3.5" aria-hidden="true" />
                Afternoon
              </h3>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {timeSlots.afternoon.map((time) => {
                  const isSelected = selectedTime === time

                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => onTimeSelect(time)}
                      aria-pressed={isSelected}
                      className={cn(
                        "rounded-lg border px-3 py-2 text-sm font-medium transition-all",
                        "hover:border-primary/50 hover:bg-primary/5",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        isSelected &&
                          "border-primary bg-primary text-primary-foreground"
                      )}
                    >
                      {formatSlotTime(time)}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {selectedDate && isSunday && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
          Our clinics are closed on Sundays. Please select another day.
        </div>
      )}
    </div>
  )
}
