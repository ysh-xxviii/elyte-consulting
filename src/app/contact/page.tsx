import type { Metadata } from "next";
import { Mail, MapPin, Clock, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/motion";
import { ContactForm } from "@/components/sections/contact-form";
import { faqs, photo, photos } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project with SÔRS CO. Tell us what you’re building and we’ll get back within one business day.",
};

const details = [
  { icon: Mail, label: "Email", value: "dev@sorsco.in" },
  { icon: Phone, label: "Phone", value: "+91 80 4718 0184" },
  { icon: MapPin, label: "Studio", value: "Remote-first · India" },
  { icon: Clock, label: "Response", value: "Within 1 business day" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Start a project"
        description="Tell us what you’re building and where it’s stuck. We’ll come back with sharp questions and an honest view of how we can help you ship."
        image={photo(photos.officeBuilding, 1600)}
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Details */}
          <div className="flex flex-col gap-8 lg:col-span-4">
            <Reveal>
              <p className="text-lg leading-relaxed text-muted">
                Prefer to reach out directly? Use the details below — or send the
                form and a senior engineer will respond personally.
              </p>
            </Reveal>
            <div className="flex flex-col gap-px overflow-hidden rounded-3xl border border-border bg-border">
              {details.map((d) => (
                <div
                  key={d.label}
                  className="flex items-center gap-4 bg-surface/60 p-5"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-background text-accent">
                    <d.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-[0.16em] text-muted-2">
                      {d.label}
                    </p>
                    <p className="text-foreground">{d.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            <Reveal>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Quick FAQ */}
      <Section className="pt-0">
        <div className="rounded-3xl border border-border bg-surface/40 p-8 sm:p-10">
          <h2 className="font-serif text-2xl text-foreground">
            Before you write
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {faqs.slice(0, 4).map((f) => (
              <div key={f.q}>
                <h3 className="text-foreground">{f.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
