import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";

export function Hero() {
  return (
    <section className="relative h-screen min-h-[620px] overflow-hidden bg-brand-ink">
      <Image
        src="https://images.unsplash.com/photo-1573497491208-6b1acb260507?auto=format&fit=crop&w=2200&q=85"
        alt="Therapist supporting a client in session"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-ink/80 via-brand-ink/45 to-transparent" />
      <button className="absolute left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 text-white/80 md:grid">
        <ArrowLeft size={17} />
      </button>
      <button className="absolute right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 text-white/80 md:grid">
        <ArrowRight size={17} />
      </button>

      <Container className="relative z-10 flex h-full items-center pt-20">
        <FadeUp className="max-w-2xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.32em] text-brand-terracotta">
            Welcome to Sheba Wells
          </p>
          <h1 className="max-w-2xl font-serif text-5xl leading-[1.1] text-white md:text-6xl lg:text-7xl">
            Confidential Support, Guided
            <br />
            Healing You Can
            <br />
            Trust
          </h1>
          <p className="mt-6 max-w-lg text-base leading-8 text-white/78 md:text-lg">
            Compassionate counseling for individuals, couples, and families
            ready to reconnect with clarity, courage, and care.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-white/70 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-brand-ink"
            >
              Our Services
            </Link>
            <Link
              href="#book"
              className="inline-flex items-center justify-center rounded-full bg-brand-terracotta px-7 py-3 text-sm font-semibold text-white transition hover:bg-brand-terracottaDark"
            >
              Book a Session
            </Link>
          </div>
        </FadeUp>
      </Container>

      <div className="absolute bottom-8 right-8 flex items-center gap-2 text-xs text-white/70">
        <span>2</span>
        <span className="h-px w-8 bg-white/40" />
        <span>2</span>
      </div>
    </section>
  );
}
