import { Calendar, Clock, MapPin } from "lucide-react"
import { format, parseISO } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import type { CASAEvent } from "@/data/events"

const categoryColors: Record<string, string> = {
  social: "bg-primary text-primary-foreground",
  cultural: "bg-accent text-accent-foreground",
  service: "bg-chart-3 text-primary-foreground",
  professional: "bg-chart-4 text-foreground",
}

export function EventCard({ event }: { event: CASAEvent }) {
  const date = parseISO(event.date)

  return (
    <Card className="flex flex-col transition-shadow hover:shadow-md">
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge
            className={categoryColors[event.category] ?? ""}
            variant="default"
          >
            {event.category}
          </Badge>
          {event.isPast && (
            <Badge variant="outline" className="text-muted-foreground">
              Past
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg">{event.title}</CardTitle>
        <CardDescription>{event.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 text-sm text-muted-foreground">
        <span className="flex items-center gap-2">
          <Calendar className="size-4 shrink-0" />
          {format(date, "EEEE, MMMM d, yyyy")}
        </span>
        <span className="flex items-center gap-2">
          <Clock className="size-4 shrink-0" />
          {event.time}
        </span>
        <span className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0" />
          {event.location}
        </span>
      </CardContent>
      <CardFooter className="mt-auto flex flex-wrap items-center gap-2">
        {!event.isPast && <Button size="sm">RSVP</Button>}
        <div className="flex flex-wrap gap-1">
          {event.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardFooter>
    </Card>
  )
}
