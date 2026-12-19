import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { jwtVerify } from "jose"

function getSessionSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret) return null
  return new TextEncoder().encode(secret)
}

export async function GET() {
  const noStoreHeaders = {
    "Cache-Control": "no-store, no-cache, must-revalidate",
  }

  const secret = getSessionSecret()
  if (!secret) {
    return NextResponse.json({ user: null }, { status: 200, headers: noStoreHeaders })
  }

  const cookieStore = await cookies()
  const token = cookieStore.get("session")?.value
  if (!token) {
    return NextResponse.json({ user: null }, { status: 200, headers: noStoreHeaders })
  }

  try {
    const { payload } = await jwtVerify(token, secret)

    const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : ""
    const rawName = typeof payload.name === "string" ? payload.name.trim() : ""
    const emailPrefix = email ? email.split("@")[0] : ""

    // Prefer the signed-in user's Gmail/email over any generic or admin label
    const name =
      email ||
      (rawName && rawName.toLowerCase() !== "admin" ? rawName : emailPrefix) ||
      "User"

    const userId =
      typeof payload.userId === "string" || typeof payload.userId === "number"
        ? payload.userId
        : payload.sub

    if (!userId && !email) {
      return NextResponse.json({ user: null }, { status: 200, headers: noStoreHeaders })
    }

    return NextResponse.json(
      {
        user: {
          id: userId ?? null,
          name,
          email,
          emailPrefix,
        },
      },
      { status: 200, headers: noStoreHeaders }
    )
  } catch {
    return NextResponse.json({ user: null }, { status: 200, headers: noStoreHeaders })
  }
}