import { HeroSection } from "@/components/home/hero-section"
import { HighlightsSection } from "@/components/home/highlights-section"
import { FeaturedEventSection } from "@/components/home/featured-event-section"
import { WhyJoinSection } from "@/components/home/why-join-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { FAQSection } from "@/components/home/faq-section"
import { NewsletterSection } from "@/components/home/newsletter-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <FeaturedEventSection />
      <WhyJoinSection />
      <TestimonialsSection />
      <FAQSection />
      <NewsletterSection />
    </>
  )
}
