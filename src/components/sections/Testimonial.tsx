import Image from "next/image";
import { Quote } from "lucide-react";

export function Testimonial() {
  return (
    <section className="grid bg-brand-ink text-white lg:grid-cols-2">
      <div className="flex min-h-[420px] items-center px-6 py-20 lg:justify-end lg:px-16">
        <div className="max-w-xl">
          <Quote className="mb-6 h-16 w-16 text-brand-terracotta/25" fill="currentColor" />
          <blockquote className="font-serif text-3xl leading-tight md:text-4xl">
            The compassionate approach made me feel truly heard without judgment.
            Counseling has completely changed how I deal with stress and relationships.
          </blockquote>
          <p className="mt-8 text-sm text-white/60">- Michael R., Chicago</p>
          <div className="mt-8 flex gap-2">
            <span className="h-2 w-2 rounded-full bg-white" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/30" />
          </div>
        </div>
      </div>
      <div className="relative min-h-[420px]">
        <Image
          src="https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1200&q=85"
          alt="Smiling client in conversation"
          fill
          className="object-cover"
        />
      </div>
    </section>
  );
}
