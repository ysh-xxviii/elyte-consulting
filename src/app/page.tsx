import { Hero } from "@/components/sections/hero";
import { Logos } from "@/components/sections/logos";
import { Pillars } from "@/components/sections/pillars";
import { Globe } from "@/components/sections/globe";
import { Services } from "@/components/sections/services";
import { Framework } from "@/components/sections/framework";
import { CaseStudiesPreview } from "@/components/sections/case-studies-preview";
import { Spotlight } from "@/components/sections/spotlight";
import { Approach } from "@/components/sections/approach";
import { Testimonials } from "@/components/sections/testimonials";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Logos />
      <Pillars />
      <Globe />
      <Services />
      <Framework />
      <CaseStudiesPreview />
      <Spotlight />
      <Approach />
      <Testimonials />
      <FAQ />
      <CTA />
    </>
  );
}
