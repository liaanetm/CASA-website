import type { Metadata } from "next"
import { GalleryClient } from "@/components/gallery/gallery-client"

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse photos from CASA events, cultural celebrations, and community service activities.",
}

export default function GalleryPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Gallery
            </h1>
            <p className="mt-3 text-primary-foreground/70">
              A look at the moments that make CASA special.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <GalleryClient />
        </div>
      </section>
    </>
  )
}
