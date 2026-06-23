"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full rounded-2xl border border-border bg-background px-5 py-3.5 text-foreground placeholder:text-muted-2 outline-none transition-colors focus:border-accent/60";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    // Simulated submission — wire to your backend / form service here.
    setTimeout(() => setStatus("done"), 1100);
  }

  return (
    <div className="rounded-3xl border border-border bg-surface/60 p-8 sm:p-10">
      <AnimatePresence mode="wait">
        {status === "done" ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center gap-4 py-12 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-surface-2 text-accent">
              <Check className="h-6 w-6" />
            </span>
            <h3 className="font-serif text-2xl text-foreground">
              Thank you — message received
            </h3>
            <p className="max-w-sm text-muted">
              A senior engineer will be in touch within one business day to find
              a time to talk through your project.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-muted">Full name</label>
                <input required placeholder="Jane Doe" className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-muted">Work email</label>
                <input
                  required
                  type="email"
                  placeholder="jane@company.com"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label className="text-sm text-muted">Company</label>
                <input placeholder="Company name" className={fieldClass} />
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm text-muted">Interested in</label>
                <select className={cn(fieldClass, "appearance-none")} defaultValue="">
                  <option value="" disabled>
                    Select a service
                  </option>
                  {services.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                  <option value="other">Not sure yet</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm text-muted">How can we help?</label>
              <textarea
                required
                rows={4}
                placeholder="Tell us a little about the challenge you’re facing…"
                className={cn(fieldClass, "resize-none")}
              />
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 font-medium text-white transition-all hover:bg-accent-soft disabled:opacity-70"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
