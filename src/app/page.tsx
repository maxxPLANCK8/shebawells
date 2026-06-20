import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { BlogPreview } from "@/components/sections/BlogPreview";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { CTABanner } from "@/components/sections/CTABanner";
import { FAQ } from "@/components/sections/FAQ";
import { Hero } from "@/components/sections/Hero";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { Services } from "@/components/sections/Services";
import { Testimonial } from "@/components/sections/Testimonial";
import { Footer } from "@/components/ui/Footer";
import { Navbar } from "@/components/ui/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-cream text-brand-body">
      <Navbar />
      <Hero />
      <Services />
      <Approach />
      <About />
      <CaseStudies />
      <FAQ />
      <Testimonial />
      <ProcessSteps />
      <BlogPreview />
      <CTABanner />
      <Footer />
    </main>
  );
}
