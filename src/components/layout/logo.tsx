import Link from "next/link";
import { cn } from "@/lib/utils";

/** SÔRS CO brand mark. */
export function SorsMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 800"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M772.46,245.33h-152.09l95.65-95.65c-21.67-27.33-46.73-51.85-74.68-72.76l-94.68,94.68V24.38c-32.88-12.85-67.82-21.59-104.25-25.4v172.63L284.45,13.64c-36.09,10.78-70.03,26.49-101.1,46.33l185.36,185.36H27.54c-13.63,32.78-22.98,67.77-27.54,104.25h368.7L76.93,641.35c20.91,27.94,45.43,53,72.75,74.67l292.74-292.74v377.73c36.43-3.81,71.37-12.55,104.25-25.4v-352.32l-177.97-178.33h177.97v178.33l193.36,193.36c19.84-31.07,35.55-65.01,46.33-101.1l-165.98-165.98h179.62c-4.55-36.48-13.91-71.47-27.54-104.25Z" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 text-foreground",
        className
      )}
      aria-label="SÔRS CO home"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-accent transition-transform duration-300 group-hover:rotate-90">
        <SorsMark className="h-5 w-5 text-white" />
      </span>
      <span className="font-serif text-xl font-medium tracking-tight">
        SÔRS CO
      </span>
    </Link>
  );
}
