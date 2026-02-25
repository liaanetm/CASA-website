import { Calendar, Clock, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import { format, parseISO } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { events } from "@/data/events"

export function FeaturedEventSection() {
  const featured = events.find((e) => !e.isPast)
  if (!featured) return null

  const date = parseISO(featured.date)

  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Featured Event"
          subtitle="Don't miss our next big gathering."
        />
        <Card className="mx-auto mt-12 max-w-2xl overflow-hidden">
          <div className="flex h-3">
            <div className="flex-1 bg-primary" />
            <div className="flex-1 bg-card" />
            <div className="flex-1 bg-accent" />
            <div className="flex-1 bg-card" />
            <div className="flex-1 bg-primary" />
          </div>
          <CardContent className="flex flex-col gap-4 p-6 md:p-8">
            <Badge className="w-fit bg-accent text-accent-foreground">
              {featured.category}
            </Badge>
            <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
              {featured.title}
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              {featured.description}
            </p>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Calendar className="size-4 shrink-0 text-primary" />
                {format(date, "EEEE, MMMM d, yyyy")}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-primary" />
                {featured.time}
              </span>
              <span className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0 text-primary" />
                {featured.location}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                RSVP Now
              </Button>
              <Button variant="outline" asChild>
                <Link href="/events">
                  All Events
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
