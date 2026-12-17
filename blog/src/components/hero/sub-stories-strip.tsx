import React from "react"
import Link from "next/link"
import { ImageIcon } from "lucide-react"
import type { HeroPostItem } from "./types"

type SubStoriesStripProps = {
  posts: HeroPostItem[]
}

function getCardImage(images?: HeroPostItem["images"]) {
  if (!images || images.length === 0) return null
  const topImg = images.find((img) => img.position === "top")
  return (topImg || images[0])?.url || null
}

export function SubStoriesStrip({ posts }: SubStoriesStripProps) {
  if (!posts || posts.length === 0) return null

  return (
    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {posts.map((post) => {
        const imageUrl = getCardImage(post.images)

        return (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group flex flex-col overflow-hidden rounded-lg border border-zinc-200 bg-white transition-shadow hover:shadow-sm"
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
                  <ImageIcon className="h-5 w-5" />
                </div>
              )}
            </div>

            <div className="p-3">
              <span className="text-[11px] font-semibold text-sky-600 capitalize">
                {post.categoryName}
              </span>
              <h3 className="mt-0.5 line-clamp-2 text-sm font-semibold leading-snug text-zinc-900 transition-colors group-hover:text-sky-600">
                {post.title}
              </h3>
            </div>
          </Link>
        )
      })}
    </div>
  )
}