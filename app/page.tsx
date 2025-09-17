import dynamic from "next/dynamic";

const Header = dynamic(() => import("@/components/Header"));
const HeroSection = dynamic(() => import("@/components/HeroSection"));
const ProblemSection = dynamic(() => import("@/components/ProblemSection"));
const SolutionSection = dynamic(() => import("@/components/SolutionSection"));
const HowItWorksSection = dynamic(
  () => import("@/components/HowItWorksSection")
);
const SocialProofSection = dynamic(
  () => import("@/components/SocialProofSection")
);
const FinalCTASection = dynamic(() => import("@/components/FinalCTASection"));
const Footer = dynamic(() => import("@/components/Footer"));

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <SocialProofSection />
      <FinalCTASection />
      <Footer />
    </main>
  );
}
