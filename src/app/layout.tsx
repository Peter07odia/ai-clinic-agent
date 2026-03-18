import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { ThemeProvider } from "next-themes"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Toaster } from "@/components/ui/sonner"
import { ChatWidget } from "@/components/chat/chat-widget"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "Valley View Medical Centre — Walk-In Clinic & Family Practice",
    template: "%s | Valley View Medical Centre",
  },
  description:
    "Walk-in clinic and family practice with 3 locations in Durham Region, Ontario. Same-day care, OHIP accepted, online booking available. Whitby, Oshawa & Courtice.",
  keywords: [
    "walk-in clinic",
    "family doctor",
    "Whitby",
    "Oshawa",
    "Courtice",
    "Durham Region",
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
      <body className="min-h-dvh flex flex-col antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            {children}
            <ChatWidget />
            <Toaster />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
