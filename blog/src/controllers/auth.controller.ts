import bcrypt from "bcryptjs"
import { userModel } from "@/models/user/user.model"
import { createSessionCookie } from "@/utils/auth/session"

export async function loginController(name: string, password: string) {
  const user = await userModel.findByName(name)
  if (!user) {
    return { ok: false as const, status: 401, error: "Invalid name or password." }
  }

  const isMatch = await bcrypt.compare(password, user.password)
  if (!isMatch) {
    return { ok: false as const, status: 401, error: "Invalid name or password." }
  }

  await createSessionCookie({ userId: user.id, name: user.name })

  return {
    ok: true as const,
    user: { id: user.id, name: user.name, email: user.email },
  }
}