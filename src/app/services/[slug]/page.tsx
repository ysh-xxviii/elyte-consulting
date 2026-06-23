import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { CTA } from "@/components/sections/cta";
import { services, photo, photos } from "@/lib/data";

const heroImages = [photos.devCollab, photos.codeScreen, photos.officeModern];

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(
  props: PageProps<"/services/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return { title: service.title, description: service.tagline };
}

export default async function ServiceDetailPage(
  props: PageProps<"/services/[slug]">
) {
  const { slug } = await props.params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = services.filter((s) => s.slug !== slug);
  const heroImage = heroImages[services.findIndex((s) => s.slug === slug) % heroImages.length];

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.tagline}
        image={photo(heroImage, 1600)}
      >
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:bg-accent-soft"
        >
          Discuss this service
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </PageHero>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Overview + outcomes */}
          <div className="flex flex-col gap-10 lg:col-span-7">
            <Reveal>
              <p className="text-xl leading-relaxed text-foreground/90">
                {service.description}
              </p>
            </Reveal>

            <div>
              <h2 className="font-serif text-2xl text-foreground">
                What you walk away with
              </h2>
              <Stagger className="mt-6 flex flex-col gap-4">
                {service.outcomes.map((o) => (
                  <StaggerItem
                    key={o}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-surface/50 p-5"
                  >
                    <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <span className="text-muted">{o}</span>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>

          {/* Deliverables */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-border bg-surface/60 p-8">
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
                  Deliverables
                </h3>
                <ul className="mt-6 flex flex-col divide-y divide-border">
                  {service.deliverables.map((d) => (
                    <li key={d} className="py-4 text-foreground/90 first:pt-0">
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Process */}
      <Section className="pt-0">
        <h2 className="font-serif text-3xl font-light text-foreground">
          How the engagement works
        </h2>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {service.process.map((p, i) => (
            <StaggerItem
              key={p.title}
              className="rounded-3xl border border-border bg-surface/50 p-7"
            >
              <span className="font-serif text-5xl font-light text-accent/30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-serif text-xl text-foreground">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {p.detail}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Other services */}
      <Section className="pt-0">
        <div className="rounded-3xl border border-border bg-surface/40 p-8 sm:p-10">
          <h2 className="font-serif text-2xl text-foreground">
            Explore other services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-background p-6 transition-colors hover:border-accent/40"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border text-accent">
                    <o.icon className="h-5 w-5" />
                  </span>
                  <span className="font-serif text-lg text-foreground">
                    {o.title}
                  </span>
                </div>
                <ArrowUpRight className="h-5 w-5 text-muted-2 transition-all group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      <CTA />
    </>
  );
}
