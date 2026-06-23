"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedWords } from "@/components/ui/motion";
import { Badge } from "@/components/ui/primitives";
import { stats, photo, photos } from "@/lib/data";

const easeOut = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      {/* backgrounds */}
      <div className="pointer-events-none absolute inset-0">
        <Image
          src={photo(photos.devCollab, 1920)}
          alt=""
          fill
          priority
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[600px] bg-radial-accent" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeOut }}
          >
            <Badge>Software Development Studio</Badge>
          </motion.div>

          <h1 className="mt-7 font-serif text-5xl font-light leading-[1.02] tracking-tight text-foreground sm:text-7xl">
            <AnimatedWords text="We build software" delay={0.15} />
            <br className="hidden sm:block" />
            <span className="gold-text">
              <AnimatedWords text="that scales with you" delay={0.45} />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.7 }}
            className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-muted"
          >
            SÔRS CO is a product engineering studio. We design, build and scale
            web, mobile and cloud software for ambitious teams — with senior
            engineers from day one.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut, delay: 0.85 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-medium text-white transition-all hover:bg-accent-soft hover:shadow-[0_8px_50px_-12px] hover:shadow-accent/60"
            >
              Get Started
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/40 px-7 py-3.5 text-base font-medium text-foreground backdrop-blur transition-colors hover:border-accent/40"
            >
              View our work
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-8 flex items-center gap-3 text-sm text-muted"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
            </div>
            <span>Trusted by 200+ teams to ship their products</span>
          </motion.div>
        </div>

        {/* stat bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: easeOut, delay: 1.1 }}
          className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border md:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col gap-1 bg-surface/60 px-6 py-8 text-center backdrop-blur"
            >
              <span className="font-serif text-4xl font-light text-foreground">
                {s.value}
              </span>
              <span className="text-sm text-muted">{s.label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
