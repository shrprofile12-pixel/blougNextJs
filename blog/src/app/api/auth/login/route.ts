import { NextResponse } from "next/server"
import { z } from "zod"
import { loginSchema } from "@/utils/auth/schema"
import { loginController } from "@/controllers/auth.controller"

const emailOrNameLoginSchema = z.union([
  z.object({
    email: z.string().trim().email("Please enter a valid email address."),
    password: z.string().min(1, "Password is required."),
  }),
  loginSchema,
])

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = emailOrNameLoginSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input." },
      { status: 400 }
    )
  }

  const identifier =
    "email" in parsed.data ? parsed.data.email.toLowerCase() : parsed.data.name

  const result = await loginController(identifier, parsed.data.password)
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  return NextResponse.json({ success: true, user: result.user })
}