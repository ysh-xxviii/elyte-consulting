import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/motion";

export function CTA() {
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-surface-2 px-8 py-16 text-center sm:px-16 sm:py-24">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.2]" />
          <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-radial-accent" />
          <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
          <div className="relative mx-auto flex max-w-2xl flex-col items-center">
            <h2 className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground sm:text-6xl">
              Ready to build your <span className="gold-text">next product</span>?
            </h2>
            <p className="mt-6 max-w-xl text-pretty text-lg text-muted">
              Tell us what you’re building. We’ll bring a senior team, an honest
              plan, and a working demo sooner than you’d expect.
            </p>
            <Link
              href="/contact"
              className="group mt-9 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-medium text-white transition-all hover:bg-accent-soft hover:shadow-[0_8px_50px_-12px] hover:shadow-accent/60"
            >
              Start a project
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
