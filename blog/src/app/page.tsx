import React from "react"

import { EditorialHero } from "@/components/hero/editorial-hero"
import type { HeroPostItem } from "@/components/hero/types"
import { prisma } from "@/models/prisma"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 7, // 1 featured story + up to 6 in Latest feed
    include: {
      category: true,
      author: { select: { name: true } },
    },
  })

  const serializedPosts: HeroPostItem[] = posts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    content: post.content,
    createdAt: post.createdAt.toISOString(),
    categoryName: post.category?.name || "General",
    categorySlug: post.category?.slug || "general",
    authorName: post.author?.name || "admin",
    images: Array.isArray(post.images)
      ? (post.images as HeroPostItem["images"])
      : [],
  }))

  return (
    <div className="min-h-screen bg-background">
  
      <main>
        <EditorialHero posts={serializedPosts} />
      </main>
    </div>
  )
}