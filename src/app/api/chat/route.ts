import { streamText, convertToModelMessages } from "ai"
import { SYSTEM_PROMPT } from "@/lib/ai/system-prompt"
import { AI_MODEL } from "@/lib/ai/provider"

export async function POST(req: Request) {
  const { messages } = await req.json()

  const modelMessages = await convertToModelMessages(messages)

  const result = streamText({
    model: AI_MODEL as Parameters<typeof streamText>[0]["model"],
    system: SYSTEM_PROMPT,
    messages: modelMessages,
    maxOutputTokens: 500,
  })

  return result.toUIMessageStreamResponse()
}
