import React from "react"
import Link from "next/link"
import { ImageIcon } from "lucide-react"
import type { HeroPostItem } from "./types"

type LatestFeedSidebarProps = {
  posts: HeroPostItem[]
}

function getThumbnailImage(images?: HeroPostItem["images"]) {
  if (!images || images.length === 0) return null
  const topImg = images.find((img) => img.position === "top")
  return (topImg || images[0])?.url || null
}

function formatShortTime(dateStr: string) {
  return new Date(dateStr)
    .toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .toLowerCase()
}

export function LatestFeedSidebar({ posts }: LatestFeedSidebarProps) {
  return (
    <aside className="flex flex-col justify-between bg-white px-5 py-5 text-zinc-900 sm:px-6">
      <div>
        <div className="mb-4 border-b border-zinc-500 pb-2.5">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900">
            Latest
          </h2>
        </div>

        {posts.length === 0 ? (
          <p className="py-8 text-sm text-zinc-500">
            No additional posts published yet.
          </p>
        ) : (
          <div className="divide-y divide-zinc-200">
            {posts.map((post, index) => {
              const isLast = index === posts.length - 1
              const thumbUrl = getThumbnailImage(post.images)

              return (
                <div
                  key={post.id}
                  className="flex items-start gap-3.5 py-3.5 first:pt-1 last:pb-1"
                >
                  {/* LEFT COLUMN: TIMESTAMP ON TOP + IMAGE BELOW IT */}
                  <div className="flex w-20 shrink-0 flex-col items-start">
                    <span className="text-xs font-medium text-zinc-500">
                      {formatShortTime(post.createdAt)}
                    </span>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative mt-2 h-14 w-20 overflow-hidden rounded-md border border-zinc-500 bg-zinc-100"
                    >
                      {thumbUrl ? (
                        <img
                          src={thumbUrl}
                          alt={post.title}
                          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-zinc-400">
                          <ImageIcon className="h-4 w-4" />
                        </div>
                      )}
                    </Link>

                    {!isLast && (
                      <span className="mt-2 ml-9 h-4 w-[1.5px] bg-zinc-300" />
                    )}
                  </div>

                  {/* RIGHT COLUMN: CATEGORY + HEADLINE */}
                  <div className="min-w-0 flex-1 space-y-1 pt-0.5">
                    <Link
                      href={`/blog?category=${encodeURIComponent(post.categorySlug)}`}
                      className="inline-block text-xs font-semibold text-sky-600 transition-colors  hover:text-sky-700 hover:underline"
                    >
                      {post.categoryName}
                    </Link>

                    <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-zinc-900  transition-colors hover:text-sky-600 sm:text-[15px]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </aside>
  )
}