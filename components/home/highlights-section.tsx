import { Heart, Users, Briefcase } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"

const highlights = [
  {
    icon: Heart,
    title: "Culture",
    description:
      "Celebrate Cuban heritage through food, music, dance, and traditions that connect us to our roots.",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Build lifelong friendships with fellow Cuban-American students and allies across campus.",
  },
  {
    icon: Briefcase,
    title: "Professional Growth",
    description:
      "Access mentorship, networking events, and career workshops led by successful alumni.",
  },
]

export function HighlightsSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="What We Stand For"
          subtitle="Three pillars that guide everything we do at CASA."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card
              key={item.title}
              className="group border-none bg-secondary shadow-none transition-shadow hover:shadow-md"
            >
              <CardContent className="flex flex-col items-center gap-4 pt-8 text-center">
                <div className="flex size-14 items-center justify-center rounded-xl bg-primary/10 transition-colors group-hover:bg-primary/20">
                  <item.icon className="size-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
