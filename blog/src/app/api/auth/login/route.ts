import { NextResponse } from "next/server"
import { loginSchema } from "@/utils/auth/schema"
import { loginController } from "@/controllers/auth.controller"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const parsed = loginSchema.safeParse(body)

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid input." },
      { status: 400 }
    )
  }

  const result = await loginController(parsed.data.name, parsed.data.password)
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: result.status })
  }

  return NextResponse.json({ success: true, user: result.user })
}