import Link from "next/link"
import { Star, Instagram, Linkedin, Mail, MapPin } from "lucide-react"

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

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/events", label: "Events" },
  { href: "/join", label: "Join" },
  { href: "/gallery", label: "Gallery" },
  { href: "/sponsors", label: "Sponsors" },
  { href: "/contact", label: "Contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary">
                <Star className="size-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold tracking-tight text-foreground">
                CASA at UCF
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Cuban American Student Association at the University of Central
              Florida. Celebrating culture, building community, fostering growth.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Connect</h3>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <a
                href="mailto:casa@ucf.edu"
                className="flex items-center gap-2 transition-colors hover:text-foreground"
              >
                <Mail className="size-4" />
                casa@ucf.edu
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                Student Union, UCF Main Campus
              </span>
            </div>
            <div className="mt-2 flex items-center gap-3">
              <a
                href="https://www.instagram.com/casaatucf/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Instagram"
              >
                <Instagram className="size-5" />
              </a>
              <a
                href="https://www.tiktok.com/@casaatucf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="TikTok"
              >
                <TikTokIcon className="size-5" />
              </a>
              <a
                href="https://www.linkedin.com/school/university-of-central-florida/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar with Cuban-inspired stripe */}
        <div className="mt-10 border-t border-border pt-6">
          <div className="mb-4 flex h-1 overflow-hidden rounded-full">
            <div className="flex-1 bg-primary" />
            <div className="flex-1 bg-card" />
            <div className="flex-1 bg-accent" />
            <div className="flex-1 bg-card" />
            <div className="flex-1 bg-primary" />
          </div>
          <p className="text-center text-xs text-muted-foreground">
            {new Date().getFullYear()} Cuban American Student Association at UCF.
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
