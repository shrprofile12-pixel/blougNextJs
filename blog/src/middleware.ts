import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"
import { jwtVerify } from "jose"

const COOKIE_NAME = "blog_session"

function getSecretKey() {
  const secret = process.env.JWT_SECRET || "dev-secret-change-in-production-32ch"
  return new TextEncoder().encode(secret)
}

export async function middleware(req: NextRequest) {
  if (req.nextUrl.pathname.startsWith("/dashboard")) {
    const token = req.cookies.get(COOKIE_NAME)?.value

    if (!token) {
      return NextResponse.redirect(new URL("/admin", req.url))
    }

    try {
      await jwtVerify(token, getSecretKey())
    } catch {
      return NextResponse.redirect(new URL("/admin", req.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/dashboard/:path*"],
}