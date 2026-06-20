import { ArrowRight, CalendarCheck, ClipboardList, MessageCircle, Search } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const steps = [
  {
    icon: Search,
    title: "Choose a Therapist",
    text: "Browse our licensed psychologists and select the therapist who fits your needs."
  },
  {
    icon: ClipboardList,
    title: "Complete Your Details",
    text: "Fill out a short form so we can understand your concerns and preferences."
  },
  {
    icon: CalendarCheck,
    title: "Schedule Your Session",
    text: "Select the most convenient date and time for your appointment."
  },
  {
    icon: MessageCircle,
    title: "Start Your Session",
    text: "Meet your therapist online or in person and begin your healing journey."
  }
];

export function ProcessSteps() {
  return (
    <section className="bg-brand-cream py-24 md:py-32">
      <Container>
        <FadeUp className="text-center">
          <SectionLabel>How To Start Your Counseling Journey</SectionLabel>
          <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">Follow These Simple Steps</h2>
        </FadeUp>
        <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <FadeUp key={step.title} delay={index * 0.08} className="relative text-center">
              {index < steps.length - 1 ? (
                <div className="absolute left-[calc(50%+52px)] top-5 hidden h-16 w-28 items-center justify-center lg:flex">
                  <ArrowRight className="h-6 w-6 text-brand-terracotta/45" />
                </div>
              ) : null}
              <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-full bg-brand-terracotta/10 text-brand-terracotta">
                <step.icon size={26} />
              </div>
              <h3 className="mb-3 font-serif text-xl text-brand-ink">{step.title}</h3>
              <p className="mx-auto max-w-xs text-base leading-relaxed">{step.text}</p>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
