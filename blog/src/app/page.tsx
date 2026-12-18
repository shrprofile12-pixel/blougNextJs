import React from "react"

import Navbar from "@/components/FRONTend/Navbar"
import Footer from "@/components/Footer"
import { EditorialHero } from "@/components/hero/editorial-hero"
import { CategoryPostsSection } from "@/components/hero/category-posts-section"
import type { HeroPostItem } from "@/components/hero/types"
import { prisma } from "@/models/prisma"

export const dynamic = "force-dynamic"

export default async function HomePage() {
  const allPostsRaw = await prisma.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      author: { select: { name: true } },
    },
  })

  const posts: HeroPostItem[] = allPostsRaw.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    content: item.content,
    createdAt: item.createdAt.toISOString(),
    categoryName: item.category?.name || "General",
    categorySlug: (item.category?.slug || "general").toLowerCase(),
    authorName: item.author?.name || "admin",
    images: Array.isArray(item.images)
      ? (item.images as HeroPostItem["images"])
      : [],
  }))

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <Navbar />

      <main>
        <EditorialHero posts={posts} />

        {/* PASS ANY CATEGORY NAME VIA PROP */}
        <CategoryPostsSection category="Technology" posts={posts} />
        <CategoryPostsSection
          category="Food"
          posts={posts}
          accentColor="bg-amber-500"
        />
        <CategoryPostsSection
          category="Sports"
          posts={posts}
          accentColor="bg-amber-500"
        />
        <CategoryPostsSection
          category="Lifestyle"
          posts={posts}
          accentColor="bg-sky-600"
        />
      </main>

      <Footer />
    </div>
  )
}