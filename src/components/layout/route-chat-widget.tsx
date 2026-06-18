"use client"

import { usePathname } from "next/navigation"

import { ChatWidget } from "@/components/chat/chat-widget"

export function RouteChatWidget() {
  const pathname = usePathname()

  if (pathname?.startsWith("/admin")) return null

  return <ChatWidget />
}
