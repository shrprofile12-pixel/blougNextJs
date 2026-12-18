import crypto from "crypto"
import { cookies } from "next/headers"
import { NextRequest, NextResponse } from "next/server"
import { SignJWT } from "jose"
import bcrypt from "bcryptjs"
import { prisma } from "@/models/prisma"

function getSessionSecret() {
  const secret = process.env.AUTH_SECRET
  if (!secret) throw new Error("AUTH_SECRET is not configured")
  return new TextEncoder().encode(secret)
}

export async function GET(req: NextRequest) {
  const appUrl = (process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(
    /\/+$/,
    ""
  )
  const { searchParams } = new URL(req.url)
  const code = searchParams.get("code")
  const state = searchParams.get("state")

  const cookieStore = await cookies()
  const savedState = cookieStore.get("google_oauth_state")?.value

  if (!code || !state || !savedState || state !== savedState) {
    return NextResponse.redirect(`${appUrl}/login?error=oauth_state`)
  }

  const clientId = process.env.GOOGLE_CLIENT_ID
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${appUrl}/login?error=oauth_config`)
  }

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: `${appUrl}/api/auth/google/callback`,
      grant_type: "authorization_code",
    }),
  })

  if (!tokenRes.ok) {
    return NextResponse.redirect(`${appUrl}/login?error=token_exchange`)
  }

  const tokenData = await tokenRes.json()
  const userInfoRes = await fetch(
    "https://openidconnect.googleapis.com/v1/userinfo",
    {
      headers: { Authorization: `Bearer ${tokenData.access_token}` },
    }
  )

  if (!userInfoRes.ok) {
    return NextResponse.redirect(`${appUrl}/login?error=userinfo`)
  }

  const profile = (await userInfoRes.json()) as {
    email?: string
    name?: string
    email_verified?: boolean
  }

  if (!profile.email || profile.email_verified === false) {
    return NextResponse.redirect(`${appUrl}/login?error=unverified_email`)
  }

  const normalizedEmail = profile.email.trim().toLowerCase()
  const baseName =
    profile.name?.trim() || normalizedEmail.split("@")[0] || "Reader"

  let user = await prisma.user.findUnique({
    where: { email: normalizedEmail },
  })

  if (!user) {
    const randomHash = await bcrypt.hash(
      crypto.randomBytes(32).toString("hex"),
      10
    )
    const uniqueName = `${baseName}-${crypto.randomBytes(2).toString("hex")}`

    user = await prisma.user.create({
      data: {
        name: uniqueName,
        email: normalizedEmail,
        password: randomHash,
      },
    })
  }

  const token = await new SignJWT({
    sub: user.id,
    email: user.email,
    name: user.name,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getSessionSecret())

  const isProduction = process.env.NODE_ENV === "production"
  const res = NextResponse.redirect(`${appUrl}/`)

  res.cookies.set("google_oauth_state", "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction,
    path: "/",
    maxAge: 0,
  })

  res.cookies.set("session", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: isProduction,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })

  return res
}