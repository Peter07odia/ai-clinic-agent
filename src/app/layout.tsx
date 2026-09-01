import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { RouteChatWidget } from "@/components/layout/route-chat-widget"
import { PreferredLocationProvider } from "@/components/providers/preferred-location-provider"
import { AuthHashHandler } from "@/components/providers/auth-hash-handler"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Valleyview Medical Centre Peterborough — Walk-In Clinic & Family Practice",
    template: "%s | Valley View Medical Centre",
  },
  description:
    "Valleyview Medical Centre has two Peterborough clinic locations: Lansdowne Mall and Peterborough Pharmacy. Walk-in clinic and family practice care, OHIP accepted.",
  keywords: [
    "walk-in clinic",
    "family doctor",
    "Peterborough",
    "Lansdowne Mall",
    "Peterborough Pharmacy",
    "OHIP",
    "same-day care",
    "medical centre",
  ],
  metadataBase: new URL("https://valleyviewmedical.ca"),
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Valley View Medical Centre",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Marks the document as JS-capable before first paint, which arms the
          scroll-reveal hidden state in globals.css. Running it here (rather
          than in an effect) avoids a flash of visible-then-hidden content.
          If JS is unavailable the class never lands and all content stays
          visible — the intended fallback.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js-ready")`,
          }}
        />
      </head>
      <body
        className="min-h-dvh flex flex-col antialiased"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <PreferredLocationProvider>
            <TooltipProvider>
              <AuthHashHandler />
              {children}
              <RouteChatWidget />
              <Toaster />
            </TooltipProvider>
          </PreferredLocationProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
