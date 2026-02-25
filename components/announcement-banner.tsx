"use client"

import { useState } from "react"
import { X, Megaphone } from "lucide-react"
import Link from "next/link"

export function AnnouncementBanner() {
  const [visible, setVisible] = useState(true)

  if (!visible) return null

  return (
    <div className="relative bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-4 py-2.5 text-sm">
        <Megaphone className="size-4 shrink-0" />
        <p className="text-center">
          <span className="font-medium">Spring GBM this Thursday!</span>{" "}
          <Link href="/events" className="underline underline-offset-2 hover:opacity-80">
            View details
          </Link>
        </p>
      </div>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 transition-opacity hover:opacity-80"
        aria-label="Dismiss announcement"
      >
        <X className="size-4" />
      </button>
    </div>
  )
}
