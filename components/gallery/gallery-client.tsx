"use client"

import { useState } from "react"
import { X, ImageIcon } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"

type GalleryCategory = "all" | "events" | "culture" | "service"

interface GalleryImage {
  id: string
  category: Exclude<GalleryCategory, "all">
  alt: string
  aspectClass: string
  color: string
}

const images: GalleryImage[] = [
  {
    id: "1",
    category: "events",
    alt: "Welcome Back Social",
    aspectClass: "aspect-[4/3]",
    color: "bg-primary/10",
  },
  {
    id: "2",
    category: "culture",
    alt: "Cuban Heritage Night Performance",
    aspectClass: "aspect-square",
    color: "bg-accent/10",
  },
  {
    id: "3",
    category: "service",
    alt: "Beach Cleanup Volunteers",
    aspectClass: "aspect-[3/4]",
    color: "bg-primary/10",
  },
  {
    id: "4",
    category: "events",
    alt: "Salsa Night Dancing",
    aspectClass: "aspect-[4/3]",
    color: "bg-accent/10",
  },
  {
    id: "5",
    category: "culture",
    alt: "Traditional Cuban Cuisine Showcase",
    aspectClass: "aspect-square",
    color: "bg-primary/10",
  },
  {
    id: "6",
    category: "service",
    alt: "Thanksgiving Food Drive",
    aspectClass: "aspect-[4/3]",
    color: "bg-accent/10",
  },
  {
    id: "7",
    category: "events",
    alt: "Fall Kickoff BBQ",
    aspectClass: "aspect-[3/4]",
    color: "bg-primary/10",
  },
  {
    id: "8",
    category: "culture",
    alt: "Domino Tournament",
    aspectClass: "aspect-square",
    color: "bg-accent/10",
  },
  {
    id: "9",
    category: "events",
    alt: "Networking Mixer",
    aspectClass: "aspect-[4/3]",
    color: "bg-primary/10",
  },
]

const categories: { value: GalleryCategory; label: string }[] = [
  { value: "all", label: "All" },
  { value: "events", label: "Events" },
  { value: "culture", label: "Culture" },
  { value: "service", label: "Community Service" },
]

export function GalleryClient() {
  const [category, setCategory] = useState<GalleryCategory>("all")
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null)

  const filtered =
    category === "all" ? images : images.filter((img) => img.category === category)

  return (
    <>
      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap items-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat.value}
            onClick={() => setCategory(cat.value)}
            className={cn(
              "rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
              category === cat.value
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-secondary"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((img) => (
          <button
            key={img.id}
            onClick={() => setSelectedImage(img)}
            className={cn(
              "group mb-4 block w-full overflow-hidden rounded-xl transition-shadow hover:shadow-md focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
              img.color
            )}
          >
            <div
              className={cn(
                "flex items-center justify-center",
                img.aspectClass
              )}
            >
              <div className="flex flex-col items-center gap-2 text-muted-foreground transition-transform group-hover:scale-105">
                <ImageIcon className="size-8" />
                <span className="text-xs font-medium">{img.alt}</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <Dialog
        open={!!selectedImage}
        onOpenChange={() => setSelectedImage(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogTitle className="sr-only">
            {selectedImage?.alt ?? "Gallery image"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Full-size view of {selectedImage?.alt ?? "gallery image"}
          </DialogDescription>
          {selectedImage && (
            <div
              className={cn(
                "flex items-center justify-center rounded-lg",
                selectedImage.color,
                "aspect-video"
              )}
            >
              <div className="flex flex-col items-center gap-3 text-muted-foreground">
                <ImageIcon className="size-12" />
                <span className="text-sm font-medium">
                  {selectedImage.alt}
                </span>
                <span className="text-xs capitalize text-muted-foreground">
                  {selectedImage.category}
                </span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
