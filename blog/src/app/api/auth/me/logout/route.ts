import { cookies } from "next/headers"
import { NextResponse } from "next/server"

const COOKIE_NAMES = ["session", "auth_token", "token"]

export async function POST() {
  const isProduction = process.env.NODE_ENV === "production"
  const cookieStore = await cookies()

  for (const name of COOKIE_NAMES) {
    cookieStore.delete(name)
  }

  const res = NextResponse.json(
    { ok: true },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate",
      },
    }
  )

  for (const name of COOKIE_NAMES) {
    res.cookies.set(name, "", {
      httpOnly: true,
      sameSite: "lax",
      secure: isProduction,
      path: "/",
      maxAge: 0,
      expires: new Date(0),
    })
  }

  return res
}