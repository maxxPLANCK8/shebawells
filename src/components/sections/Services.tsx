import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const services = [
  {
    title: "Individual Therapy",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&h=500&q=85"
  },
  {
    title: "Couples Counseling",
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&h=500&q=85"
  },
  {
    title: "Family Therapy",
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=500&h=500&q=85"
  },
  {
    title: "Anxiety Management",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=500&h=500&q=85"
  }
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-brand-cream py-24 md:py-32">
      <div className="soft-plant right-16 top-8 hidden h-56 w-48 rotate-12 lg:block">
        <span className="absolute left-20 top-0 h-28 w-10 rounded-full bg-brand-terracotta/35 [transform:rotate(28deg)]" />
        <span className="absolute left-10 top-24 h-20 w-28 rounded-[50%] bg-brand-terracotta/40 [transform:rotate(18deg)]" />
        <span className="absolute right-0 top-28 h-20 w-28 rounded-[50%] bg-brand-terracotta/35 [transform:rotate(-24deg)]" />
      </div>
      <Container>
        <FadeUp>
          <SectionLabel>Our Services</SectionLabel>
          <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">How We Can Help You</h2>
        </FadeUp>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <FadeUp key={service.title} delay={index * 0.08} className="text-center">
              <div className="relative mx-auto mb-6 h-44 w-44 overflow-hidden rounded-full transition duration-500 hover:-translate-y-1 hover:shadow-soft md:h-52 md:w-52">
                <Image src={service.image} alt={service.title} fill className="object-cover" />
              </div>
              <h3 className="font-serif text-xl text-brand-ink">{service.title}</h3>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
