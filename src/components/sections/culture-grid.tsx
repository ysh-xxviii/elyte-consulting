import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { photo, photos } from "@/lib/data";

const faces = [
  photo(photos.manPortrait, 320),
  photo(photos.womanPortrait, 320),
  photo(photos.teamCollab, 320),
  photo(photos.womanPortrait2, 320),
  photo(photos.devTeam, 320),
  photo(photos.manPortrait2, 320),
  photo(photos.teamOffice, 320),
  photo(photos.devCollab, 320),
  photo(photos.womanPro, 320),
];

export function CultureGrid() {
  return (
    <Section className="pt-0">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="grid grid-cols-3 gap-3 lg:col-span-7">
          {faces.map((src, i) => (
            <Reveal key={src + i} delay={i * 0.04} className="aspect-square">
              <div className="relative h-full w-full overflow-hidden rounded-2xl border border-border">
                <Image
                  src={src}
                  alt="SÔRS CO team member"
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-accent/0 mix-blend-multiply transition-colors hover:bg-accent/10" />
              </div>
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Life at SÔRS CO"
            title="A senior, diverse team behind every build"
            description="Engineers, designers and product people across time zones — working as one team with your product. No bench, no rotating juniors."
          />
          <Reveal delay={0.15}>
            <Link
              href="/about"
              className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-7 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-accent/40"
            >
              Meet the team
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
