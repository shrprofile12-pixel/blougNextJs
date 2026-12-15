export type BlogPostImage = {
  id?: string
  url: string
  position?: "top" | "center" | "bottom"
  caption?: string
}

export type BlogShowcasePost = {
  id: string
  title: string
  slug: string
  content: string
  createdAt: string
  categoryName: string
  categorySlug: string
  authorName: string
  images: BlogPostImage[]
}

export type BlogCategoryOption = {
  slug: string
  label: string
}