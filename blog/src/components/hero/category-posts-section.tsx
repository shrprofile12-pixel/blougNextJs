import React from "react"
import Link from "next/link"
import { ImageIcon } from "lucide-react"
import type { HeroPostItem } from "./types"

type CategoryPostsSectionProps = {
  category: string
  posts: HeroPostItem[]
  title?: string
  accentColor?: string
  limit?: number
}

function getCardImage(images?: HeroPostItem["images"]) {
  if (!images || images.length === 0) return null
  const topImg = images.find((img) => img.position === "top")
  return (topImg || images[0])?.url || null
}

function formatRelativeAndExactTime(dateStr: string) {
  const date = new Date(dateStr)
  const diffMinutes = Math.max(
    1,
    Math.floor((Date.now() - date.getTime()) / (1000 * 60))
  )

  let relativeText = ""
  if (diffMinutes < 60) {
    relativeText = `${diffMinutes} minute${diffMinutes === 1 ? "" : "s"} ago`
  } else if (diffMinutes < 1440) {
    const hours = Math.floor(diffMinutes / 60)
    relativeText = `${hours} hour${hours === 1 ? "" : "s"} ago`
  } else {
    const days = Math.floor(diffMinutes / 1440)
    relativeText = `${days} day${days === 1 ? "" : "s"} ago`
  }

  const exactTime = date
    .toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase()

  return `${relativeText} | ${exactTime}`
}

function normalizeCategoryValue(value?: string | null) {
  return (value || "")
    .trim()
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function matchesCategory(post: HeroPostItem, targetCategory: string) {
  const target = normalizeCategoryValue(targetCategory)
  const postName = normalizeCategoryValue(post.categoryName)
  const postSlug = normalizeCategoryValue(post.categorySlug)

  if (!target) return false

  if (target === "technology" || target === "tech") {
    return (
      postName === "tech" ||
      postName === "technology" ||
      postSlug === "tech" ||
      postSlug === "technology" ||
      postName.includes("tech") ||
      postSlug.includes("tech")
    )
  }

  return (
    postName === target ||
    postSlug === target ||
    postName.includes(target) ||
    postSlug.includes(target)
  )
}

function toSectionId(category: string) {
  return `category-${category.trim().toLowerCase().replace(/\s+/g, "-")}`
}

export function CategoryPostsSection({
  category,
  posts,
  title,
  accentColor = "bg-rose-500",
  limit,
}: CategoryPostsSectionProps) {
  if (!posts || posts.length === 0) return null

  const filteredPosts = posts.filter((post) => matchesCategory(post, category))
  const visiblePosts =
    typeof limit === "number" ? filteredPosts.slice(0, limit) : filteredPosts

  if (visiblePosts.length === 0) return null

  const heading = title || category
  const sectionId = toSectionId(category)

  return (
    <section
      id={sectionId}
      className="w-full scroll-mt-24 bg-white py-10 text-zinc-900"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* SECTION HEADER WITH ACCENT UNDERLINE */}
        <div className="mb-6 border-b border-zinc-500">
          <h2 className="relative inline-block pb-2.5 text-2xl font-extrabold tracking-tight text-zinc-900 capitalize sm:text-3xl">
            {heading}
            <span
              className={`absolute bottom-0 left-0 h-[3px] w-20 ${accentColor}`}
            />
          </h2>
        </div>

        {/* 4-COLUMN RESPONSIVE GRID */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePosts.map((post) => {
            const imageUrl = getCardImage(post.images)

            return (
              <article key={post.id} className="group flex flex-col">
                <Link href={`/blog/${post.slug}`} className="block">
                  {/* THUMBNAIL IMAGE */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100">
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

                  {/* TIMESTAMP METADATA */}
                  <p className="mt-2.5 text-xs font-medium text-zinc-500">
                    {formatRelativeAndExactTime(post.createdAt)}
                  </p>

                  {/* HEADLINE */}
                  <h3 className="mt-1 line-clamp-2 text-[15px] font-bold leading-snug text-zinc-900 transition-colors group-hover:text-sky-600">
                    {post.title}
                  </h3>
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}