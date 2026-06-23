import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { services } from "@/lib/data";

export function Services() {
  return (
    <Section id="services">
      <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          eyebrow="Services"
          title="Three ways we create lasting value"
          description="Engagements tailored to where you are — from setting direction to making it real."
        />
        <Reveal>
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm text-accent"
          >
            All services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.slug} delay={i * 0.08}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col gap-6 rounded-3xl border border-border bg-surface/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface-2"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-accent transition-colors group-hover:border-accent/50">
                  <s.icon className="h-5 w-5" />
                </span>
                <ArrowUpRight className="h-5 w-5 text-muted-2 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-serif text-2xl text-foreground">{s.title}</h3>
                <p className="text-sm font-medium text-accent/90">{s.tagline}</p>
                <p className="text-sm leading-relaxed text-muted">
                  {s.description}
                </p>
              </div>
              <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
                {s.outcomes.slice(0, 2).map((o) => (
                  <li
                    key={o}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    {o}
                  </li>
                ))}
              </ul>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
