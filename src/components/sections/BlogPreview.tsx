import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FadeUp } from "@/components/ui/FadeUp";
import { SectionLabel } from "@/components/ui/SectionLabel";

const posts = [
  {
    date: "28 Jan",
    title: "Understanding the Basics of Therapy",
    image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?auto=format&fit=crop&w=900&q=85"
  },
  {
    date: "26 Jan",
    title: "Key Benefits of Professional Counseling in 2026",
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=85"
  },
  {
    date: "20 Jan",
    title: "Debunking Common Therapy Myths",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85"
  }
];

export function BlogPreview() {
  return (
    <section className="bg-white py-24 md:py-32">
      <Container>
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <FadeUp>
            <SectionLabel>From The Blog</SectionLabel>
            <h2 className="font-serif text-4xl text-brand-ink md:text-5xl">Latest Insights & Articles</h2>
          </FadeUp>
          <a href="#" className="text-sm font-semibold text-brand-terracotta">
            More articles &rarr;
          </a>
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {posts.map((post, index) => (
            <FadeUp key={post.title} delay={index * 0.08}>
              <article>
                <div className="relative mb-5 h-56 overflow-hidden rounded-lg shadow-sm transition duration-500 hover:-translate-y-1 hover:shadow-soft">
                  <Image src={post.image} alt={post.title} fill className="object-cover" />
                  <span className="absolute left-4 top-4 rounded bg-brand-terracotta px-3 py-1.5 text-center text-sm font-semibold uppercase leading-none text-white">
                    {post.date}
                  </span>
                </div>
                <h3 className="font-serif text-xl leading-snug text-brand-ink">{post.title}</h3>
              </article>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
