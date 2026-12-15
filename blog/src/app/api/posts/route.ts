import { NextResponse } from "next/server"
import { verifySessionCookie } from "../../../utils/auth/session"
import { prisma } from "../../../models/prisma"

function makeSlug(title: string) {
  const base = title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
  return `${base || "post"}-${Date.now().toString(36)}`
}

export async function POST(req: Request) {
  try {
    const session = await verifySessionCookie()
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await req.json()
    const title = typeof body.title === "string" ? body.title.trim() : ""
    const content = typeof body.content === "string" ? body.content.trim() : ""
    const categorySlug =
      typeof body.categorySlug === "string" && body.categorySlug.trim()
        ? body.categorySlug.trim().toLowerCase()
        : "general"
    const images = Array.isArray(body.images) ? body.images : []

    const plainText = content.replace(/<[^>]*>/g, "").trim()
    if (!title || !plainText) {
      return NextResponse.json(
        { error: "Title and content are required." },
        { status: 400 }
      )
    }

    const categoryName =
      categorySlug.charAt(0).toUpperCase() + categorySlug.slice(1)

    const category = await prisma.category.upsert({
      where: { slug: categorySlug },
      update: {},
      create: {
        name: categoryName,
        slug: categorySlug,
      },
    })

    const post = await prisma.post.create({
      data: {
        title,
        slug: makeSlug(title),
        content,
        images,
        published: true,
        categoryId: category.id,
        authorId: session.userId,
      },
      include: {
        category: true,
      },
    })

    return NextResponse.json({ post }, { status: 201 })
  } catch (error) {
    console.error("POST /api/posts error:", error)
    return NextResponse.json(
      { error: "Failed to save blog post to database." },
      { status: 500 }
    )
  }
}

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url)
    const search = (searchParams.get("search") || "").trim()
    const category = (searchParams.get("category") || "").trim().toLowerCase()

    const posts = await prisma.post.findMany({
      where: {
        published: true,
        ...(category && category !== "all"
          ? { category: { slug: category } }
          : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search, mode: "insensitive" } },
                { content: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      include: {
        category: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ posts })
  } catch (error) {
    console.error("GET /api/posts error:", error)
    return NextResponse.json(
      { error: "Failed to fetch posts." },
      { status: 500 }
    )
  }
}