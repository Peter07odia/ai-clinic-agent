"use client"

import { useMemo } from "react"
import { CalendarDays, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface TimeSlotStepProps {
  selectedDate: string
  selectedTime: string
  onDateSelect: (date: string) => void
  onTimeSelect: (time: string) => void
}

function getNext7Days(): { dateStr: string; label: string; dayName: string; isSaturday: boolean; isSunday: boolean }[] {
  const days: { dateStr: string; label: string; dayName: string; isSaturday: boolean; isSunday: boolean }[] = []
  const today = new Date()

  for (let i = 0; i < 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)

    const dateStr = date.toISOString().split("T")[0]
    const dayName = date.toLocaleDateString("en-CA", { weekday: "short" })
    const dayNum = date.getDate()
    const month = date.toLocaleDateString("en-CA", { month: "short" })
    const dayOfWeek = date.getDay()

    days.push({
      dateStr,
      label: `${dayName}, ${month} ${dayNum}`,
      dayName,
      isSaturday: dayOfWeek === 6,
      isSunday: dayOfWeek === 0,
    })
  }

  return days
}

function generateTimeSlots(isSaturday: boolean): { morning: string[]; afternoon: string[] } {
  const morning: string[] = []
  const afternoon: string[] = []

  // Morning: 9:00 AM to 11:30 AM (last slot)
  for (let hour = 9; hour < 12; hour++) {
    morning.push(`${hour}:00`)
    morning.push(`${hour}:30`)
  }

  // Afternoon: 1:00 PM to 4:30 PM (last slot) -- skip on Saturday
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
  const days = useMemo(() => getNext7Days(), [])

  const selectedDayInfo = days.find((d) => d.dateStr === selectedDate)
  const isSunday = selectedDayInfo?.isSunday ?? false
  const isSaturday = selectedDayInfo?.isSaturday ?? false
  const timeSlots = useMemo(
    () => (selectedDate ? generateTimeSlots(isSaturday) : { morning: [], afternoon: [] }),
    [selectedDate, isSaturday]
  )

  return (
    <div className="space-y-6">
      {/* Date Selection */}
      <div className="space-y-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            Pick a Date
          </h2>
          <p className="text-sm text-muted-foreground">
            Select from the next 7 days. Sundays are closed.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-7">
          {days.map((day) => {
            const isSelected = selectedDate === day.dateStr
            const isDisabled = day.isSunday

            return (
              <button
                key={day.dateStr}
                type="button"
                disabled={isDisabled}
                onClick={() => {
                  onDateSelect(day.dateStr)
                  // Clear time if switching dates
                  onTimeSelect("")
                }}
                aria-pressed={isSelected}
                className={cn(
                  "flex flex-col items-center gap-0.5 rounded-lg border p-3 text-sm transition-all",
                  "hover:border-primary/50 hover:bg-primary/5",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected &&
                    "border-primary bg-primary/10 text-primary ring-1 ring-primary",
                  isDisabled &&
                    "cursor-not-allowed border-muted bg-muted/50 text-muted-foreground opacity-50 hover:border-muted hover:bg-muted/50"
                )}
              >
                <CalendarDays
                  className={cn(
                    "size-4",
                    isSelected ? "text-primary" : "text-muted-foreground"
                  )}
                  aria-hidden="true"
                />
                <span className="font-medium">
                  {day.dateStr.split("-")[2]}
                </span>
                <span className="text-xs text-muted-foreground">
                  {day.dayName}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Time Selection */}
      {selectedDate && !isSunday && (
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-foreground">
              Choose a Time
            </h2>
            <p className="text-sm text-muted-foreground">
              {isSaturday
                ? "Saturday hours: 10:00 AM - 2:00 PM. Morning slots only."
                : "Available in 30-minute increments."}
            </p>
          </div>

          {/* Morning slots */}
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

          {/* Afternoon slots */}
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
