import Link from "next/link"
import { Star, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24 md:py-32 lg:py-40">
      {/* Decorative star pattern */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-10">
        <Star className="absolute -top-6 left-[10%] size-48 text-primary-foreground" />
        <Star className="absolute bottom-0 right-[5%] size-32 text-primary-foreground" />
        <Star className="absolute top-1/2 left-[60%] size-24 text-primary-foreground" />
      </div>

      {/* Cuban-inspired stripes */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex h-2">
        <div className="flex-1 bg-primary-foreground/20" />
        <div className="flex-1 bg-accent" />
        <div className="flex-1 bg-primary-foreground/20" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2 rounded-full border border-primary-foreground/20 bg-primary-foreground/10 px-4 py-1.5 text-sm text-primary-foreground">
            <Star className="size-4" />
            <span>UCF&apos;s Cuban American Community</span>
          </div>

          <h1 className="text-balance font-serif text-4xl font-bold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
            CASA at UCF
          </h1>

          <p className="max-w-xl text-pretty text-lg leading-relaxed text-primary-foreground/80 md:text-xl">
            Celebrating Cuban heritage, building lasting community, and
            empowering the next generation of leaders at the University of
            Central Florida.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <Link href="/join">
                Join CASA
                <ArrowRight className="ml-1 size-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link href="/events">See Events</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
