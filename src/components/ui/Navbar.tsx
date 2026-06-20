"use client";

import { Calendar, Clock, HeartPulse, Instagram, Mail, MapPin, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "./Container";

const navItems = ["Home", "About", "Services", "Case Studies", "Blog", "Contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-brand-ink text-white/80">
        <Container className="flex h-8 items-center justify-between text-[11px]">
          <div className="hidden items-center gap-2 sm:flex">
            <MapPin size={13} className="text-brand-terracotta" />
            <span>Our Workshop: 100 S Main St, New York, NY</span>
          </div>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-end">
            <span className="flex items-center gap-2">
              <Clock size={13} className="text-brand-terracotta" />
              Monday - Saturday 08:00 - 18:00
            </span>
            <span className="hidden items-center gap-3 md:flex">
              <Instagram size={13} />
              <Mail size={13} />
            </span>
          </div>
        </Container>
      </div>

      <nav className="border-b border-white/20 bg-brand-ink/35 text-white backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between">
          <Link href="#" className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-terracotta text-white">
              <HeartPulse size={17} />
            </span>
            <span className="font-serif text-2xl text-white">Sheba Wells</span>
          </Link>

          <div className="hidden items-center gap-7 text-sm font-medium lg:flex">
            {navItems.map((item) => (
              <Link key={item} href="#" className="text-white/85 transition hover:text-white">
                {item}
              </Link>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="#book"
              className="rounded-full bg-brand-terracotta px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-terracottaDark"
            >
              Book a Session
            </Link>
          </div>

          <button
            aria-label="Toggle menu"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/20 lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </Container>

        {open ? (
          <div className="border-t border-white/10 bg-brand-ink/95 px-6 py-5 lg:hidden">
            <div className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link key={item} href="#" className="text-white/85" onClick={() => setOpen(false)}>
                  {item}
                </Link>
              ))}
              <Link
                href="#book"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-terracotta px-5 py-3 text-sm font-semibold text-white"
              >
                <Calendar size={16} />
                Book a Session
              </Link>
            </div>
          </div>
        ) : null}
      </nav>
    </header>
  );
}
