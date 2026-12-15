import React from "react"
import Link from "next/link"
import { ImageIcon } from "lucide-react"
import type { HeroPostItem } from "./types"

type FeaturedStoryCardProps = {
  post: HeroPostItem
}

function getCoverImage(images?: HeroPostItem["images"]) {
  if (!images || images.length === 0) return null
  const topImg = images.find((img) => img.position === "top")
  return (topImg || images[0])?.url || null
}

function formatStoryTimestamp(dateStr: string) {
  const date = new Date(dateStr)
  const diffMinutes = Math.max(
    1,
    Math.floor((Date.now() - date.getTime()) / (1000 * 60))
  )
  const timeLabel = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).toLowerCase()

  if (diffMinutes < 60) {
    return `${diffMinutes} minutes ago | ${timeLabel}`
  }

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) {
    return `${diffHours} hours ago | ${timeLabel}`
  }

  const dateLabel = date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  })
  return `${dateLabel} | ${timeLabel}`
}

export function FeaturedStoryCard({ post }: FeaturedStoryCardProps) {
  const coverUrl = getCoverImage(post.images)

  return (
    <article className="group relative min-h-[380px] w-full overflow-hidden bg-zinc-900 sm:min-h-[460px] lg:min-h-[520px]">
      <Link href={`/blog/${post.slug}`} className="block h-full w-full">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={post.title}
            className="h-full min-h-[380px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-103 sm:min-h-[460px] lg:min-h-[520px]"
          />
        ) : (
          <div className="flex h-full min-h-[380px] w-full flex-col items-center justify-center gap-2 bg-zinc-800 text-zinc-400 sm:min-h-[460px] lg:min-h-[520px]">
            <ImageIcon className="h-10 w-10" />
            <span className="text-sm">No cover image</span>
          </div>
        )}

        {/* DARK GRADIENT OVERLAY FOR READABLE HEADLINE */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

        {/* TIMESTAMP + LARGE HEADLINE */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <p className="mb-1.5 text-xs font-medium text-zinc-200/90 sm:text-sm">
            {formatStoryTimestamp(post.createdAt)}
          </p>
          <h1 className="max-w-3xl text-2xl font-bold leading-tight tracking-tight text-white transition-colors group-hover:text-sky-300 sm:text-4xl">
            {post.title}
          </h1>
        </div>
      </Link>
    </article>
  )
}