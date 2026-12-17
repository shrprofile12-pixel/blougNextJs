import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { z } from "zod"
import { prisma } from "@/models/prisma"

const signUpRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name is too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .max(128, "Password is too long."),
})

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null)
    const parsed = signUpRequestSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid input data." },
        { status: 400 }
      )
    }

    const name = parsed.data.name
    const email = parsed.data.email.toLowerCase()

    const existingByEmail = await prisma.user.findUnique({
      where: { email },
      select: { id: true },
    })

    if (existingByEmail) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      )
    }

    const existingByName = await prisma.user.findUnique({
      where: { name },
      select: { id: true },
    })

    if (existingByName) {
      return NextResponse.json(
        { error: "This name is already taken. Please choose another." },
        { status: 409 }
      )
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 12)

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
      select: {
        id: true,
        name: true,
        email: true,
        createdAt: true,
      },
    })

    return NextResponse.json(
      { message: "Account created successfully.", user },
      { status: 201 }
    )
  } catch (error) {
    console.error("POST /api/auth/signup error:", error)
    return NextResponse.json(
      { error: "Failed to create account on the server." },
      { status: 500 }
    )
  }
}