import React from "react"
import { notFound } from "next/navigation"
import Navbar from "@/components/FRONTend/Navbar"
import { ArticleReader } from "@/components/blog/article-reader"
import type { HeroPostItem } from "@/components/hero/types"
import type { BlogPostImage, BlogShowcasePost } from "../../../components/blog/types"
import { prisma } from "@/models/prisma"

export const dynamic = "force-dynamic"

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params
  const decodedSlug = decodeURIComponent(slug)

  const post = await prisma.post.findUnique({
    where: { slug: decodedSlug },
    include: {
      category: true,
      author: {
        select: { name: true },
      },
    },
  })

  if (!post || !post.published) {
    notFound()
  }

  const [relatedRaw, otherPostsRaw] = await Promise.all([
    prisma.post.findMany({
      where: {
        published: true,
        categoryId: post.categoryId,
        id: { not: post.id },
      },
      orderBy: { createdAt: "desc" },
      take: 2,
      include: {
        category: true,
        author: { select: { name: true } },
      },
    }),
    prisma.post.findMany({
      where: {
        id: { not: post.id },
      },
      orderBy: { createdAt: "desc" },
      include: {
        category: true,
        author: { select: { name: true } },
      },
    }),
  ])

  const serializedPost: BlogShowcasePost = {
    id: post.id,
    title: post.title,
    slug: post.slug,
    content: post.content,
    createdAt: post.createdAt.toISOString(),
    categoryName: post.category?.name || "General",
    categorySlug: (post.category?.slug || "general").toLowerCase(),
    authorName: post.author?.name || "admin",
    images: Array.isArray(post.images)
      ? (post.images as BlogPostImage[])
      : [],
  }

  const serializedRelated: BlogShowcasePost[] = relatedRaw.map((item) => ({
    id: item.id,
    title: item.title,
    slug: item.slug,
    content: item.content,
    createdAt: item.createdAt.toISOString(),
    categoryName: item.category?.name || "General",
    categorySlug: (item.category?.slug || "general").toLowerCase(),
    authorName: item.author?.name || "admin",
    images: Array.isArray(item.images)
      ? (item.images as BlogPostImage[])
      : [],
  }))

  const serializedLatestPosts: HeroPostItem[] = otherPostsRaw.map((item) => ({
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
    <div className="min-h-screen bg-background">
      
      <main>
        <ArticleReader
          post={serializedPost}
          relatedPosts={serializedRelated}
          latestPosts={serializedLatestPosts}
        />
      </main>
    </div>
  )
}