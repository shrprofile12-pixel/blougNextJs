import React from "react"
import { FeaturedStoryCard } from "./featured-story-card"
import { LatestFeedSidebar } from "./latest-feed-sidebar"
import type { HeroPostItem } from "./types"

type EditorialHeroProps = {
  posts: HeroPostItem[]
}

export function EditorialHero({ posts }: EditorialHeroProps) {
  if (!posts || posts.length === 0) {
    return (
      <section className="w-full bg-white px-6 py-16 text-center text-zinc-900">
        <div className="mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white p-10 shadow-xs">
          <h1 className="text-2xl font-bold text-zinc-900">
            Abhi koi blog published nahi hai
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Dashboard se blog publish karein to hero section mein live show ho jayega.
          </p>
        </div>
      </section>
    )
  }

  const [featuredPost, ...latestPosts] = posts

  return (
    <section className="w-full bg-white text-zinc-900">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <FeaturedStoryCard post={featuredPost} />
          </div>
          <div className="lg:col-span-4 border-t border-zinc-200 lg:border-t-0 lg:border-l">
            <LatestFeedSidebar posts={latestPosts} />
          </div>
        </div>
      </div>
    </section>
  )
}