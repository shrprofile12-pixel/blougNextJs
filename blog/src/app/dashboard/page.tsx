import { redirect } from "next/navigation"
import { verifySessionCookie } from "../../utils/auth/session"
import { prisma } from "../../models/prisma"
import { DashboardClient } from "../../components/dashboard/dashboard-client"

export default async function DashboardPage() {
  const session = await verifySessionCookie()

  if (!session) {
    redirect("/admin")
  }

  const [totalUsers, posts] = await Promise.all([
    prisma.user.count(),
    prisma.post.findMany({
      include: {
        category: true,
        author: {
          select: { name: true, email: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
  ])

  const serializedPosts = posts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    content: post.content,
    published: post.published,
    createdAt: post.createdAt.toISOString(),
    categoryName: post.category?.name || "General",
    categorySlug: post.category?.slug || "general",
    authorName: post.author?.name || "admin",
    authorEmail: post.author?.email || "",
    images: Array.isArray(post.images) ? post.images : [],
  }))

  return (
    <DashboardClient
      totalUsers={totalUsers}
      totalBlogs={serializedPosts.length}
      initialPosts={serializedPosts}
    />
  )
}