"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { useChat } from "@ai-sdk/react"
import { MessageCircle, X, Send, Bot, AlertTriangle } from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"

const SUGGESTED_QUESTIONS = [
  "What are your hours?",
  "Do you accept walk-ins?",
  "Where is your nearest location?",
]

function ChatMessages({
  messages,
  status,
}: {
  messages: ReturnType<typeof useChat>["messages"]
  status: ReturnType<typeof useChat>["status"]
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const isStreaming = status === "streaming" || status === "submitted"

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, status])

  if (messages.length === 0) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-8 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-primary/10">
          <Bot className="size-6 text-primary" />
        </div>
        <div>
          <p className="font-medium text-foreground">
            Welcome to Valley View Medical Centre
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Ask me about our locations, services, hours, or booking.
          </p>
        </div>
      </div>
    )
  }

  return (
    <ScrollArea className="flex-1">
      <div ref={scrollRef} className="flex flex-col gap-3 px-4 py-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.role === "user" ? "justify-end" : "justify-start"
            )}
          >
            <div
              className={cn(
                "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                message.role === "user"
                  ? "rounded-br-md bg-primary text-primary-foreground"
                  : "rounded-bl-md bg-muted text-foreground"
              )}
            >
              {message.parts.map((part, i) => {
                if (part.type === "text") {
                  return (
                    <p key={i} className="whitespace-pre-wrap">
                      {part.text}
                    </p>
                  )
                }
                return null
              })}
            </div>
          </div>
        ))}
        {isStreaming &&
          messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-muted px-3.5 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground" />
                  <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:150ms]" />
                  <span className="size-1.5 animate-pulse rounded-full bg-muted-foreground [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}
      </div>
    </ScrollArea>
  )
}

function ChatInput({
  onSend,
  status,
  suggestions,
  showSuggestions,
}: {
  onSend: (text: string) => void
  status: ReturnType<typeof useChat>["status"]
  suggestions: string[]
  showSuggestions: boolean
}) {
  const [input, setInput] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)
  const isDisabled = status === "streaming" || status === "submitted"

  const handleSend = useCallback(() => {
    const trimmed = input.trim()
    if (!trimmed || isDisabled) return
    onSend(trimmed)
    setInput("")
  }, [input, isDisabled, onSend])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault()
        handleSend()
      }
    },
    [handleSend]
  )

  return (
    <div className="border-t bg-background p-3">
      {showSuggestions && (
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {suggestions.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onSend(q)}
              disabled={isDisabled}
              className="rounded-full border border-border bg-background px-3 py-1 text-xs text-foreground transition-colors hover:bg-muted disabled:opacity-50"
            >
              {q}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-center gap-2">
        <Input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your question..."
          disabled={isDisabled}
          className="flex-1"
          aria-label="Chat message input"
        />
        <Button
          size="icon"
          onClick={handleSend}
          disabled={isDisabled || !input.trim()}
          aria-label="Send message"
        >
          <Send className="size-4" />
        </Button>
      </div>
    </div>
  )
}

function ChatPanelContent({ onClose }: { onClose: () => void }) {
  const { messages, status, sendMessage, error } = useChat()
  const showSuggestions = messages.length === 0

  const handleSend = useCallback(
    (text: string) => {
      sendMessage({ text })
    },
    [sendMessage]
  )

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b bg-primary px-4 py-3">
        <div className="flex items-center gap-2">
          <MessageCircle className="size-5 text-primary-foreground" />
          <h2 className="text-sm font-semibold text-primary-foreground">
            Chat with Us
          </h2>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onClose}
          className="text-primary-foreground hover:bg-primary-foreground/20"
          aria-label="Close chat"
        >
          <X className="size-4" />
        </Button>
      </div>

      {/* Messages */}
      <ChatMessages messages={messages} status={status} />

      {/* Error state */}
      {error && (
        <div className="mx-4 mb-2 flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive">
          <AlertTriangle className="size-3.5 shrink-0" />
          <span>Something went wrong. Please try again.</span>
        </div>
      )}

      {/* Input */}
      <ChatInput
        onSend={handleSend}
        status={status}
        suggestions={SUGGESTED_QUESTIONS}
        showSuggestions={showSuggestions}
      />

      {/* Disclaimer */}
      <div className="border-t px-4 py-2">
        <p className="text-center text-[10px] leading-tight text-muted-foreground">
          This assistant provides clinic information only. It cannot offer
          medical advice. For emergencies, call 911.
        </p>
      </div>
    </div>
  )
}

/** Desktop chat panel -- fixed card in bottom-right corner */
function DesktopChatPanel({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="fixed right-6 bottom-24 z-50 hidden h-[540px] w-[400px] overflow-hidden rounded-xl bg-card shadow-2xl ring-1 ring-foreground/10 md:flex md:flex-col"
    >
      <ChatPanelContent onClose={onClose} />
    </motion.div>
  )
}

/** Mobile chat panel -- full-screen Sheet from bottom */
function MobileChatPanel({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent
        side="bottom"
        showCloseButton={false}
        className="h-[100dvh] gap-0 p-0"
      >
        <SheetHeader className="sr-only">
          <SheetTitle>Chat with Valley View Medical Centre</SheetTitle>
          <SheetDescription>
            Ask questions about our clinic locations, services, and hours.
          </SheetDescription>
        </SheetHeader>
        <ChatPanelContent onClose={onClose} />
      </SheetContent>
    </Sheet>
  )
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Floating trigger button */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="fixed right-6 bottom-6 z-50"
          >
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-95"
              aria-label="Open chat"
            >
              <MessageCircle className="size-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="hidden md:block">
            <DesktopChatPanel onClose={() => setIsOpen(false)} />
          </div>
        )}
      </AnimatePresence>

      {/* Mobile panel */}
      <div className="md:hidden">
        <MobileChatPanel open={isOpen} onClose={() => setIsOpen(false)} />
      </div>
    </>
  )
}
