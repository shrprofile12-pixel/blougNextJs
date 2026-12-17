import React from "react"
import Link from "next/link"
import type { Prisma } from "@prisma/client"
import { ImageIcon } from "lucide-react"
import Navbar from "@/components/FRONTend/Navbar"
import Footer from "@/components/Footer"
import { prisma } from "@/models/prisma"

export const dynamic = "force-dynamic"

type BlogPageProps = {
  searchParams: Promise<{
    search?: string
    category?: string
  }>
}

type PostImage = {
  url?: string
  position?: string
}

function getPostImage(images: unknown): string | null {
  if (!Array.isArray(images) || images.length === 0) return null
  const typed = images as PostImage[]
  const top = typed.find((img) => img.position === "top")
  return (top || typed[0])?.url || null
}

function buildPostWhereInput(
  cleanSearch: string,
  cleanCategory: string
): Prisma.PostWhereInput {
  const where: Prisma.PostWhereInput = {
    published: true,
  }

  if (cleanCategory && cleanCategory !== "all") {
    const categoryFilters: Prisma.CategoryWhereInput[] = [
      { slug: { equals: cleanCategory, mode: "insensitive" as const } },
      { name: { equals: cleanCategory, mode: "insensitive" as const } },
    ]

    if (cleanCategory === "tech" || cleanCategory === "technology") {
      categoryFilters.push(
        { slug: { equals: "tech", mode: "insensitive" as const } },
        { name: { equals: "Tech", mode: "insensitive" as const } },
        { slug: { equals: "technology", mode: "insensitive" as const } },
        { name: { equals: "Technology", mode: "insensitive" as const } }
      )
    }

    where.category = {
      OR: categoryFilters,
    }
  }

  if (cleanSearch) {
    where.OR = [
      { title: { contains: cleanSearch, mode: "insensitive" as const } },
      {
        category: {
          name: { contains: cleanSearch, mode: "insensitive" as const },
        },
      },
      {
        category: {
          slug: { contains: cleanSearch, mode: "insensitive" as const },
        },
      },
    ]
  }

  return where
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const { search = "", category = "" } = await searchParams
  const cleanSearch = search.trim()
  const cleanCategory = category.trim().toLowerCase()

  const where = buildPostWhereInput(cleanSearch, cleanCategory)

  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      category: true,
      author: { select: { name: true } },
    },
  })

  const headingText = cleanSearch
    ? `Search results for "${cleanSearch}"`
    : cleanCategory && cleanCategory !== "all"
      ? `${cleanCategory} Posts`
      : "All Published Posts"

  return (
    <div className="min-h-screen bg-white text-zinc-900">
      
      <main className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-4">
          <div>
            <h1 className="text-2xl font-extrabold capitalize text-zinc-900 sm:text-3xl">
              {headingText}
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              {posts.length} {posts.length === 1 ? "article" : "articles"} found
            </p>
          </div>

          {(cleanSearch || cleanCategory) && (
            <Link
              href="/blog"
              className="rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Reset Filter
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-12 text-center">
            <p className="text-base font-semibold text-zinc-800">
              No matching posts found
            </p>
            <p className="mt-1 text-sm text-zinc-500">
              Try another keyword or browse all published stories.
            </p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((post) => {
              const imageUrl = getPostImage(post.images)

              return (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-shadow hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-100">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-zinc-400">
                        <ImageIcon className="h-6 w-6" />
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <span className="text-xs font-semibold text-sky-600 capitalize">
                      {post.category?.name || "General"}
                    </span>
                    <h2 className="mt-1 line-clamp-2 text-base font-bold text-zinc-900 transition-colors group-hover:text-sky-600">
                      {post.title}
                    </h2>
                  </div>
                </Link>
              )
            })}
          </div>
        )}
      </main>

    </div>
  )
}