"use client"

import React, { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

type ImageCropModalProps = {
  imageSrc: string
  onCancel: () => void
  onApplyCrop: (croppedDataUrl: string) => void
}

export function ImageCropModal({
  imageSrc,
  onCancel,
  onApplyCrop,
}: ImageCropModalProps) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [zoom, setZoom] = useState(1)
  const [aspect, setAspect] = useState<"16/9" | "4/3" | "1/1">("16/9")
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const img = new Image()
    img.src = imageSrc
    img.onload = () => {
      setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight })
    }
  }, [imageSrc])

  const getAspectRatioValue = () => {
    if (aspect === "1/1") return 1
    if (aspect === "4/3") return 4 / 3
    return 16 / 9
  }

  const handleCrop = () => {
    if (!naturalSize.width || !naturalSize.height) return

    const targetRatio = getAspectRatioValue()
    const currentRatio = naturalSize.width / naturalSize.height

    let baseCropW = naturalSize.width
    let baseCropH = naturalSize.height

    if (currentRatio > targetRatio) {
      baseCropW = naturalSize.height * targetRatio
    } else {
      baseCropH = naturalSize.width / targetRatio
    }

    const cropW = baseCropW / zoom
    const cropH = baseCropH / zoom
    const cropX = (naturalSize.width - cropW) / 2
    const cropY = (naturalSize.height - cropH) / 2

    const canvas = document.createElement("canvas")
    canvas.width = Math.round(cropW)
    canvas.height = Math.round(cropH)

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const sourceImg = new Image()
    sourceImg.src = imageSrc
    sourceImg.onload = () => {
      ctx.drawImage(
        sourceImg,
        cropX,
        cropY,
        cropW,
        cropH,
        0,
        0,
        canvas.width,
        canvas.height
      )
      onApplyCrop(canvas.toDataURL("image/jpeg", 0.9))
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="w-full max-w-lg space-y-4 rounded-xl border bg-background p-5 shadow-lg">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold">Crop Image</h3>
          <div className="flex gap-1">
            {(["16/9", "4/3", "1/1"] as const).map((ratio) => (
              <Button
                key={ratio}
                type="button"
                size="sm"
                variant={aspect === ratio ? "default" : "outline"}
                onClick={() => setAspect(ratio)}
              >
                {ratio}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex max-h-72 items-center justify-center overflow-hidden rounded-lg border bg-muted/30 p-2">
          <img
            ref={imgRef}
            src={imageSrc}
            alt="Crop preview"
            style={{ transform: `scale(${zoom})` }}
            className="max-h-64 object-contain transition-transform"
          />
        </div>

        <div className="space-y-1">
          <Label htmlFor="crop-zoom">Zoom: {zoom.toFixed(1)}x</Label>
          <input
            id="crop-zoom"
            type="range"
            min={1}
            max={2.5}
            step={0.1}
            value={zoom}
            onChange={(e) => setZoom(Number(e.target.value))}
            className="w-full"
          />
        </div>

        <div className="flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="button" onClick={handleCrop}>
            Apply Crop
          </Button>
        </div>
      </div>
    </div>
  )
}