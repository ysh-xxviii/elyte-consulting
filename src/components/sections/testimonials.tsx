import Image from "next/image";
import { Quote } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  const [feature, ...rest] = testimonials;
  return (
    <Section id="testimonials">
      <SectionHeading
        align="center"
        eyebrow="Testimonials"
        title="Trusted where it counts"
        description="What leaders say after working with us."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <figure className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-border bg-surface/60 p-10">
            <div className="pointer-events-none absolute inset-0 bg-radial-accent opacity-60" />
            <Quote className="relative h-10 w-10 text-accent" />
            <blockquote className="relative mt-6 font-serif text-2xl font-light leading-snug text-foreground sm:text-3xl">
              “{feature.quote}”
            </blockquote>
            <figcaption className="relative mt-8 flex items-center gap-4">
              <Image
                src={feature.avatar}
                alt={feature.name}
                width={44}
                height={44}
                className="h-11 w-11 rounded-full border border-accent/40 object-cover grayscale"
              />
              <div>
                <p className="font-medium text-foreground">{feature.name}</p>
                <p className="text-sm text-muted">{feature.role}</p>
              </div>
            </figcaption>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-2">
          {rest.slice(0, 2).map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1} className="flex-1">
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-border bg-surface/50 p-7">
                <blockquote className="text-base leading-relaxed text-foreground/90">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border border-border object-cover grayscale"
                  />
                  <div>
                    <p className="font-medium text-foreground">{t.name}</p>
                    <p className="text-sm text-muted">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
