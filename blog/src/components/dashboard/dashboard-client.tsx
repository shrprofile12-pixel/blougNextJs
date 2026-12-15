"use client"

import React, { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import {
  DashboardSidebar,
  type DashboardSection,
} from "@/components/dashboard/dashboard-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { BlogDescriptionEditor } from "@/components/editor/blog-description-editor"
import {
  BlogImagesManager,
  type BlogImageItem,
} from "@/components/editor/blog-images-manager"
import { BlogArticlePreview } from "@/components/dashboard/blog/blog-article-preview"
import {
  TotalBlogsTable,
  type DashboardBlogRow,
} from "@/components/dashboard/total-blogs-table"

type DashboardClientProps = {
  totalUsers: number
  totalBlogs?: number
  initialPosts?: DashboardBlogRow[]
}

const CATEGORIES = [
  { slug: "sports", label: "Sports" },
  { slug: "food", label: "Food" },
  { slug: "tech", label: "Tech" },
  { slug: "lifestyle", label: "Lifestyle" },
]

export function DashboardClient({
  totalUsers,
  totalBlogs = 0,
  initialPosts = [],
}: DashboardClientProps) {
  const router = useRouter()
  const [activeSection, setActiveSection] =
    useState<DashboardSection>("create-blog")
  const [editorMode, setEditorMode] = useState<"edit" | "preview">("edit")

  const [posts, setPosts] = useState<DashboardBlogRow[]>(initialPosts)
  const [editingPostId, setEditingPostId] = useState<string | null>(null)

  const [title, setTitle] = useState("")
  const [categorySlug, setCategorySlug] = useState("sports")
  const [description, setDescription] = useState("")
  const [images, setImages] = useState<BlogImageItem[]>([])

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{
    type: "success" | "error"
    message: string
  } | null>(null)

  useEffect(() => {
    setPosts(initialPosts)
  }, [initialPosts])

  const selectedCategoryLabel =
    CATEGORIES.find((c) => c.slug === categorySlug)?.label || categorySlug

  const resetEditorForm = () => {
    setEditingPostId(null)
    setTitle("")
    setCategorySlug("sports")
    setDescription("")
    setImages([])
    setEditorMode("edit")
  }

  const handleSelectSection = (section: DashboardSection) => {
    setFeedback(null)
    if (section === "create-blog" && editingPostId) {
      resetEditorForm()
    }
    setActiveSection(section)
  }

  const handleStartEditPost = (post: DashboardBlogRow) => {
    setFeedback(null)
    setEditingPostId(post.id)
    setTitle(post.title)
    setCategorySlug(post.categorySlug || "sports")
    setDescription(post.content)
    setImages(Array.isArray(post.images) ? (post.images as BlogImageItem[]) : [])
    setEditorMode("edit")
    setActiveSection("edit-blog")
  }

  const handleDeletePost = async (id: string) => {
    setFeedback(null)
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: "DELETE",
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setFeedback({
          type: "error",
          message: data?.error || "Failed to delete blog post.",
        })
        return
      }
      setPosts((prev) => prev.filter((p) => p.id !== id))
      if (editingPostId === id) {
        resetEditorForm()
      }
      router.refresh()
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while deleting post.",
      })
    }
  }

  const submitPost = async () => {
    setFeedback(null)

    const plainText = description.replace(/<[^>]*>/g, "").trim()
    if (!title.trim()) {
      setFeedback({ type: "error", message: "Please enter a blog title." })
      setEditorMode("edit")
      return
    }
    if (!plainText) {
      setFeedback({
        type: "error",
        message: "Please write blog content before publishing.",
      })
      setEditorMode("edit")
      return
    }

    setIsSubmitting(true)
    try {
      const isEditing = Boolean(editingPostId)
      const endpoint = isEditing ? `/api/posts/${editingPostId}` : "/api/posts"
      const method = isEditing ? "PATCH" : "POST"

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          categorySlug,
          content: description,
          images,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        setFeedback({
          type: "error",
          message:
            data?.error ||
            (isEditing
              ? "Failed to update blog post."
              : "Failed to publish blog post."),
        })
        return
      }

      if (data?.post) {
        const savedRow: DashboardBlogRow = {
          id: data.post.id,
          title: data.post.title,
          slug: data.post.slug,
          content: data.post.content,
          published: data.post.published,
          createdAt: data.post.createdAt || new Date().toISOString(),
          categoryName: data.post.category?.name || selectedCategoryLabel,
          categorySlug: data.post.category?.slug || categorySlug,
          authorName: data.post.author?.name || "admin",
          authorEmail: data.post.author?.email || "",
          images: Array.isArray(data.post.images) ? data.post.images : images,
        }

        setPosts((prev) =>
          isEditing
            ? prev.map((p) => (p.id === savedRow.id ? savedRow : p))
            : [savedRow, ...prev]
        )
      }

      resetEditorForm()
      setActiveSection("total-blogs")
      setFeedback({
        type: "success",
        message: isEditing
          ? "Blog post updated successfully!"
          : "Blog post published successfully!",
      })
      router.refresh()
    } catch {
      setFeedback({
        type: "error",
        message: "Network error while saving post.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault()
    await submitPost()
  }

  const headerTitleMap: Record<DashboardSection, string> = {
    "create-blog": "Create Blog",
    "total-blogs": `Total Blogs (${posts.length || totalBlogs})`,
    "edit-blog": editingPostId ? "Edit Blog" : "Select a Blog to Edit",
    users: `Total Users (${totalUsers})`,
    settings: "Settings",
  }

  const isFormSection =
    activeSection === "create-blog" || activeSection === "edit-blog"

  return (
    <div className="flex min-h-screen w-full">
      <DashboardSidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        totalUsers={totalUsers}
        totalBlogs={posts.length || totalBlogs}
      />

      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-2 border-b bg-background px-4">
          <SidebarTrigger />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <h1 className="text-base font-semibold">
            {headerTitleMap[activeSection]}
          </h1>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-6">
          {feedback && (
            <div
              className={`mb-6 rounded-md border px-4 py-3 text-sm ${
                feedback.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                  : "border-destructive/40 bg-destructive/10 text-destructive"
              }`}
            >
              {feedback.message}
            </div>
          )}

          {isFormSection && (
            <Card>
              <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
                <CardTitle>
                  {activeSection === "edit-blog" && editingPostId
                    ? "Edit Blog Post"
                    : "Create Blog"}
                </CardTitle>

                <div className="flex items-center gap-2">
                  {activeSection === "edit-blog" && editingPostId && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        resetEditorForm()
                        setActiveSection("total-blogs")
                      }}
                    >
                      Cancel Edit
                    </Button>
                  )}

                  <Button
                    type="button"
                    variant={editorMode === "edit" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setEditorMode("edit")}
                  >
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant={editorMode === "preview" ? "default" : "outline"}
                    size="sm"
                    onClick={() => setEditorMode("preview")}
                  >
                    Preview Blog
                  </Button>
                </div>
              </CardHeader>

              <CardContent>
                {activeSection === "edit-blog" && !editingPostId ? (
                  <div className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      Neeche list mein se kisi bhi blog ke Edit icon par click karein:
                    </p>
                    <TotalBlogsTable
                      posts={posts}
                      onEditPost={handleStartEditPost}
                      onDeletePost={handleDeletePost}
                    />
                  </div>
                ) : editorMode === "preview" ? (
                  <div className="space-y-6">
                    <BlogArticlePreview
                      title={title}
                      category={selectedCategoryLabel}
                      contentHtml={description}
                      images={images}
                    />

                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setEditorMode("edit")}
                        disabled={isSubmitting}
                      >
                        Back to Edit
                      </Button>
                      <Button
                        type="button"
                        onClick={submitPost}
                        disabled={isSubmitting}
                      >
                        {isSubmitting
                          ? "Saving..."
                          : editingPostId
                          ? "Update Post"
                          : "Publish Post"}
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handlePublish} className="space-y-6">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title *</Label>
                        <Input
                          id="title"
                          placeholder="Enter blog title..."
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          disabled={isSubmitting}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="category">Category *</Label>
                        <select
                          id="category"
                          value={categorySlug}
                          onChange={(e) => setCategorySlug(e.target.value)}
                          disabled={isSubmitting}
                          className="h-9 w-full rounded-md border bg-background px-3 text-sm"
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat.slug} value={cat.slug}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <BlogDescriptionEditor
                      value={description}
                      onChange={setDescription}
                    />

                    <BlogImagesManager
                      images={images}
                      onChange={setImages}
                    />

                    <div className="flex justify-end gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => setEditorMode("preview")}
                        disabled={isSubmitting}
                      >
                        Preview Blog
                      </Button>
                      <Button type="submit" disabled={isSubmitting}>
                        {isSubmitting
                          ? "Saving..."
                          : editingPostId
                          ? "Update Post"
                          : "Publish Post"}
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>
          )}

          {activeSection === "total-blogs" && (
            <TotalBlogsTable
              posts={posts}
              onEditPost={handleStartEditPost}
              onDeletePost={handleDeletePost}
            />
          )}

          {activeSection === "users" && (
            <Card>
              <CardHeader>
                <CardTitle>Total Users ({totalUsers})</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Registered database users count:{" "}
                <strong className="text-foreground">{totalUsers}</strong>
              </CardContent>
            </Card>
          )}

          {activeSection === "settings" && (
            <Card>
              <CardHeader>
                <CardTitle>Dashboard Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>Admin account: <strong className="text-foreground">admin</strong></p>
                <p>Default categories: Sports, Food, Tech, Lifestyle</p>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}