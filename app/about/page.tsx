import type { Metadata } from "next"
import {
  Heart,
  Users,
  Target,
  Lightbulb,
  Globe,
  HandshakeIcon,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { BoardCard } from "@/components/board-card"
import { boardMembers } from "@/data/board"

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about CASA at UCF - our mission, values, history, and the board members who lead our community.",
}

const values = [
  {
    icon: Heart,
    title: "Orgullo (Pride)",
    description:
      "We take pride in our Cuban heritage and share it with the UCF community through authentic cultural experiences.",
  },
  {
    icon: Users,
    title: "Familia (Family)",
    description:
      "We are more than an organization - we are a family that supports each other through every step of the college journey.",
  },
  {
    icon: Globe,
    title: "Comunidad (Community)",
    description:
      "We give back to the Orlando community through service and foster an inclusive environment for all students.",
  },
  {
    icon: Lightbulb,
    title: "Crecimiento (Growth)",
    description:
      "We invest in our members' personal and professional development to prepare them for life beyond UCF.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Mission & Vision */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="About CASA"
            subtitle="The Cuban American Student Association at the University of Central Florida."
          />
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
            <Card className="border-none bg-secondary shadow-none">
              <CardContent className="flex flex-col gap-3 p-6">
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                  <Target className="size-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Our Mission
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  To unite Cuban-American students and allies at UCF by
                  celebrating our cultural heritage, providing professional
                  development opportunities, and fostering a welcoming community
                  where everyone belongs.
                </p>
              </CardContent>
            </Card>
            <Card className="border-none bg-secondary shadow-none">
              <CardContent className="flex flex-col gap-3 p-6">
                <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                  <Lightbulb className="size-5 text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  Our Vision
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  To be UCF&apos;s premier cultural organization, empowering
                  students to embrace their identity, develop as leaders, and
                  create meaningful change in their communities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              title="Our Story"
              subtitle="Building community since 2018."
            />
            <div className="mt-10 flex flex-col gap-4 text-muted-foreground">
              <p className="leading-relaxed">
                CASA was founded in 2018 by a group of Cuban-American students
                who saw the need for a space that celebrates Cuban culture on the
                UCF campus. What started as informal get-togethers over Cuban
                coffee quickly grew into one of UCF&apos;s most vibrant student
                organizations.
              </p>
              <p className="leading-relaxed">
                Today, CASA has over 200 active members and hosts more than 15
                events each semester, ranging from cultural celebrations and
                community service projects to professional networking mixers and
                social gatherings.
              </p>
              <p className="leading-relaxed">
                We partner with local businesses, other student organizations,
                and UCF alumni to create experiences that enrich the lives of our
                members and the broader campus community. Whether you are
                Cuban-American or simply curious about the culture, there is a
                place for you at CASA.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Our Values"
            subtitle="The principles that guide our community."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <Card
                key={value.title}
                className="border-none bg-secondary shadow-none transition-shadow hover:shadow-md"
              >
                <CardContent className="flex flex-col items-center gap-3 p-6 text-center">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
                    <value.icon className="size-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Board */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <SectionHeading
            title="Executive Board"
            subtitle="Meet the team leading CASA this year."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {boardMembers.map((member) => (
              <BoardCard key={member.id} member={member} />
            ))}
          </div>

          {/* Cuban stripe accent */}
          <div className="mx-auto mt-12 flex h-1 max-w-xs overflow-hidden rounded-full">
            <div className="flex-1 bg-primary" />
            <div className="flex-1 bg-card" />
            <div className="flex-1 bg-accent" />
            <div className="flex-1 bg-card" />
            <div className="flex-1 bg-primary" />
          </div>
        </div>
      </section>
    </>
  )
}
