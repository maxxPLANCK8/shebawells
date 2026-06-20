import { ArrowRight, HeartHandshake, ShieldCheck, UsersRound } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const items = [
  {
    icon: UsersRound,
    title: "Personalized Counseling",
    text: "Each client receives a personalized plan built around their story, goals, and pace."
  },
  {
    icon: HeartHandshake,
    title: "Evidence-Based Methods",
    text: "Our therapists use proven methods including CBT and mindfulness to support measurable progress."
  }
];

export function Approach() {
  return (
    <section className="bg-[#f8efea] py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionLabel>How We Support</SectionLabel>
          <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">Our Approach to Counseling</h2>
        </FadeUp>
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {items.map((item, index) => (
            <FadeUp key={item.title} delay={index * 0.1} className="py-4">
              <item.icon className="mb-8 text-brand-terracotta" size={38} strokeWidth={1.5} />
              <h3 className="mb-4 font-serif text-2xl text-brand-ink">{item.title}</h3>
              <p className="max-w-sm text-base leading-relaxed">{item.text}</p>
            </FadeUp>
          ))}
          <FadeUp delay={0.2}>
            <div className="h-full rounded-lg bg-brand-ink p-8 text-white shadow-soft">
              <ShieldCheck className="mb-8 text-brand-terracotta" size={38} strokeWidth={1.5} />
              <h3 className="mb-4 font-serif text-2xl">Get Free Consultation</h3>
              <p className="mb-8 text-base leading-relaxed text-white/70">
                Start with a calm, confidential conversation about what you need and how we can help.
              </p>
              <a href="#book" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-terracotta">
                Start today <ArrowRight size={16} />
              </a>
            </div>
          </FadeUp>
        </div>
      </Container>
    </section>
  );
}
