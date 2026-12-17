import React from "react"
import { FeaturedStoryCard } from "./featured-story-card"
import { LatestFeedSidebar } from "./latest-feed-sidebar"
import { SubStoriesStrip } from "./sub-stories-strip"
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
            No blog posts published yet
          </h1>
          <p className="mt-2 text-sm text-zinc-500">
            Publish a post from the admin dashboard to display it live in the hero section.
          </p>
        </div>
      </section>
    )
  }

  const [featuredPost, ...remainingPosts] = posts
  const subStories = remainingPosts.slice(0, 3)
  const latestPosts = remainingPosts.slice(3)

  return (
    <section className="w-full bg-white text-zinc-900">
      <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN: FEATURED STORY + 3-CARD BOTTOM STRIP */}
          <div className="lg:col-span-8">
            <FeaturedStoryCard post={featuredPost} />
            <SubStoriesStrip posts={subStories} />
          </div>

          {/* RIGHT COLUMN: FULL LATEST FEED SIDEBAR */}
          <div className="border-t border-zinc-500 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <div className="overflow-hidden rounded-xl border border-zinc-500 bg-white shadow-xs">
              <LatestFeedSidebar posts={latestPosts} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}