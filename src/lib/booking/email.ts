import "server-only"
import { Resend } from "resend"

const CLINIC_TIME_ZONE = "America/Toronto"
const CLINIC_NAME = "Valley View Medical Centre"

// Lazily construct the client so a missing key doesn't crash at import time.
function client(): Resend | null {
  const key = process.env.RESEND_API_KEY
  if (!key) return null
  return new Resend(key)
}

function fromAddress(): string {
  // e.g. "Valley View Medical <bookings@valleyviewpeterborough.ca>"
  const addr = process.env.BOOKING_FROM_EMAIL || "onboarding@resend.dev"
  return `${CLINIC_NAME} <${addr}>`
}

function fmt(iso: string | null | undefined): string {
  if (!iso) return "your selected time"
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: CLINIC_TIME_ZONE,
    weekday: "long",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(iso))
}

// Shared branded HTML shell. Keeps every email consistent + simple.
function shell(heading: string, bodyHtml: string): string {
  return `
  <div style="font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;max-width:560px;margin:0 auto;color:#1c2e4a">
    <div style="padding:24px 0;border-bottom:2px solid #248a7e">
      <h1 style="margin:0;font-size:18px;color:#248a7e">${CLINIC_NAME}</h1>
      <p style="margin:4px 0 0;font-size:13px;color:#5d6b63">Peterborough</p>
    </div>
    <div style="padding:24px 0">
      <h2 style="font-size:20px;margin:0 0 12px">${heading}</h2>
      ${bodyHtml}
    </div>
    <div style="padding:18px 0;border-top:1px solid #e5e1d5;font-size:12px;color:#8a958e">
      <p style="margin:0">This is a PHIPA-aligned automated message from ${CLINIC_NAME}.</p>
      <p style="margin:6px 0 0">If you didn't request this, please call your clinic.</p>
    </div>
  </div>`
}

interface BookingEmailData {
  to: string
  patientName: string
  when: string | null
  locationName: string
  providerName: string
  appointmentType: string
}

type LifecycleEvent = "requested" | "confirmed" | "declined" | "reminder" | "cancelled"

function template(event: LifecycleEvent, d: BookingEmailData): { subject: string; html: string } {
  const first = d.patientName.split(" ")[0] || "there"
  const details = `
    <table style="width:100%;border-collapse:collapse;margin:16px 0;font-size:14px">
      <tr><td style="padding:6px 0;color:#5d6b63">When</td><td style="padding:6px 0;text-align:right;font-weight:600">${fmt(d.when)}</td></tr>
      <tr><td style="padding:6px 0;color:#5d6b63">Provider</td><td style="padding:6px 0;text-align:right">${d.providerName}</td></tr>
      <tr><td style="padding:6px 0;color:#5d6b63">Type</td><td style="padding:6px 0;text-align:right">${d.appointmentType}</td></tr>
      <tr><td style="padding:6px 0;color:#5d6b63">Clinic</td><td style="padding:6px 0;text-align:right">${d.locationName}</td></tr>
    </table>`

  switch (event) {
    case "requested":
      return {
        subject: `We received your appointment request — ${CLINIC_NAME}`,
        html: shell("Request received", `
          <p>Hi ${first}, thanks for your request. Our staff will review it and confirm by email shortly. <b>This time is not booked until you receive confirmation.</b></p>
          ${details}`),
      }
    case "confirmed":
      return {
        subject: `Your appointment is confirmed — ${CLINIC_NAME}`,
        html: shell("Appointment confirmed", `
          <p>Hi ${first}, your appointment is confirmed. We look forward to seeing you.</p>
          ${details}
          <p style="font-size:13px;color:#5d6b63">Please arrive a few minutes early and bring your health card.</p>`),
      }
    case "declined":
      return {
        subject: `Update on your appointment request — ${CLINIC_NAME}`,
        html: shell("Request not confirmed", `
          <p>Hi ${first}, unfortunately we couldn't confirm your requested time. Please book another time or call the clinic and we'll be glad to help.</p>
          ${details}`),
      }
    case "reminder":
      return {
        subject: `Reminder: your appointment tomorrow — ${CLINIC_NAME}`,
        html: shell("Appointment reminder", `
          <p>Hi ${first}, this is a reminder of your upcoming appointment.</p>
          ${details}
          <p style="font-size:13px;color:#5d6b63">Need to change it? Please call the clinic.</p>`),
      }
    case "cancelled":
      return {
        subject: `Your appointment was cancelled — ${CLINIC_NAME}`,
        html: shell("Appointment cancelled", `
          <p>Hi ${first}, your appointment has been cancelled.</p>
          ${details}
          <p>You can book a new time on our website anytime.</p>`),
      }
  }
}

// Sends a lifecycle email. Best-effort: returns false on any failure (missing
// key, no recipient, send error) WITHOUT throwing, so booking flows never break.
export async function sendBookingEmail(
  event: LifecycleEvent,
  data: BookingEmailData
): Promise<boolean> {
  const resend = client()
  if (!resend || !data.to) return false
  const { subject, html } = template(event, data)
  try {
    const { error } = await resend.emails.send({
      from: fromAddress(),
      to: data.to,
      subject,
      html,
    })
    return !error
  } catch {
    return false
  }
}
