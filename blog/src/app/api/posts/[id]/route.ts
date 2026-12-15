import { NextResponse } from "next/server"
import { verifySessionCookie } from "../../../../utils/auth/session"
import { prisma } from "../../../../models/prisma"

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySessionCookie()
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await context.params
    const body = await req.json()
    const title = typeof body.title === "string" ? body.title.trim() : ""
    const content = typeof body.content === "string" ? body.content.trim() : ""
    const categorySlug =
      typeof body.categorySlug === "string" && body.categorySlug.trim()
        ? body.categorySlug.trim().toLowerCase()
        : "general"
    const images = Array.isArray(body.images) ? body.images : []

    if (!title || !content.replace(/<[^>]*>/g, "").trim()) {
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
      create: { name: categoryName, slug: categorySlug },
    })

    const post = await prisma.post.update({
      where: { id },
      data: {
        title,
        content,
        images,
        categoryId: category.id,
      },
      include: {
        category: true,
        author: { select: { name: true, email: true } },
      },
    })

    return NextResponse.json({ post })
  } catch (error) {
    console.error("PATCH /api/posts/[id] error:", error)
    return NextResponse.json(
      { error: "Failed to update blog post." },
      { status: 500 }
    )
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const session = await verifySessionCookie()
    if (!session?.userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { id } = await context.params
    await prisma.post.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE /api/posts/[id] error:", error)
    return NextResponse.json(
      { error: "Failed to delete blog post." },
      { status: 500 }
    )
  }
}