import Link from "next/link"
import { CheckCircle2, ArrowLeft, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"

interface ConfirmationPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export default async function ConfirmationPage({
  searchParams,
}: ConfirmationPageProps) {
  const params = await searchParams
  const code =
    typeof params.code === "string" ? params.code : params.code?.[0] ?? "N/A"

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Success icon */}
            <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
              <CheckCircle2
                className="size-8 text-green-600 dark:text-green-400"
                aria-hidden="true"
              />
            </div>

            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Booking Confirmed!
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Your appointment has been successfully scheduled. Please save your
              confirmation code for your records.
            </p>
          </div>

          {/* Confirmation code */}
          <div className="mt-8 rounded-lg border bg-muted/50 p-6 text-center">
            <p className="text-sm font-medium text-muted-foreground">
              Confirmation Code
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-foreground">
              {code}
            </p>
          </div>

          {/* What to bring */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText
                  className="size-4 text-primary"
                  aria-hidden="true"
                />
                What to Bring
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  Valid Ontario Health Card (OHIP)
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  Photo identification (driver&apos;s licence or passport)
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  List of current medications and dosages
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  Relevant medical records or referral letters
                </li>
                <li className="flex items-start gap-2">
                  <span
                    className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  Any required forms (physicals, insurance, employer)
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Note */}
          <div className="mt-6 rounded-lg border border-primary/20 bg-primary/5 p-4 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">Please arrive 10 minutes early</strong>{" "}
              to complete any necessary paperwork, especially if you are a new
              patient. If you need to cancel or reschedule, please call the
              clinic at least 24 hours in advance.
            </p>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button asChild variant="outline">
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
            <Button asChild>
              <Link href="/book">Book Another Appointment</Link>
            </Button>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}
