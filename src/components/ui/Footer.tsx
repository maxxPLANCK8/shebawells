import { Facebook, HeartPulse, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import Link from "next/link";
import { Container } from "./Container";

const company = ["Home", "Our Services", "Case Studies", "About Us", "Blog", "Contact"];
const services = [
  "Individual Therapy",
  "Couples Counseling",
  "Family Therapy",
  "Anxiety Management",
  "Stress Management",
  "Trauma Recovery"
];

export function Footer() {
  return (
    <footer className="bg-[#1f1f1d] py-16 text-white/70">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.7fr_1fr_1fr_1.3fr]">
          <div className="space-y-6">
            <div className="mb-5 flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-terracotta text-white">
                <HeartPulse size={18} />
              </span>
              <span className="font-serif text-2xl text-white">Sheba Wells</span>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/60">
              Holistic, confidential counseling designed to help you feel heard,
              supported, and ready for meaningful change.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
                <span key={index} className="text-white/40 transition hover:text-white">
                  <Icon size={20} />
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-white">Company</h3>
            <ul className="space-y-3 text-sm">
              {company.map((item) => (
                <li key={item}>
                  <Link href="#" className="transition hover:text-white">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-semibold text-white">Our Services</h3>
            <ul className="space-y-3 text-sm">
              {services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-5 text-sm">
            <div className="flex gap-3">
              <MapPin size={17} className="mt-1 text-brand-terracotta" />
              <div>
                <h3 className="font-semibold text-white">Workshop</h3>
                <p>100 S Main St, Los Angeles, CA</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail size={17} className="mt-1 text-brand-terracotta" />
              <div>
                <h3 className="font-semibold text-white">Send a Message</h3>
                <p>contact@shebawells.com</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Phone size={17} className="mt-1 text-brand-terracotta" />
              <div>
                <h3 className="font-semibold text-white">Make a Phone Call</h3>
                <p>+1300 500 7000</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs md:flex-row">
          <p>Copyright 2026 - Sheba Wells 2.0</p>
          <div className="flex gap-5">
            <Link href="#">Terms & Conditions</Link>
            <Link href="#">Privacy Policy</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
