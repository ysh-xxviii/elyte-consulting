import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/motion";
import { Framework } from "@/components/sections/framework";
import { CTA } from "@/components/sections/cta";
import { services, photo, photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web & app development, MVP engineering and cloud/DevOps — services tailored to where your product is.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engagements built around your moment"
        description="Whether you need to set direction, navigate ongoing complexity, or turn strategy into execution — we meet you where you are."
        image={photo(photos.codeScreen, 1600)}
      />

      <Section>
        <div className="flex flex-col gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.06}>
              <Link
                href={`/services/${s.slug}`}
                className="group grid items-start gap-8 rounded-3xl border border-border bg-surface/50 p-8 transition-all duration-300 hover:border-accent/40 hover:bg-surface-2 lg:grid-cols-12 lg:p-10"
              >
                <div className="flex items-center gap-5 lg:col-span-4">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-border bg-background text-accent transition-colors group-hover:border-accent/50">
                    <s.icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-serif text-2xl text-foreground">
                      {s.title}
                    </h2>
                    <p className="text-sm text-accent/90">{s.tagline}</p>
                  </div>
                </div>
                <p className="leading-relaxed text-muted lg:col-span-6">
                  {s.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-accent lg:col-span-2 lg:justify-end">
                  Explore
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Framework />
      <CTA />
    </>
  );
}
