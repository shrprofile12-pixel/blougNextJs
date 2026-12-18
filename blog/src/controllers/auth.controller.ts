import bcrypt from "bcryptjs"
import { userModel } from "@/models/user/user.model"
import { createSessionCookie } from "@/utils/auth/session"

type UserModelWithEmailLookup = typeof userModel & {
  findByEmail?: (email: string) => Promise<{
    id: string | number
    name: string
    email: string
    password: string
  } | null>
}

export async function loginController(identifier: string, password: string) {
  const normalized = identifier.trim()
  const model = userModel as UserModelWithEmailLookup

  const user =
    normalized.includes("@") && typeof model.findByEmail === "function"
      ? await model.findByEmail(normalized.toLowerCase())
      : await userModel.findByName(normalized)

  if (!user) {
    return {
      ok: false as const,
      status: 401,
      error: "Invalid email/name or password.",
    }
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return {
      ok: false as const,
      status: 401,
      error: "Invalid email/name or password.",
    }
  }

  await createSessionCookie({ userId: user.id, name: user.name })

  return {
    ok: true as const,
    user: { id: user.id, name: user.name, email: user.email },
  }
}