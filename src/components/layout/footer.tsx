import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./logo";
import { services } from "@/lib/data";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: services.map((s) => ({
      label: s.title,
      href: `/services/${s.slug}`,
    })),
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/contact" },
      { label: "Terms & Conditions", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 border-t border-border bg-surface/40">
      <div className="bg-radial-accent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* CTA strip */}
          <div className="flex flex-col items-start justify-between gap-8 border-b border-border py-16 lg:flex-row lg:items-center">
            <h2 className="max-w-xl font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground sm:text-5xl">
              Let’s build something <span className="gold-text">that lasts</span>.
            </h2>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-base font-medium text-white transition-all hover:bg-accent-soft"
            >
              Start a project
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 py-16 md:grid-cols-4">
            <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
              <Logo />
              <p className="max-w-xs text-sm leading-relaxed text-muted">
                A software development studio. We design, build and scale web,
                mobile and cloud products for ambitious teams.
              </p>
            </div>
            {columns.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-muted-2">
                  {col.title}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-8 text-sm text-muted-2 sm:flex-row">
            <p>© {new Date().getFullYear()} SÔRS CO. All rights reserved.</p>
            <p>Built with Next.js, Framer Motion &amp; care.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
