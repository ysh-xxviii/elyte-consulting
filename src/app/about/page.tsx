import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { CTA } from "@/components/sections/cta";
import { Logos } from "@/components/sections/logos";
import { CultureGrid } from "@/components/sections/culture-grid";
import { stats, pillars, photo, photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "SÔRS CO is a senior-led software development studio. We design, build and scale web, mobile and cloud products for ambitious teams.",
};

const values = [
  {
    title: "Code we’re proud of",
    body: "Clean, tested, documented code is the default — not an upsell. We build software we’d be happy to inherit.",
  },
  {
    title: "Ship every week",
    body: "Momentum beats perfection. Weekly demos keep us honest and keep you in control of the product.",
  },
  {
    title: "Own the outcome",
    body: "We’re not done when the code compiles. We’re done when your product works for real users in production.",
  },
  {
    title: "No black boxes",
    body: "You see the repo, the roadmap and the trade-offs. No jargon, no lock-in, no surprises at handover.",
  },
];

const team = [
  {
    name: "Eleanor Voss",
    role: "Founder & Principal Engineer",
    focus: "Architecture & Strategy",
    image: photo(photos.founder, 480),
  },
  {
    name: "Marcus Aldridge",
    role: "Head of Engineering",
    focus: "Backend & Cloud",
    image: photo(photos.manPro2, 480),
  },
  {
    name: "Priya Nair",
    role: "Head of Design",
    focus: "Product & UX",
    image: photo(photos.womanPro, 480),
  },
  {
    name: "Thomas Reike",
    role: "DevOps Lead",
    focus: "Infrastructure & AI",
    image: photo(photos.manPro3, 480),
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About SÔRS CO"
        title="A senior team that ships, not just plans"
        description="SÔRS CO was founded on a simple belief: great products come from senior people who design, build and own the outcome — not from layers of process and hand-offs."
        image={photo(photos.teamOffice, 1600)}
      />

      {/* Story */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Our Story"
              title="Built by engineers, for builders"
            />
          </div>
          <div className="flex flex-col gap-6 lg:col-span-7">
            <Reveal>
              <p className="text-lg leading-relaxed text-muted">
                We started SÔRS CO after years inside agencies and product teams,
                tired of watching projects drown in process, hand-offs and code
                nobody wanted to maintain. We wanted to build something
                different: a studio where senior engineers and designers ship
                real software, fast, and stand behind it.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-lg leading-relaxed text-muted">
                Today we build web, mobile and cloud products for startups and
                scale-ups across industries — but the principle hasn’t changed.
                Senior people, doing the real work, accountable for what ships.
              </p>
            </Reveal>
          </div>
        </div>

        {/* stats */}
        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1 bg-surface/60 px-6 py-8 text-center"
            >
              <span className="font-serif text-4xl font-light text-foreground">
                {s.value}
              </span>
              <span className="text-sm text-muted">{s.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Logos />

      {/* Values */}
      <Section>
        <SectionHeading
          eyebrow="What we value"
          title="The principles we won’t compromise"
          align="center"
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {values.map((v) => (
            <StaggerItem
              key={v.title}
              className="rounded-3xl border border-border bg-surface/50 p-8"
            >
              <h3 className="font-serif text-2xl text-foreground">{v.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{v.body}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeading
          eyebrow="The Partners"
          title="Senior people, no hand-offs"
          description="You work directly with the people whose names are on the door."
        />
        <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <StaggerItem
              key={m.name}
              className="group flex flex-col gap-4 rounded-3xl border border-border bg-surface/50 p-6 transition-colors hover:border-accent/40"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-surface-2">
                <Image
                  src={m.image}
                  alt={m.name}
                  fill
                  className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-foreground">{m.name}</h3>
                <p className="text-sm text-accent/90">{m.role}</p>
                <p className="mt-1 text-sm text-muted">{m.focus}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CultureGrid />

      {/* Mini principles reuse */}
      <Section className="pt-0">
        <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p) => (
            <StaggerItem
              key={p.title}
              className="flex flex-col gap-3 bg-surface/60 p-7"
            >
              <p.icon className="h-5 w-5 text-accent" />
              <h3 className="font-serif text-lg text-foreground">{p.title}</h3>
              <p className="text-sm leading-relaxed text-muted">
                {p.description}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CTA />
    </>
  );
}
