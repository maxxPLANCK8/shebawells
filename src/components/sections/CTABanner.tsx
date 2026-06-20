import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";

export function CTABanner() {
  return (
    <section id="book" className="relative overflow-hidden bg-brand-sage py-16 text-white">
      <Image
        src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=85"
        alt="Therapist ready to help"
        width={430}
        height={430}
        className="absolute bottom-0 right-10 z-10 hidden max-h-[320px] w-auto object-contain lg:block"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#6f4530] via-[#9b6b4e] to-brand-terracotta" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,235,212,0.25)_0,transparent_30%),radial-gradient(circle_at_78%_10%,rgba(44,36,32,0.18)_0,transparent_26%)]" />
      <Container className="relative z-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Take the First Step Toward Better Mental Health
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-white/82">
            Our counseling services create space to talk openly, gain clarity,
            and develop healthier ways to handle stress, relationships, and life changes.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#"
              className="inline-flex justify-center rounded-full bg-brand-terracotta px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-terracottaDark"
            >
              Book a Session
            </Link>
            <a href="tel:+13005007000" className="inline-flex items-center gap-2 text-sm font-semibold">
              <Phone size={17} /> +1300 500 7000
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
