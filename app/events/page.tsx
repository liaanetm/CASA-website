import type { Metadata } from "next"
import { EventsClient } from "@/components/events/events-client"

export const metadata: Metadata = {
  title: "Events",
  description:
    "Browse upcoming and past CASA events including socials, cultural celebrations, community service, and professional development.",
}

export default function EventsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Events
            </h1>
            <p className="mt-3 text-primary-foreground/70">
              From cultural celebrations to career workshops, there is always
              something happening at CASA.
            </p>
          </div>
        </div>
      </section>

      {/* Events List */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <EventsClient />
        </div>
      </section>

      {/* Calendar Embed Placeholder */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-2xl font-bold text-foreground">
              CASA Calendar
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Stay up to date with all our events by adding our calendar.
            </p>
            <div className="mt-8 flex items-center justify-center rounded-xl border-2 border-dashed border-border bg-card p-12">
              <p className="text-sm text-muted-foreground">
                Google Calendar embed goes here
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
