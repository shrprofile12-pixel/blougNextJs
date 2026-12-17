"use client"

import React from "react"
import Link from "next/link"
import { Calendar, ArrowRight, ImageIcon } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type BlogCardItem = {
  id: string
  title: string
  slug: string
  content: string
  createdAt: string
  categoryName: string
  categorySlug: string
  authorName?: string
  images?: {
    id?: string
    url: string
    position?: "top" | "center" | "bottom"
    caption?: string
  }[]
}

type HerpProps = {
  posts: BlogCardItem[]
}

function getCoverImage(images?: BlogCardItem["images"]) {
  if (!images || images.length === 0) return null
  const topImg = images.find((img) => img.position === "top")
  return (topImg || images[0])?.url || null
}

function getExcerpt(html: string, maxLength = 160) {
  const plain = html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
  if (plain.length <= maxLength) return plain
  return `${plain.slice(0, maxLength).trim()}...`
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const Herp = ({ posts }: HerpProps) => {
  if (!posts || posts.length === 0) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-14">
        <div className="rounded-2xl border border-dashed p-12 text-center">
          <h2 className="text-2xl font-bold">Abhi koi blog published nahi hai</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Admin dashboard se apna pehla blog publish karein, wo yahan show ho jayega.
          </p>
        </div>
      </section>
    )
  }

  const [featuredPost, ...sidePosts] = posts
  const featuredCover = getCoverImage(featuredPost.images)
  const hasSidePosts = sidePosts.length > 0

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-semibold tracking-wider text-sky-600 uppercase dark:text-sky-400">
            Featured & Latest
          </span>
          <h2 className="mt-1 text-3xl font-bold tracking-tight">
            Top Stories
          </h2>
        </div>

        <Link
          href="/blog"
          className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
        >
          View All Blogs
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* MAIN LAYOUT */}
      <div
        className={
          hasSidePosts
            ? "grid grid-cols-1 gap-8 lg:grid-cols-12"
            : "grid grid-cols-1"
        }
      >
        {/* BARI PIC WALA BLOG CARD */}
        <article
          className={`group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-all hover:shadow-md ${
            hasSidePosts ? "lg:col-span-7" : "lg:grid lg:grid-cols-12 lg:flex-row"
          }`}
        >
          <Link
            href={`/blog/${featuredPost.slug}`}
            className={`relative w-full overflow-hidden bg-muted ${
              hasSidePosts
                ? "aspect-[16/10]"
                : "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]"
            }`}
          >
            {featuredCover ? (
              <img
                src={featuredCover}
                alt={featuredPost.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground">
                <ImageIcon className="h-10 w-10" />
                <span className="text-xs">No cover image</span>
              </div>
            )}

            <span className="absolute left-4 top-4 rounded-full bg-gray-900/85 px-3.5 py-1 text-xs font-semibold capitalize text-white backdrop-blur-xs">
              {featuredPost.categoryName}
            </span>
          </Link>

          <div
            className={`flex flex-1 flex-col justify-between p-6 ${
              hasSidePosts ? "" : "lg:col-span-5 lg:p-8"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formatDate(featuredPost.createdAt)}</span>
                {featuredPost.authorName && (
                  <>
                    <span>•</span>
                    <span>by {featuredPost.authorName}</span>
                  </>
                )}
              </div>

              <h3 className="text-2xl font-bold leading-snug tracking-tight transition-colors group-hover:text-sky-600 sm:text-3xl dark:group-hover:text-sky-400">
                <Link href={`/blog/${featuredPost.slug}`}>
                  {featuredPost.title}
                </Link>
              </h3>

              <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {getExcerpt(featuredPost.content, 220)}
              </p>
            </div>

            <div className="mt-6 border-t pt-4">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
              >
                Read Full Article
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </article>

        {/* RIGHT SIDE: SIRF TAB DIKHEGA JAB 2 YA ZYADA BLOGS HON */}
        {hasSidePosts && (
          <div className="flex flex-col gap-4 lg:col-span-5">
            {sidePosts.map((post) => {
              const thumbUrl = getCoverImage(post.images)
              return (
                <article
                  key={post.id}
                  className="group flex items-center gap-4 overflow-hidden rounded-xl border bg-card p-3 shadow-xs transition-all hover:border-sky-300 hover:shadow-sm dark:hover:border-sky-800"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-32"
                  >
                    {thumbUrl ? (
                      <img
                        src={thumbUrl}
                        alt={post.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-muted-foreground">
                        <ImageIcon className="h-6 w-6" />
                      </div>
                    )}
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col justify-between space-y-1.5">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded-md bg-sky-500/10 px-2 py-0.5 font-medium capitalize text-sky-700 dark:text-sky-300">
                        {post.categoryName}
                      </span>
                      <span className="text-muted-foreground">
                        {formatDate(post.createdAt)}
                      </span>
                    </div>

                    <h4 className="line-clamp-2 text-base font-bold leading-snug transition-colors group-hover:text-sky-600 dark:group-hover:text-sky-400">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h4>

                    <p className="line-clamp-1 text-xs text-muted-foreground">
                      {getExcerpt(post.content, 85)}
                    </p>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default Herp