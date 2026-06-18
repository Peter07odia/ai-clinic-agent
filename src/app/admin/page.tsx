import { getPendingRequests, getTodayAppointments } from "@/lib/booking/staff-queries"
import { StaffDashboard } from "@/components/staff/staff-dashboard"

export const dynamic = "force-dynamic"

export default async function StaffPage() {
  const [requests, today] = await Promise.all([
    getPendingRequests(),
    getTodayAppointments(),
  ])

  return <StaffDashboard requests={requests} today={today} />
}
