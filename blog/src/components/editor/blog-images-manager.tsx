"use client"

import React, { useState } from "react"
import { Trash2, ImagePlus, Crop } from "lucide-react"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ImageCropModal } from "@/components/editor/image-crop-modal"
import { cn } from "@/lib/utils"

export type ImagePosition = "top" | "center" | "bottom"

export type BlogImageItem = {
  id: string
  url: string
  position: ImagePosition
  caption: string
}

type BlogImagesManagerProps = {
  images: BlogImageItem[]
  onChange: (images: BlogImageItem[]) => void
}

export function BlogImagesManager({ images, onChange }: BlogImagesManagerProps) {
  const [croppingImage, setCroppingImage] = useState<BlogImageItem | null>(null)

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const readAsDataUrl = (file: File) =>
      new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result || ""))
        reader.onerror = reject
        reader.readAsDataURL(file)
      })

    const newItems: BlogImageItem[] = await Promise.all(
      Array.from(files).map(async (file) => ({
        id: crypto.randomUUID(),
        url: await readAsDataUrl(file),
        position: "center" as ImagePosition,
        caption: "",
      }))
    )

    onChange([...images, ...newItems])
    e.target.value = ""
  }

  const updatePosition = (id: string, position: ImagePosition) => {
    onChange(
      images.map((img) => (img.id === id ? { ...img, position } : img))
    )
  }

  const updateCaption = (id: string, caption: string) => {
    onChange(
      images.map((img) => (img.id === id ? { ...img, caption } : img))
    )
  }

  const removeImage = (id: string) => {
    onChange(images.filter((img) => img.id !== id))
  }

  const handleApplyCrop = (croppedDataUrl: string) => {
    if (!croppingImage) return
    onChange(
      images.map((img) =>
        img.id === croppingImage.id ? { ...img, url: croppedDataUrl } : img
      )
    )
    setCroppingImage(null)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <Label className="text-sm font-medium">
          Blog Pictures ({images.length})
        </Label>

        <label
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "cursor-pointer gap-2"
          )}
        >
          <ImagePlus className="h-4 w-4" />
          Add Pictures
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFilesSelected}
            className="hidden"
          />
        </label>
      </div>

      {images.length === 0 ? (
        <div className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
          Koi picture add nahi hui. Upar &ldquo;Add Pictures&rdquo; par click kar ke aik ya zyada images select karein.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {images.map((img) => (
            <div
              key={img.id}
              className="space-y-3 rounded-lg border bg-card p-3 shadow-xs"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-md bg-muted">
                <img
                  src={img.url}
                  alt={img.caption || "Blog image preview"}
                  className="h-full w-full object-cover"
                />

                <div className="absolute right-2 top-2 flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    className="h-7 w-7 shadow-xs"
                    onClick={() => setCroppingImage(img)}
                    aria-label="Crop image"
                    title="Crop image"
                  >
                    <Crop className="h-3.5 w-3.5" />
                  </Button>

                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    className="h-7 w-7 shadow-xs"
                    onClick={() => removeImage(img.id)}
                    aria-label="Remove image"
                    title="Remove image"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-xs">Layout Position</Label>
                <select
                  value={img.position}
                  onChange={(e) =>
                    updatePosition(img.id, e.target.value as ImagePosition)
                  }
                  className="h-9 w-full rounded-md border bg-background px-3 text-xs font-medium"
                >
                  <option value="top">Top (Blog ke shuru mein)</option>
                  <option value="center">Center (Description ke darmiyan mein)</option>
                  <option value="bottom">Bottom (Blog ke aakhir mein)</option>
                </select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs">Caption (Optional)</Label>
                <Input
                  placeholder="Image caption..."
                  value={img.caption}
                  onChange={(e) => updateCaption(img.id, e.target.value)}
                  className="h-8 text-xs"
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {croppingImage && (
        <ImageCropModal
          imageSrc={croppingImage.url}
          onCancel={() => setCroppingImage(null)}
          onApplyCrop={handleApplyCrop}
        />
      )}
    </div>
  )
}