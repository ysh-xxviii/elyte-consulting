import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { photo, photos } from "@/lib/data";

export function Spotlight() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading
            eyebrow="From the founder"
            title="We built SÔRS CO to be the team we always wanted to hire"
            description="No account managers, no junior hand-offs — just senior engineers who design, build and stand behind the product. If that's the partner you're looking for, let's talk."
          />
          <Reveal delay={0.15}>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-white transition-all hover:bg-accent-soft"
            >
              Speak with us
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl border border-border sm:aspect-[16/11]">
            <Image
              src={photo(photos.founder, 1000)}
              alt="Eleanor Voss, Founder of SÔRS CO"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />

            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface/80 p-4 backdrop-blur-md sm:right-auto sm:w-80">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full border border-accent/40">
                  <Image
                    src={photo(photos.founder, 88)}
                    alt="Eleanor Voss"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    Eleanor Voss
                  </p>
                  <p className="text-xs text-muted">
                    Founder &amp; Principal Engineer
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-accent-soft"
                aria-label="Speak with us"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
