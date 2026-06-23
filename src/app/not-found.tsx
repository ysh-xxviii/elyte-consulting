import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.25]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[400px] bg-radial-accent" />
      <div className="relative mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-serif text-8xl font-light gold-text">404</p>
        <h1 className="mt-4 font-serif text-3xl font-light text-foreground sm:text-4xl">
          This page took a different path
        </h1>
        <p className="mt-4 text-muted">
          The page you’re looking for doesn’t exist or has moved.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium text-white transition-all hover:bg-accent-soft"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back home
        </Link>
      </div>
    </section>
  );
}
