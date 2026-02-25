import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { SectionHeading } from "@/components/section-heading"

const faqs = [
  {
    question: "Who can join CASA?",
    answer:
      "CASA is open to all UCF students, regardless of background or ethnicity. We welcome anyone interested in Cuban culture, Latin American heritage, or community involvement.",
  },
  {
    question: "Are there membership dues?",
    answer:
      "Yes, membership dues are $20 per semester. Dues help fund events, supplies, and community service projects. Payment details are shared at our first general body meeting.",
  },
  {
    question: "When and where do you meet?",
    answer:
      "We hold General Body Meetings (GBMs) every other Thursday at 6:30 PM in the Student Union, Room 218. Check our events page for exact dates each semester.",
  },
  {
    question: "How do I become an active member?",
    answer:
      "Active membership requires attending at least 5 events per semester, including 1 community service event and 1 GBM. Active members receive priority for leadership positions and special events.",
  },
  {
    question: "Can I join mid-semester?",
    answer:
      "Absolutely! We accept new members throughout the semester. Just attend a meeting, introduce yourself, and we will get you started with everything you need.",
  },
]

export function FAQSection() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Got questions? We have answers."
        />
        <div className="mx-auto mt-12 max-w-2xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
