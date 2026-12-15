import React from "react"
import Link from "next/link"
import { ArrowLeft, Calendar, Clock, User } from "lucide-react"
import { LatestFeedSidebar } from "@/components/hero/latest-feed-sidebar"
import type { HeroPostItem } from "@/components/hero/types"
import type { BlogPostImage, BlogShowcasePost } from "./types"

type ArticleReaderProps = {
  post: BlogShowcasePost
  relatedPosts: BlogShowcasePost[]
  latestPosts?: HeroPostItem[]
}

function estimateReadingTime(html: string) {
  const words = html
    .replace(/<[^>]*>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(words / 200))
  return `${minutes} min read`
}

function formatFullDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  })
}

function splitContentAtMidpoint(html: string) {
  const closingTagRegex = /<\/(p|h1|h2|h3|h4|ul|ol|blockquote)>/gi
  const matches = [...html.matchAll(closingTagRegex)]

  if (matches.length < 2) {
    return { firstHalf: html, secondHalf: "" }
  }

  const midIndex = Math.floor(matches.length / 2)
  const splitMatch = matches[midIndex - 1]
  const splitPosition = (splitMatch.index ?? 0) + splitMatch[0].length

  return {
    firstHalf: html.slice(0, splitPosition),
    secondHalf: html.slice(splitPosition),
  }
}

function ImageGallery({
  images,
  altPrefix,
}: {
  images: BlogPostImage[]
  altPrefix: string
}) {
  if (images.length === 0) return null

  return (
    <div className="my-8 space-y-6">
      {images.map((img, index) => (
        <figure
          key={img.id || `${img.url}-${index}`}
          className="overflow-hidden rounded-2xl border bg-muted/30"
        >
          <img
            src={img.url}
            alt={img.caption || `${altPrefix} image ${index + 1}`}
            className="max-h-[540px] w-full object-cover"
          />
          {img.caption && (
            <figcaption className="border-t bg-card px-4 py-2.5 text-center text-xs text-muted-foreground">
              {img.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}

export function ArticleReader({
  post,
  relatedPosts,
  latestPosts = [],
}: ArticleReaderProps) {
  const topImages = post.images.filter((img) => img.position === "top")
  const centerImages = post.images.filter((img) => img.position === "center")
  const bottomImages = post.images.filter((img) => img.position === "bottom")
  const unpositionedImages = post.images.filter(
    (img) =>
      img.position !== "top" &&
      img.position !== "center" &&
      img.position !== "bottom"
  )

  const heroImages = [...topImages, ...unpositionedImages]
  const { firstHalf, secondHalf } = splitContentAtMidpoint(post.content)

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* TOP BACK NAVIGATION */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to article
        </Link>

        {/* <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-sky-600 transition-colors hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
        >
          Back to all articles
        </Link> */}
      </div>

      {/* MAIN ARTICLE + SIDEBAR LATEST FEED */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <article id="article-top" className="min-w-0 lg:col-span-8">
          {/* ARTICLE HEADER */}
          <header className="space-y-4 border-b pb-6">
            <Link
              href={`/blog?category=${encodeURIComponent(post.categorySlug)}`}
              className="inline-block rounded-full bg-sky-500/10 px-3.5 py-1 text-xs font-semibold tracking-wide text-sky-700 capitalize transition-colors hover:bg-sky-500/20 dark:text-sky-300"
            >
              {post.categoryName}
            </Link>

            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4" />
                By{" "}
                <strong className="font-medium text-foreground">
                  {post.authorName}
                </strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {formatFullDate(post.createdAt)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {estimateReadingTime(post.content)}
              </span>
            </div>
          </header>

          {/* TOP IMAGES */}
          <ImageGallery images={heroImages} altPrefix={post.title} />

          {/* FIRST HALF OF ARTICLE BODY */}
          <div
            className="prose prose-zinc dark:prose-invert max-w-none text-base leading-relaxed [&_h1]:mt-8 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-7 [&_h2]:mb-2.5 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_mark]:rounded-xs [&_mark]:bg-yellow-200 [&_mark]:px-1 [&_mark]:text-zinc-900 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: firstHalf }}
          />

          {/* CENTER IMAGES */}
          <ImageGallery images={centerImages} altPrefix={post.title} />

          {/* SECOND HALF OF ARTICLE BODY */}
          {secondHalf && (
            <div
              className="prose prose-zinc dark:prose-invert max-w-none text-base leading-relaxed [&_h1]:mt-8 [&_h1]:mb-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:mt-7 [&_h2]:mb-2.5 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-lg [&_h3]:font-semibold [&_mark]:rounded-xs [&_mark]:bg-yellow-200 [&_mark]:px-1 [&_mark]:text-zinc-900 [&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6"
              dangerouslySetInnerHTML={{ __html: secondHalf }}
            />
          )}

          {/* BOTTOM IMAGES */}
          <ImageGallery images={bottomImages} altPrefix={post.title} />

          {/* BOTTOM BACK TO ARTICLE & BLOG LINKS */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to article
            </Link>

            
          </div>

          {/* RELATED POSTS */}
          {relatedPosts.length > 0 && (
            <section className="mt-12 border-t pt-10">
              <h2 className="mb-6 text-xl font-bold tracking-tight">
                More in {post.categoryName}
              </h2>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {relatedPosts.map((related) => {
                  const cover = related.images[0]?.url
                  return (
                    <Link
                      key={related.id}
                      href={`/blog/${related.slug}`}
                      className="group flex items-center gap-4 rounded-xl border bg-card p-3 transition-all hover:border-sky-300 hover:shadow-xs dark:hover:border-sky-800"
                    >
                      {cover && (
                        <img
                          src={cover}
                          alt={related.title}
                          className="h-20 w-24 shrink-0 rounded-lg object-cover"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-muted-foreground">
                          {formatFullDate(related.createdAt)}
                        </p>
                        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug transition-colors group-hover:text-sky-600 dark:group-hover:text-sky-400">
                          {related.title}
                        </h3>
                      </div>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}
        </article>

        {/* SIDEBAR: ALL OTHER PUBLISHED POSTS AS A LIST (NON-STICKY) */}
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-zinc-800 shadow-xs">
            <LatestFeedSidebar posts={latestPosts} />
          </div>
        </div>
      </div>
    </div>
  )
}