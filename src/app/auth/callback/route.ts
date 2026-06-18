import { NextResponse } from "next/server"
import { getSupabaseServerClient } from "@/lib/supabase/server"

// Magic-link / OTP callback: exchanges the code in the URL for a session
// (cookies set via the SSR server client), then redirects onward.
export async function GET(request: Request) {
  const url = new URL(request.url)
  const code = url.searchParams.get("code")
  const next = url.searchParams.get("next") ?? "/admin"

  if (code) {
    const sb = await getSupabaseServerClient()
    const { error } = await sb.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(new URL(next, url.origin))
    }
  }
  return NextResponse.redirect(new URL("/admin/login?error=auth", url.origin))
}
