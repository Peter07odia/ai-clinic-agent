import { redirect } from "next/navigation"
import { getStaffProfile } from "@/lib/booking/staff"

// Server-side role gate. The proxy already redirects anonymous users to login;
// this additionally ensures the logged-in user has an active staff profile.
export default async function StaffLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const profile = await getStaffProfile()
  if (!profile) {
    redirect("/admin/login")
  }

  return (
    <div className="min-h-dvh bg-muted/30">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div>
            <p className="font-serif text-lg font-semibold text-secondary">
              Valley View Medical
            </p>
            <p className="text-xs text-muted-foreground">Staff · Booking</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">
              {profile.fullName ?? "Staff"} · {profile.role.replace("_", " ")}
            </span>
            <form action="/api/staff/logout" method="post">
              <button
                type="submit"
                className="rounded-full border border-border px-3 py-1.5 text-sm text-foreground transition-colors hover:bg-muted"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  )
}
