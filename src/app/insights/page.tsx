import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/motion";
import { CTA } from "@/components/sections/cta";
import { insights, photo, photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Perspectives on engineering, architecture and product from the SÔRS CO team.",
};

export default function InsightsPage() {
  const [featured, ...rest] = insights;
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Thinking worth your time"
        description="Sharp, practical perspectives on the decisions that shape resilient organisations."
        image={photo(photos.officeModern, 1600)}
      />

      <Section>
        {/* Featured */}
        <Reveal>
          <Link
            href={`/insights/${featured.slug}`}
            className="group grid gap-8 overflow-hidden rounded-3xl border border-border bg-surface/50 p-8 transition-all duration-300 hover:border-accent/40 lg:grid-cols-2 lg:p-10"
          >
            <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-surface-2 via-background to-surface bg-grid">
              <span className="font-serif text-6xl font-light text-accent/40">
                {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center gap-4">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-2">
                <span className="text-accent">{featured.category}</span>
                <span className="h-1 w-1 rounded-full bg-muted-2" />
                <span>{featured.date}</span>
                <span className="h-1 w-1 rounded-full bg-muted-2" />
                <span>{featured.readingTime}</span>
              </div>
              <h2 className="font-serif text-3xl leading-tight text-foreground">
                {featured.title}
              </h2>
              <p className="leading-relaxed text-muted">{featured.excerpt}</p>
              <span className="mt-2 inline-flex items-center gap-2 text-sm text-accent">
                Read article
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        </Reveal>

        {/* Grid */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.08}>
              <Link
                href={`/insights/${post.slug}`}
                className="group flex h-full flex-col gap-4 rounded-3xl border border-border bg-surface/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-2">
                  <span className="text-accent">{post.category}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-2" />
                  <span>{post.readingTime}</span>
                </div>
                <h3 className="font-serif text-xl leading-snug text-foreground">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm text-accent">
                  Read more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
