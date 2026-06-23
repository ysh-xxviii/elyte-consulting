import Image from "next/image";
import { AnimatedWords } from "@/components/ui/motion";
import { Eyebrow } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/motion";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-36 pb-16 sm:pt-44 sm:pb-20">
      {image && (
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={image}
            alt=""
            fill
            priority
            className="object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/60" />
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.25]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[360px] bg-radial-accent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow>{eyebrow}</Eyebrow>
          </Reveal>
          <h1 className="mt-5 font-serif text-5xl font-light leading-[1.03] tracking-tight text-foreground sm:text-6xl">
            <AnimatedWords text={title} delay={0.1} />
          </h1>
          {description && (
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
                {description}
              </p>
            </Reveal>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
