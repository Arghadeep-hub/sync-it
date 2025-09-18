import dynamic from "next/dynamic";

const Header = dynamic(() => import("@/components/Header"));
const HeroSection = dynamic(() => import("@/components/HeroSection"));
const EarlyAccessSection = dynamic(() => import("@/components/ProblemSection"));
const FeaturesSection = dynamic(() => import("@/components/SolutionSection"));
const HowItWorksSection = dynamic(
  () => import("@/components/HowItWorksSection")
);
const IntegrationsSection = dynamic(
  () => import("@/components/SocialProofSection")
);
const FinalCTASection = dynamic(() => import("@/components/FinalCTASection"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <EarlyAccessSection />
      <FeaturesSection />
      <HowItWorksSection />
      <IntegrationsSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
