import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const stats = [
  ["65250+", "Therapy Hours Completed"],
  ["23160+", "Clients Supported"],
  ["150+", "Workshops & Programs"],
  ["20+", "Years of Experience"]
];

export function About() {
  return (
    <section className="bg-[#eaf8fb] py-24 md:py-32">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <FadeUp>
            <div className="relative h-[460px] max-w-lg">
              <div className="absolute left-0 top-0 h-[390px] w-80 overflow-hidden rounded-2xl shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&h=900&q=85"
                  alt="Dr. Madison Clarke"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 h-72 w-64 overflow-hidden rounded-xl border-[10px] border-[#eaf8fb] shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=500&h=700&q=85"
                  alt="Therapy session"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <SectionLabel>About Me</SectionLabel>
            <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">Dr. Madison Clarke</h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed">
              <p>
                Sheba Wells Therapies offers calm, practical support for people
                navigating anxiety, relationship strain, grief, stress, and major
                life transitions.
              </p>
              <p>
                Our approach is warm, confidential, and grounded in evidence-based
                care. You will be met with respect, clarity, and room to move at a
                pace that feels safe.
              </p>
            </div>
            <p className="mt-8 font-serif text-4xl italic text-brand-ink">Sheba</p>
          </FadeUp>
        </div>

        <div className="mt-16 grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(([number, label], index) => (
            <FadeUp key={label} delay={index * 0.06}>
              <p className="font-serif text-4xl text-brand-ink">{number}</p>
              <p className="mt-2 text-sm text-brand-muted">{label}</p>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
