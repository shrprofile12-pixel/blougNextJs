export type HeroPostImage = {
  id?: string
  url: string
  position?: "top" | "center" | "bottom"
  caption?: string
}

export type HeroPostItem = {
  id: string
  title: string
  slug: string
  content: string
  createdAt: string
  categoryName: string
  categorySlug: string
  authorName?: string
  images?: HeroPostImage[]
}