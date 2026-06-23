import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { caseStudies } from "@/lib/data";

export function CaseStudiesPreview() {
  const featured = caseStudies.slice(0, 2);
  return (
    <Section id="case-studies">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Case Studies"
          title="Outcomes, not output"
          description="A few of the organisations we’ve helped turn complexity into measurable advantage."
        />
        <Reveal>
          <Link
            href="/case-studies"
            className="group inline-flex items-center gap-2 text-sm text-accent"
          >
            All case studies
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {featured.map((c, i) => (
          <Reveal key={c.slug} delay={i * 0.1}>
            <Link
              href={`/case-studies/${c.slug}`}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
                style={{ background: c.accent }}
              />
              <div className="relative flex flex-col gap-5">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-2">
                  <span>{c.category}</span>
                  <span className="h-1 w-1 rounded-full bg-muted-2" />
                  <span>{c.year}</span>
                </div>
                <h3 className="font-serif text-2xl leading-snug text-foreground">
                  {c.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{c.summary}</p>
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
  );
}
