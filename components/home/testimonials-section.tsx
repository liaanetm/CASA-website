"use client"

import { Quote } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel"
import { SectionHeading } from "@/components/section-heading"

const testimonials = [
  {
    quote:
      "CASA gave me a second family at UCF. I walked into my first meeting as a nervous freshman and left with friends I will have for life.",
    name: "Ana Diaz",
    detail: "Class of 2025",
  },
  {
    quote:
      "The professional workshops and alumni networking events helped me land my dream internship. CASA truly invests in its members' futures.",
    name: "Marco Herrera",
    detail: "Finance Major",
  },
  {
    quote:
      "Being part of CASA helped me stay connected to my Cuban roots while embracing the diversity at UCF. The cultural events are unforgettable.",
    name: "Lucia Vega",
    detail: "Class of 2024",
  },
  {
    quote:
      "From volunteering to salsa nights, every CASA event is a chance to grow, learn, and celebrate together. I could not imagine college without it.",
    name: "David Ramos",
    detail: "Engineering Major",
  },
  {
    quote:
      "CASA's leadership opportunities helped me develop skills I never knew I had. This organization shaped my entire college experience.",
    name: "Camila Torres",
    detail: "Class of 2026",
  },
]

export function TestimonialsSection() {
  return (
    <section className="bg-secondary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="What Members Say"
          subtitle="Hear from the students who make CASA special."
        />
        <div className="mx-auto mt-12 max-w-4xl">
          <Carousel opts={{ loop: true }} className="w-full">
            <CarouselContent>
              {testimonials.map((t) => (
                <CarouselItem
                  key={t.name}
                  className="md:basis-1/2 lg:basis-1/2"
                >
                  <Card className="h-full border-none shadow-none bg-card">
                    <CardContent className="flex flex-col gap-4 p-6">
                      <Quote className="size-8 text-accent/40" />
                      <p className="text-sm leading-relaxed text-foreground italic">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                      <div className="mt-auto">
                        <p className="text-sm font-semibold text-foreground">
                          {t.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {t.detail}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 md:-left-12" />
            <CarouselNext className="-right-4 md:-right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
