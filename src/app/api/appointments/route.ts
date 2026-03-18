import { NextResponse } from "next/server"
import { bookingSchema } from "@/lib/validators"

function generateConfirmationCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let code = ""
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return `VVM-${code}`
}

export async function POST(request: Request) {
  try {
    const body = await request.json()

    const result = bookingSchema.safeParse(body)

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors
      return NextResponse.json(
        {
          error: "Validation failed",
          details: errors,
        },
        { status: 400 }
      )
    }

    // TODO: Insert into Supabase when ready
    // const { data, error } = await supabase.from('appointments').insert(result.data)

    const confirmationCode = generateConfirmationCode()

    return NextResponse.json(
      {
        confirmationCode,
        message: "Booking confirmed",
      },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    )
  }
}
