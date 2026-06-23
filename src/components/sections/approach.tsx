import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { Check } from "lucide-react";
import { approach } from "@/lib/data";

export function Approach() {
  return (
    <Section id="approach">
      <SectionHeading
        eyebrow="Our Approach"
        title="A partnership in three phases"
        description="We stay from the first question through to durable, measurable results."
      />

      <div className="mt-16 flex flex-col gap-px overflow-hidden rounded-3xl border border-border bg-border">
        {approach.map((a, i) => (
          <Reveal key={a.phase} delay={i * 0.05}>
            <div className="grid items-start gap-8 bg-surface/50 p-8 transition-colors hover:bg-surface-2 lg:grid-cols-12 lg:p-10">
              <div className="lg:col-span-3">
                <div className="flex items-center gap-4">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-accent">
                    <a.icon className="h-5 w-5" />
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {a.phase}
                  </span>
                </div>
              </div>
              <div className="lg:col-span-5">
                <h3 className="font-serif text-2xl text-foreground">{a.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {a.description}
                </p>
              </div>
              <ul className="flex flex-col gap-3 lg:col-span-4">
                {a.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-muted">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
