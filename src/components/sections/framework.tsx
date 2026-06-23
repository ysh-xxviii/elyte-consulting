import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { framework } from "@/lib/data";

export function Framework() {
  return (
    <Section id="framework" className="relative">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18]" />
      <div className="relative">
        <SectionHeading
          align="center"
          eyebrow="Our Framework"
          title="A proven six-step methodology"
          description="Repeatable, transparent and built to deliver results you can measure at every stage."
        />

        <Stagger className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {framework.map((f) => (
            <StaggerItem
              key={f.step}
              className="group relative flex flex-col gap-4 rounded-3xl border border-border bg-surface/50 p-7 transition-colors hover:border-accent/40"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-5xl font-light text-border transition-colors group-hover:text-accent/30">
                  {f.step}
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-accent">
                  <f.icon className="h-5 w-5" />
                </span>
              </div>
              <h3 className="font-serif text-xl text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted">
                {f.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
