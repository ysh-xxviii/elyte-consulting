import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/motion";
import { Eyebrow } from "@/components/ui/primitives";
import { insights, photo, photos } from "@/lib/data";

const heroImages = [photos.codeScreen, photos.officeModern, photos.teamCollab];

export function generateStaticParams() {
  return insights.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/insights/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default async function InsightDetailPage(
  props: PageProps<"/insights/[slug]">
) {
  const { slug } = await props.params;
  const post = insights.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = insights.filter((p) => p.slug !== slug).slice(0, 2);
  const heroImage = heroImages[insights.findIndex((p) => p.slug === slug) % heroImages.length];

  return (
    <>
      <article>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-border pt-36 pb-14 sm:pt-44 sm:pb-16">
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
          <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-radial-accent" />
          <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
            <Reveal>
              <Link
                href="/insights"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" /> All insights
              </Link>
            </Reveal>
            <Reveal>
              <div className="mt-8 flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-muted-2">
                <span className="text-accent">{post.category}</span>
                <span className="h-1 w-1 rounded-full bg-muted-2" />
                <span>{post.date}</span>
                <span className="h-1 w-1 rounded-full bg-muted-2" />
                <span>{post.readingTime}</span>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-5 font-serif text-4xl font-light leading-[1.08] tracking-tight text-foreground sm:text-5xl">
                {post.title}
              </h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                {post.excerpt}
              </p>
            </Reveal>
          </div>
        </section>

        {/* Body */}
        <Section>
          <div className="mx-auto flex max-w-3xl flex-col gap-8">
            {post.content.map((block, i) => (
              <Reveal key={i}>
                <div>
                  {block.heading && (
                    <h2 className="mb-3 font-serif text-2xl font-light text-foreground">
                      {block.heading}
                    </h2>
                  )}
                  <p className="text-lg leading-relaxed text-muted">
                    {block.body}
                  </p>
                </div>
              </Reveal>
            ))}

            <div className="mt-4 flex items-center gap-4 border-t border-border pt-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-surface-2 font-serif text-accent">
                S
              </span>
              <div>
                <p className="font-medium text-foreground">{post.author}</p>
                <p className="text-sm text-muted">Software Development Studio</p>
              </div>
            </div>
          </div>
        </Section>
      </article>

      {/* More */}
      <Section className="pt-0">
        <div className="mx-auto max-w-3xl">
          <Eyebrow>Keep reading</Eyebrow>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {more.map((p) => (
              <Link
                key={p.slug}
                href={`/insights/${p.slug}`}
                className="group flex flex-col gap-3 rounded-3xl border border-border bg-surface/50 p-6 transition-colors hover:border-accent/40"
              >
                <span className="text-xs uppercase tracking-[0.16em] text-accent">
                  {p.category}
                </span>
                <h3 className="font-serif text-lg leading-snug text-foreground">
                  {p.title}
                </h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm text-accent">
                  Read
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
