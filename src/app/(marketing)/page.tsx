import { Hero } from "@/components/sections/Hero";
import { LogosStrip } from "@/components/sections/LogosStrip";
import { Positioning } from "@/components/sections/Positioning";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { WhyUs } from "@/components/sections/WhyUs";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { WorkTeaser } from "@/components/sections/WorkTeaser";
import { Stats } from "@/components/sections/Stats";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { TechStack } from "@/components/sections/TechStack";
import { Testimonials } from "@/components/sections/Testimonials";
import { CTABand } from "@/components/sections/CTABand";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogosStrip />
      <Positioning />
      <ServicesGrid />
      <WhyUs />
      <ProcessSteps />
      <WorkTeaser />
      <Stats />
      <IndustriesGrid />
      <TechStack />
      <Testimonials />
      <CTABand />
    </>
  );
}
