import type { Metadata } from "next"
import Link from "next/link"
import {
  ClipboardList,
  Users,
  CalendarCheck,
  Star,
  Award,
  Crown,
  MessageCircle,
  Coffee,
  Music,
  Heart,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SectionHeading } from "@/components/section-heading"

export const metadata: Metadata = {
  title: "Join",
  description:
    "Join CASA at UCF. Learn about membership tiers, what to expect, and how to get involved.",
}

const steps = [
  {
    step: 1,
    icon: ClipboardList,
    title: "Fill Out the Interest Form",
    description:
      "Complete our quick online form so we can learn about you and keep you updated on CASA news.",
  },
  {
    step: 2,
    icon: Users,
    title: "Follow Us on Socials",
    description:
      "Stay connected by following us on Instagram, TikTok, and joining our GroupMe for real-time updates.",
  },
  {
    step: 3,
    icon: CalendarCheck,
    title: "Attend a Meeting",
    description:
      "Come to our next General Body Meeting to meet the board, connect with members, and get started.",
  },
]

const tiers = [
  {
    icon: Star,
    name: "Member",
    price: "$20/semester",
    benefits: [
      "Access to all general events",
      "CASA merch at member prices",
      "GroupMe community access",
      "Semester newsletter",
    ],
    featured: false,
  },
  {
    icon: Award,
    name: "Active Member",
    price: "$20/semester + attendance",
    benefits: [
      "Everything in Member tier",
      "Priority event registration",
      "Leadership position eligibility",
      "Exclusive active member events",
      "Letter of recommendation eligibility",
    ],
    featured: true,
  },
  {
    icon: Crown,
    name: "Leadership",
    price: "Application required",
    benefits: [
      "Everything in Active tier",
      "Executive board participation",
      "Professional development training",
      "Conference travel opportunities",
      "Direct mentorship from alumni",
    ],
    featured: false,
  },
]

const expectations = [
  {
    icon: Coffee,
    title: "Cuban Coffee & Snacks",
    description: "We always have cafecito and pastelitos to make you feel at home.",
  },
  {
    icon: Users,
    title: "Icebreakers & Introductions",
    description: "Fun activities to help you meet other members right away.",
  },
  {
    icon: Music,
    title: "Cultural Vibes",
    description: "Good music and a warm atmosphere that reflects our Cuban roots.",
  },
  {
    icon: Heart,
    title: "No Pressure, All Welcome",
    description: "Just come as you are. Everyone is welcome regardless of background.",
  },
]

export default function JoinPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Join CASA
            </h1>
            <p className="mt-3 text-primary-foreground/70">
              Become part of UCF&apos;s vibrant Cuban-American community in just
              three easy steps.
            </p>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="How to Join"
            subtitle="Getting started is easy."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <Card
                key={step.step}
                className="relative border-none bg-secondary shadow-none"
              >
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center">
                  <div className="flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <span className="text-lg font-bold">{step.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                Interest Form
              </a>
            </Button>
            <Button variant="outline" asChild>
              <a href="#" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-1 size-4" />
                Join GroupMe
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section className="bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Membership Tiers"
            subtitle="Choose the level of involvement that fits you best."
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
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                    <tier.icon className="size-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{tier.name}</CardTitle>
                  <p className="text-sm font-medium text-accent">
                    {tier.price}
                  </p>
                </CardHeader>
                <CardContent>
                  <ul className="flex flex-col gap-2">
                    {tier.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Star className="mt-0.5 size-3.5 shrink-0 text-accent" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What to Expect */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Your First Meeting"
            subtitle="Here is what to expect when you walk through the door."
          />
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 sm:grid-cols-2">
            {expectations.map((item) => (
              <div key={item.title} className="flex gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
                  <item.icon className="size-5 text-primary" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
