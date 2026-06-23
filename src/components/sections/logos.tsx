import { Marquee } from "@/components/ui/section";
import { logos } from "@/lib/data";

export function Logos() {
  return (
    <div className="border-y border-border bg-surface/30 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <p className="mb-8 text-center text-xs font-medium uppercase tracking-[0.2em] text-muted-2">
          Partnering with leaders across industries
        </p>
        <Marquee items={logos} />
      </div>
    </div>
  );
}
