import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal, AnimatedWords } from "@/components/ui/motion";
import { Eyebrow } from "@/components/ui/primitives";
import { CTA } from "@/components/sections/cta";
import { caseStudies, photo, photos } from "@/lib/data";

const heroImages = [photos.analyticsDashboard, photos.devCollab, photos.teamCollab];

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(
  props: PageProps<"/case-studies/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return { title: `${study.client} — ${study.title}`, description: study.summary };
}

export default async function CaseStudyDetailPage(
  props: PageProps<"/case-studies/[slug]">
) {
  const { slug } = await props.params;
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();
  const heroImage = heroImages[caseStudies.findIndex((c) => c.slug === slug) % heroImages.length];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border pt-36 pb-16 sm:pt-44 sm:pb-20">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={photo(heroImage, 1600)}
            alt=""
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.22]" />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[700px] -translate-x-1/2 rounded-full opacity-20 blur-[120px]"
          style={{ background: study.accent }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" /> All case studies
            </Link>
          </Reveal>
          <div className="mt-8 max-w-3xl">
            <Reveal>
              <Eyebrow>
                {study.client} · {study.category} · {study.year}
              </Eyebrow>
            </Reveal>
            <h1 className="mt-5 font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              <AnimatedWords text={study.title} delay={0.1} />
            </h1>
          </div>
        </div>
      </section>

      {/* Results strip */}
      <div className="border-b border-border bg-surface/40">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-px overflow-hidden px-4 sm:grid-cols-3 sm:px-6">
          {study.results.map((r) => (
            <div key={r.label} className="flex flex-col gap-1 py-10 text-center">
              <span className="font-serif text-5xl font-light text-foreground">
                {r.value}
              </span>
              <span className="text-sm text-muted">{r.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Body */}
      <Section>
        <div className="mx-auto flex max-w-3xl flex-col gap-12">
          <Reveal>
            <div>
              <h2 className="font-serif text-3xl font-light text-foreground">
                The challenge
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {study.challenge}
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div>
              <h2 className="font-serif text-3xl font-light text-foreground">
                Our approach
              </h2>
              <p className="mt-4 text-lg leading-relaxed text-muted">
                {study.approach}
              </p>
            </div>
          </Reveal>
          <Reveal>
            <div>
              <h2 className="font-serif text-3xl font-light text-foreground">
                The stack
              </h2>
              <div className="mt-5 flex flex-wrap gap-3">
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-surface/60 px-4 py-2 text-sm text-foreground/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal>
            <blockquote className="rounded-3xl border border-border bg-surface/60 p-8 font-serif text-2xl font-light leading-snug text-foreground">
              “SÔRS CO shipped faster than we thought possible — and the code was
              clean enough that our team could run with it.”
              <footer className="mt-4 font-sans text-sm not-italic text-muted">
                — {study.client}
              </footer>
            </blockquote>
          </Reveal>
        </div>
      </Section>

      <CTA />
    </>
  );
}
