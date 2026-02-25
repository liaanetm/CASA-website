"use client"

import { useState } from "react"
import { Search } from "lucide-react"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { EventCard } from "@/components/event-card"
import { events, type EventCategory } from "@/data/events"
import { cn } from "@/lib/utils"

const categories: { value: EventCategory | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "social", label: "Social" },
  { value: "cultural", label: "Cultural" },
  { value: "service", label: "Service" },
  { value: "professional", label: "Professional" },
]

export function EventsClient() {
  const [category, setCategory] = useState<EventCategory | "all">("all")

  const upcoming = events.filter((e) => !e.isPast)
  const past = events.filter((e) => e.isPast)

  function filterByCategory(list: typeof events) {
    if (category === "all") return list
    return list.filter((e) => e.category === category)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Category filters */}
      <div className="flex flex-wrap items-center gap-2">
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

      {/* Tabs */}
      <Tabs defaultValue="upcoming" className="w-full">
        <TabsList>
          <TabsTrigger value="upcoming">
            Upcoming
            <Badge
              variant="secondary"
              className="ml-1.5 h-5 min-w-5 px-1.5 text-xs"
            >
              {filterByCategory(upcoming).length}
            </Badge>
          </TabsTrigger>
          <TabsTrigger value="past">
            Past
            <Badge
              variant="secondary"
              className="ml-1.5 h-5 min-w-5 px-1.5 text-xs"
            >
              {filterByCategory(past).length}
            </Badge>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="mt-6">
          {filterByCategory(upcoming).length === 0 ? (
            <EmptyState message="No upcoming events match this filter." />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filterByCategory(upcoming).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="mt-6">
          {filterByCategory(past).length === 0 ? (
            <EmptyState message="No past events match this filter." />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filterByCategory(past).map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-xl border-2 border-dashed border-border py-16 text-center">
      <Search className="size-8 text-muted-foreground" />
      <p className="text-sm text-muted-foreground">{message}</p>
    </div>
  )
}
