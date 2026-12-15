"use client"

import React, { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export type DashboardBlogRow = {
  id: string
  title: string
  slug: string
  content: string
  published: boolean
  createdAt: string
  categoryName: string
  categorySlug: string
  authorName: string
  authorEmail: string
  images: unknown[]
}

type TotalBlogsTableProps = {
  posts: DashboardBlogRow[]
  onEditPost?: (post: DashboardBlogRow) => void
  onDeletePost?: (id: string) => void
}

const FILTER_TABS = [
  { slug: "all", label: "All" },
  { slug: "sports", label: "Sports" },
  { slug: "food", label: "Food" },
  { slug: "tech", label: "Tech" },
  { slug: "lifestyle", label: "Lifestyle" },
]

function formatRelativeDate(isoDate: string) {
  const date = new Date(isoDate)
  const diffMs = Date.now() - date.getTime()
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))

  if (diffHours < 1) return "Just now"
  if (diffHours < 24) return `${diffHours} hrs ago`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays === 1) return "Yesterday"
  if (diffDays < 7) return `${diffDays} days ago`

  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

export function TotalBlogsTable({
  posts,
  onEditPost,
  onDeletePost,
}: TotalBlogsTableProps) {
  const [selectedFilter, setSelectedFilter] = useState("all")

  const filteredPosts = useMemo(() => {
    if (selectedFilter === "all") return posts
    return posts.filter(
      (post) => post.categorySlug.toLowerCase() === selectedFilter
    )
  }, [posts, selectedFilter])

  return (
    <div className="rounded-2xl border bg-card p-6 text-card-foreground shadow-xs">
      {/* HEADER + FILTER PILLS */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">Total Blogs</h2>
          <p className="text-sm text-muted-foreground">
            Latest published and draft blog posts across categories
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center rounded-xl border bg-muted/40 p-1">
            {FILTER_TABS.map((tab) => {
              const active = selectedFilter === tab.slug
              return (
                <button
                  key={tab.slug}
                  type="button"
                  onClick={() => setSelectedFilter(tab.slug)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "bg-background text-foreground shadow-xs"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-1 text-xs font-medium text-foreground hover:underline"
          >
            View All
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* TABLE */}
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b text-xs font-medium text-muted-foreground">
              <th className="pb-3 pr-4">Blog ID</th>
              <th className="pb-3 pr-4">Title &amp; Author</th>
              <th className="pb-3 pr-4">Category</th>
              <th className="pb-3 pr-4">Status</th>
              <th className="pb-3 pr-4">Date</th>
              <th className="pb-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {filteredPosts.length === 0 ? (
              <tr>
                <td
                  colSpan={6}
                  className="py-10 text-center text-sm text-muted-foreground"
                >
                  Is category mein abhi koi blog post mojood nahi hai.
                </td>
              </tr>
            ) : (
              filteredPosts.map((post, idx) => {
                const shortCode = `#BLG-${String(posts.length - idx).padStart(
                  4,
                  "0"
                )}`

                return (
                  <tr
                    key={post.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    {/* BLOG ID */}
                    <td className="py-4 pr-4 font-semibold whitespace-nowrap">
                      {shortCode}
                    </td>

                    {/* TITLE + AUTHOR */}
                    <td className="py-4 pr-4">
                      <div className="font-medium text-foreground">
                        {post.title}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        by {post.authorName}
                        {post.authorEmail ? ` • ${post.authorEmail}` : ""}
                      </div>
                    </td>

                    {/* CATEGORY + IMAGES COUNT */}
                    <td className="py-4 pr-4">
                      <div className="font-medium capitalize">
                        {post.categoryName}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {post.images.length}{" "}
                        {post.images.length === 1 ? "picture" : "pictures"}
                      </div>
                    </td>

                    {/* STATUS PILL */}
                    <td className="py-4 pr-4 whitespace-nowrap">
                      {post.published ? (
                        <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                          Published
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                          Draft
                        </span>
                      )}
                    </td>

                    {/* DATE */}
                    <td className="py-4 pr-4 text-xs text-muted-foreground whitespace-nowrap">
                      {formatRelativeDate(post.createdAt)}
                    </td>

                    {/* ACTIONS */}
                    <td className="py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center justify-end gap-1">
                        {onEditPost && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => onEditPost(post)}
                            title="Edit blog"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </Button>
                        )}
                        {onDeletePost && (
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                            onClick={() => onDeletePost(post.id)}
                            title="Delete blog"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}