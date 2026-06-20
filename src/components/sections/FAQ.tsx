"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const questions = [
  "What is counseling and how can it help me?",
  "How long does it take to see results from therapy?",
  "What types of therapy do you offer?",
  "Is counseling confidential?",
  "How do I know if counseling is right for me?",
  "How do I get started with therapy?"
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeUp>
            <SectionLabel>Do You Have</SectionLabel>
            <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">Any Questions?</h2>
          </FadeUp>
          <a href="#contact" className="text-sm font-semibold text-brand-terracotta">
            More questions &rarr;
          </a>
        </div>

        <div className="grid gap-x-12 lg:grid-cols-2">
          {questions.map((question, index) => (
            <FadeUp key={question} delay={(index % 3) * 0.05}>
              <button
                className="flex w-full items-center justify-between border-b border-brand-sand py-5 text-left text-base font-semibold text-brand-ink"
                onClick={() => setOpen(open === index ? -1 : index)}
              >
                <span>{question}</span>
                {open === index ? <Minus size={15} /> : <Plus size={15} />}
              </button>
              {open === index ? (
                <p className="border-b border-brand-sand pb-5 text-base leading-relaxed">
                  Therapy gives you a private space to understand patterns, build
                  tools, and make steady changes with professional support.
                </p>
              ) : null}
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
