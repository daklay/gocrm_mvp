import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { LogoMarquee } from "@/components/logo-marquee";
import { FeatureBento } from "@/components/feature-bento";
import { ModulesTabs } from "@/components/modules-tabs";
import { WorkflowPanel } from "@/components/workflow-panel";
import { Metrics } from "@/components/metrics";
import { AffiliateCard } from "@/components/affiliate-card";
import { Pricing } from "@/components/pricing";
import { FAQ } from "@/components/faq";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Page() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <LogoMarquee />
      <FeatureBento />
      <ModulesTabs />
      <WorkflowPanel />
      <Metrics />
      <AffiliateCard />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
