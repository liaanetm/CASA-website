import { Check, Star } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"

const reasons = [
  "Connect with 200+ Cuban-American students and allies",
  "Attend 15+ events every semester",
  "Access professional development and mentorship programs",
  "Participate in community service projects",
  "Celebrate Cuban heritage and culture on campus",
  "Build leadership skills through committee involvement",
]

const stats = [
  { value: "200+", label: "Active Members" },
  { value: "15+", label: "Events / Semester" },
  { value: "500+", label: "Volunteer Hours" },
  { value: "8", label: "Years at UCF" },
]

export function WhyJoinSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Why Join CASA?"
          subtitle="Here is what you get when you become part of our community."
        />
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {/* Reasons List */}
          <div className="flex flex-col gap-4">
            {reasons.map((reason) => (
              <div key={reason} className="flex items-start gap-3">
                <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/10">
                  <Check className="size-3.5 text-accent" />
                </div>
                <p className="text-sm leading-relaxed text-foreground">
                  {reason}
                </p>
              </div>
            ))}
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center gap-1 rounded-xl bg-secondary p-6 text-center"
              >
                <Star className="mb-1 size-5 text-accent" />
                <span className="font-serif text-3xl font-bold text-primary">
                  {stat.value}
                </span>
                <span className="text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
