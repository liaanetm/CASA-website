import type { Metadata } from "next"
import {
  Star,
  Award,
  Crown,
  Building2,
  Mail,
  ArrowRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "Sponsors",
  description:
    "Partner with CASA at UCF. Explore sponsorship tiers and connect with 200+ Cuban-American students.",
}

const tiers = [
  {
    icon: Star,
    name: "Bronze",
    price: "$250",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
    benefits: [
      "Logo on CASA website",
      "Social media shoutout (1 post)",
      "Name mentioned at 1 event",
    ],
  },
  {
    icon: Award,
    name: "Silver",
    price: "$500",
    color: "text-muted-foreground",
    bgColor: "bg-muted",
    benefits: [
      "Everything in Bronze",
      "Logo on event flyers and banners",
      "Social media feature (3 posts)",
      "Table at 1 CASA event",
      "Newsletter mention",
    ],
    featured: true,
  },
  {
    icon: Crown,
    name: "Gold",
    price: "$1,000+",
    color: "text-accent",
    bgColor: "bg-accent/10",
    benefits: [
      "Everything in Silver",
      "Premier logo placement at all events",
      "Dedicated social media campaign",
      "Speaking opportunity at a GBM",
      "Direct access to member talent pool",
      "Custom partnership opportunities",
    ],
  },
]

const logos = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  name: `Sponsor ${i + 1}`,
}))

export default function SponsorsPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Sponsors & Partners
            </h1>
            <p className="mt-3 text-primary-foreground/70">
              Support CASA and connect your brand with UCF&apos;s vibrant
              Cuban-American community.
            </p>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Sponsorship Tiers"
            subtitle="Choose a partnership level that aligns with your goals."
          />
          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {tiers.map((tier) => (
              <Card
                key={tier.name}
                className={
                  tier.featured
                    ? "relative border-2 border-accent shadow-md"
                    : "relative"
                }
              >
                {tier.featured && (
                  <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-accent text-accent-foreground">
                    Most Popular
                  </Badge>
                )}
                <CardHeader className="items-center text-center">
                  <div
                    className={`flex size-12 items-center justify-center rounded-xl ${tier.bgColor}`}
                  >
                    <tier.icon className={`size-6 ${tier.color}`} />
                  </div>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <CardDescription className="text-lg font-bold text-foreground">
                    {tier.price}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2">
                    {tier.benefits.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Star className="mt-0.5 size-3.5 shrink-0 text-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-accent py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
            <h2 className="font-serif text-2xl font-bold text-accent-foreground md:text-3xl">
              Become a Sponsor
            </h2>
            <p className="text-accent-foreground/80">
              Interested in partnering with CASA? Reach out to our sponsorship
              team and let&apos;s create something great together.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <a href="mailto:casa.sponsors@ucf.edu">
                <Mail className="mr-2 size-4" />
                Contact Sponsorship Team
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Logo Wall */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Our Partners"
            subtitle="Thank you to the organizations that support CASA."
          />
          <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {logos.map((logo) => (
              <div
                key={logo.id}
                className="flex aspect-[3/2] items-center justify-center rounded-xl border border-border bg-card transition-shadow hover:shadow-sm"
              >
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <Building2 className="size-8" />
                  <span className="text-xs font-medium">{logo.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
