"use client"

import React from "react"
import type { BlogImageItem } from "@/components/editor/blog-images-manager"

type BlogArticlePreviewProps = {
  title: string
  category?: string
  contentHtml: string
  images: BlogImageItem[]
}

function splitHtmlInHalf(html: string): [string, string] {
  const trimmed = html.trim()
  if (!trimmed) return ["", ""]

  const closingTagRegex = /<\/p>|<\/h[1-6]>|<\/ul>|<\/ol>|<\/blockquote>/gi
  const matches = [...trimmed.matchAll(closingTagRegex)]

  if (matches.length < 2) {
    return [trimmed, ""]
  }

  const midMatch = matches[Math.floor(matches.length / 2)]
  if (midMatch.index === undefined) {
    return [trimmed, ""]
  }

  const splitIndex = midMatch.index + midMatch[0].length
  return [trimmed.slice(0, splitIndex), trimmed.slice(splitIndex)]
}

function ImageSection({
  items,
  positionName,
}: {
  items: BlogImageItem[]
  positionName: "top" | "center" | "bottom"
}) {
  if (items.length === 0) return null

  return (
    <div className="my-6 space-y-4">
      {items.map((img, index) => (
        <figure
          key={img.id ?? `${positionName}-${index}`}
          className="overflow-hidden rounded-xl border bg-muted/30"
        >
          <img
            src={img.url}
            alt={img.caption || `${positionName} image ${index + 1}`}
            className="max-h-[460px] w-full object-cover"
          />
          {img.caption && (
            <figcaption className="border-t px-3 py-2 text-center text-xs text-muted-foreground">
              {img.caption}
            </figcaption>
          )}
        </figure>
      ))}
    </div>
  )
}

export function BlogArticlePreview({
  title,
  category,
  contentHtml,
  images,
}: BlogArticlePreviewProps) {
  const topImages = images.filter((img) => img.position === "top")
  const centerImages = images.filter((img) => img.position === "center")
  const bottomImages = images.filter((img) => img.position === "bottom")

  const hasCenterImages = centerImages.length > 0
  const [firstPartHtml, secondPartHtml] = hasCenterImages
    ? splitHtmlInHalf(contentHtml)
    : [contentHtml, ""]

  const plainText = contentHtml.replace(/<[^>]*>/g, "").trim()
  const hasContent =
    title.trim().length > 0 || plainText.length > 0 || images.length > 0

  if (!hasContent) {
    return (
      <div className="rounded-xl border border-dashed p-8 text-center text-sm text-muted-foreground">
        Title, description, ya images add karein—yahan blog preview dikhega.
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl rounded-xl border bg-card p-6 text-card-foreground shadow-xs sm:p-8">
      <div className="mb-3 flex items-center gap-2">
        {category && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium capitalize text-primary">
            {category}
          </span>
        )}
        <span className="text-xs text-muted-foreground">Blog Preview</span>
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        {title.trim() || "Untitled Blog Post"}
      </h1>

      {/* TOP IMAGES */}
      <ImageSection items={topImages} positionName="top" />

      {/* RICH TEXT (PART 1) */}
      {firstPartHtml && (
        <div
          className="mt-6 max-w-none space-y-3 text-sm leading-7 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_mark]:rounded [&_mark]:bg-yellow-200/80 [&_mark]:px-1 [&_mark]:text-foreground dark:[&_mark]:bg-yellow-500/30 [&_p]:leading-7 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6"
          dangerouslySetInnerHTML={{ __html: firstPartHtml }}
        />
      )}

      {/* CENTER IMAGES */}
      <ImageSection items={centerImages} positionName="center" />

      {/* RICH TEXT (PART 2) */}
      {secondPartHtml && (
        <div
          className="mt-4 max-w-none space-y-3 text-sm leading-7 [&_h1]:text-2xl [&_h1]:font-bold [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:text-lg [&_h3]:font-semibold [&_mark]:rounded [&_mark]:bg-yellow-200/80 [&_mark]:px-1 [&_mark]:text-foreground dark:[&_mark]:bg-yellow-500/30 [&_p]:leading-7 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6"
          dangerouslySetInnerHTML={{ __html: secondPartHtml }}
        />
      )}

      {/* BOTTOM IMAGES */}
      <ImageSection items={bottomImages} positionName="bottom" />
    </article>
  )
}