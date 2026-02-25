import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AnnouncementBanner } from "@/components/announcement-banner"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "CASA at UCF | Cuban American Student Association",
    template: "%s | CASA at UCF",
  },
  icons: {
    icon: [
      { url: "/casa-icon-16.png?v=4", type: "image/png", sizes: "16x16" },
      { url: "/casa-icon-32.png?v=4", type: "image/png", sizes: "32x32" },
      { url: "/casa-icon-48.png?v=4", type: "image/png", sizes: "48x48" },
    ],
    shortcut: [{ url: "/casa-icon-32.png?v=4", type: "image/png" }],
    apple: [{ url: "/casa-apple-icon.png?v=4", sizes: "180x180" }],
  },
  description:
    "The Cuban American Student Association at the University of Central Florida. Celebrating culture, building community, and fostering professional growth.",
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1B2A4A" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <div className="flex min-h-svh flex-col">
            <AnnouncementBanner />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
