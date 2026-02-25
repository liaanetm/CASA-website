import type { Metadata } from "next"
import { Mail, MapPin, Clock, Instagram, Linkedin } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/section-heading"
import { ContactForm } from "@/components/contact/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with CASA at UCF. Send us a message, find our meeting location, or connect on social media.",
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  )
}

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "casa@ucf.edu",
    href: "mailto:casa@ucf.edu",
  },
  {
    icon: MapPin,
    label: "Meeting Location",
    value: "Student Union Room 218, UCF Main Campus",
    href: null,
  },
  {
    icon: Clock,
    label: "Meeting Time",
    value: "Every other Thursday at 6:30 PM",
    href: null,
  },
]

const socials = [
  {
    icon: Instagram,
    label: "Instagram",
    href: "https://www.instagram.com/casaatucf/",
  },
  {
    icon: TikTokIcon,
    label: "TikTok",
    href: "https://www.tiktok.com/@casaatucf",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/school/university-of-central-florida/",
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-primary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="font-serif text-3xl font-bold text-primary-foreground md:text-4xl">
              Contact Us
            </h1>
            <p className="mt-3 text-primary-foreground/70">
              Have a question or want to get involved? We would love to hear from
              you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form + Info */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div>
              <SectionHeading
                title="Send a Message"
                subtitle="Fill out the form and we will get back to you within 48 hours."
                align="left"
              />
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-8">
              <SectionHeading
                title="Get in Touch"
                subtitle="Other ways to reach us."
                align="left"
              />
              <div className="flex flex-col gap-4">
                {contactInfo.map((info) => (
                  <Card key={info.label} className="border-none bg-secondary shadow-none">
                    <CardContent className="flex items-start gap-4 p-4">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <info.icon className="size-5 text-primary" />
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-xs font-medium text-muted-foreground">
                          {info.label}
                        </span>
                        {info.href ? (
                          <a
                            href={info.href}
                            className="text-sm font-medium text-foreground hover:underline"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <span className="text-sm font-medium text-foreground">
                            {info.value}
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Social Links */}
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                  Follow Us
                </h3>
                <div className="flex items-center gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                      aria-label={social.label}
                    >
                      <social.icon className="size-5" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Meeting Location */}
              <div className="flex flex-col gap-3">
                <h3 className="text-sm font-semibold text-foreground">
                  Where We Meet
                </h3>
                <div className="flex aspect-video items-center justify-center rounded-xl border border-border bg-secondary">
                  <div className="flex max-w-xs flex-col items-center gap-2 px-4 text-center text-muted-foreground">
                    <MapPin className="size-8 text-primary" />
                    <span className="text-sm font-medium text-foreground">
                      UCF Student Union
                    </span>
                    <span className="text-xs">
                      Room 218, 12715 Pegasus Dr, Orlando, FL 32816
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
