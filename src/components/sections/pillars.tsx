import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { pillars } from "@/lib/data";

export function Pillars() {
  return (
    <Section id="pillars">
      <SectionHeading
        eyebrow="Why SÔRS CO"
        title="Principles that shape every engagement"
        description="We’re not here to produce reports. We’re here to make decisions clearer and outcomes better."
      />

      <Stagger className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p) => (
          <StaggerItem
            key={p.title}
            className="group relative flex flex-col gap-4 bg-surface/60 p-7 transition-colors hover:bg-surface-2"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background text-accent transition-colors group-hover:border-accent/50">
              <p.icon className="h-5 w-5" />
            </span>
            <h3 className="font-serif text-xl text-foreground">{p.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{p.description}</p>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
