"use client"

import { useState } from "react"
import { Mail, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SectionHeading } from "@/components/section-heading"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError("")

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.")
      return
    }

    setSubmitted(true)
    setEmail("")
  }

  return (
    <section className="bg-primary py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
          <SectionHeading
            title="Stay in the Loop"
            subtitle="Get the latest CASA news, events, and updates delivered straight to your inbox."
            className="[&_h2]:text-primary-foreground [&_p]:text-primary-foreground/70 [&_.h-px]:bg-primary-foreground/30"
          />

          {submitted ? (
            <div className="flex items-center gap-2 rounded-lg bg-primary-foreground/10 px-4 py-3 text-sm text-primary-foreground">
              <CheckCircle className="size-5 shrink-0" />
              <span>Thanks for subscribing! Check your inbox soon.</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-4 flex w-full max-w-md flex-col gap-3 sm:flex-row"
              noValidate
            >
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="you@knights.ucf.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-primary-foreground pl-10 text-foreground"
                  aria-label="Email address"
                />
              </div>
              <Button
                type="submit"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Subscribe
              </Button>
            </form>
          )}
          {error && (
            <p className="text-sm text-accent" role="alert">
              {error}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
