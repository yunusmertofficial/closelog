import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { Problem } from "@/components/problem";
import { Solution } from "@/components/solution";
import { Features } from "@/components/features";
import { Comparison } from "@/components/comparison";
import { SocialProof } from "@/components/social-proof";
import { Pricing } from "@/components/pricing";
import { CTAFooter } from "@/components/cta-footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Comparison />
      <SocialProof />
      <Pricing />
      <CTAFooter />
    </main>
  );
}
