import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const cases = [
  {
    title: "Overcoming Anxiety",
    image: "https://images.unsplash.com/photo-1493836512294-502baa1986e2?auto=format&fit=crop&w=1100&q=85"
  },
  {
    title: "Couples Therapy",
    image: "https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1100&q=85"
  }
];

export function CaseStudies() {
  return (
    <section className="relative overflow-hidden bg-brand-cream py-24 md:py-32">
      <Container>
        <FadeUp>
          <SectionLabel>Case Studies</SectionLabel>
          <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">Client Success Stories</h2>
        </FadeUp>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {cases.map((item, index) => (
            <FadeUp key={item.title} delay={index * 0.1}>
              <div className="group relative h-72 overflow-hidden rounded-lg shadow-soft">
                <Image src={item.image} alt={item.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-ink/80 to-transparent p-8">
                  <h3 className="font-serif text-2xl text-white">{item.title}</h3>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
