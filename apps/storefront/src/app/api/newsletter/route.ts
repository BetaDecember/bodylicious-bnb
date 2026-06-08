import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    const audienceId = process.env.RESEND_AUDIENCE_ID || "bbbee16f-53a5-4fef-862c-f7e952e6be94"

    await resend.contacts.create({
      email,
      audienceId,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Newsletter signup error:", error)
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 })
  }
}
