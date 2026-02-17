'use client';

import { LandingHeader } from '@/components/landing-header';
import { Footer } from '@/components/footer';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Features } from '@/components/landing/features';
import { SampleResult } from '@/components/landing/sample-result';
import { AiAssistant } from '@/components/landing/ai-assistant';
import { LeaderboardPromo } from '@/components/landing/leaderboard-promo';
import { GlobalImpactSection } from '@/components/landing/global-impact-section';
import { HeroSection } from '@/components/landing/hero-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1 pt-24">
        
        <HeroSection />

        <HowItWorks />
        <Features />
        <SampleResult />
        <AiAssistant />
        <LeaderboardPromo />
        <GlobalImpactSection />

      </main>
      <Footer />
    </div>
  );
}
