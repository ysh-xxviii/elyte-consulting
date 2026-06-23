import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/motion";
import { CTA } from "@/components/sections/cta";
import { caseStudies, photo, photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Real products, measurable outcomes. See how SÔRS CO has helped teams design, build and ship software.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Case Studies"
        title="Work we’re proud to put our name on"
        description="We measure ourselves by outcomes. Here’s a selection of engagements and the results they delivered."
        image={photo(photos.analyticsDashboard, 1600)}
      />

      <Section>
        <div className="grid gap-6 lg:grid-cols-2">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link
                href={`/case-studies/${c.slug}`}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
              >
                <div
                  className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
                  style={{ background: c.accent }}
                />
                <div className="relative flex flex-col gap-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-2">
                      <span>{c.category}</span>
                      <span className="h-1 w-1 rounded-full bg-muted-2" />
                      <span>{c.year}</span>
                    </div>
                    <ArrowUpRight className="h-5 w-5 text-muted-2 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <p className="font-serif text-lg text-accent">{c.client}</p>
                  <h2 className="font-serif text-2xl leading-snug text-foreground">
                    {c.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted">
                    {c.summary}
                  </p>
                </div>
                <div className="relative mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
                  {c.results.map((r) => (
                    <div key={r.label} className="flex flex-col gap-1">
                      <span className="font-serif text-2xl font-light text-foreground">
                        {r.value}
                      </span>
                      <span className="text-xs leading-tight text-muted-2">
                        {r.label}
                      </span>
                    </div>
                  ))}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTA />
    </>
  );
}
