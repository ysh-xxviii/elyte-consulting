"use client";

import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/motion";
import { servedLocations } from "@/lib/data";

export function Globe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let phi = 0;
    let width = 0;
    let pointerInteracting: number | null = null;
    let pointerInteractionMovement = 0;
    let animationFrame: number;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onResize = () => {
      width = canvas.offsetWidth;
    };
    window.addEventListener("resize", onResize);
    onResize();

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: width * 2,
      height: width * 2,
      phi: 0,
      theta: 0.32,
      dark: 1,
      diffuse: 1.2,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor: [0.15, 0.15, 0.16],
      markerColor: [0.867, 0.184, 0.016],
      glowColor: [0.45, 0.1, 0.05],
      markers: servedLocations.map((l) => ({
        location: [l.lat, l.lng],
        size: 0.06,
      })),
    });

    const renderLoop = () => {
      if (pointerInteracting === null) {
        phi += 0.0032;
      }
      globe.update({
        phi: phi + pointerInteractionMovement,
        width: width * 2,
        height: width * 2,
      });
      animationFrame = requestAnimationFrame(renderLoop);
    };
    animationFrame = requestAnimationFrame(renderLoop);

    const onPointerDown = (e: PointerEvent) => {
      pointerInteracting = e.clientX;
      canvas.style.cursor = "grabbing";
    };
    const onPointerUp = () => {
      pointerInteracting = null;
      canvas.style.cursor = "grab";
    };
    const onPointerMove = (e: PointerEvent) => {
      if (pointerInteracting !== null) {
        const delta = e.clientX - pointerInteracting;
        pointerInteractionMovement += delta * 0.005;
        pointerInteracting = e.clientX;
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      cancelAnimationFrame(animationFrame);
      globe.destroy();
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Global reach"
            title="Wherever your team is, we’ve probably shipped there"
            description="Remote-first by design. We’ve delivered products for teams across nine countries and four continents — same senior team, same weekly demos, no matter the time zone."
          />
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-2">
              {servedLocations.map((l) => (
                <span
                  key={l.city}
                  className="rounded-full border border-border bg-surface/50 px-4 py-1.5 text-sm text-muted"
                >
                  {l.city}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-7">
          <div className="relative mx-auto aspect-square w-full max-w-[560px]">
            <div className="pointer-events-none absolute inset-0 rounded-full bg-radial-accent opacity-70" />
            <canvas
              ref={canvasRef}
              className="h-full w-full [contain:layout_paint_size]"
              style={{ cursor: "grab" }}
            />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
