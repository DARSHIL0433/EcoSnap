'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing-header';
import { Footer } from '@/components/footer';
import { HowItWorks } from '@/components/landing/how-it-works';
import { Features } from '@/components/landing/features';
import { SampleResult } from '@/components/landing/sample-result';
import { AiAssistant } from '@/components/landing/ai-assistant';
import { LeaderboardPromo } from '@/components/landing/leaderboard-promo';
import { GlobalImpactSection } from '@/components/landing/global-impact-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative h-[80vh] w-full overflow-hidden md:h-screen">
          <iframe
            src="https://my.spline.design/thebluemarble-mW0nBeviGLQsch7HXWqdw5tB/?logo=0"
            className="absolute inset-0 h-full w-full scale-[1.8] border-0"
          ></iframe>
          <div className="relative z-10 flex h-full flex-col items-center justify-center bg-gradient-to-t from-background/80 via-background/20 to-transparent text-center">
            <div className="container">
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <h1 className="font-headline text-5xl font-black !leading-tight text-white md:text-7xl lg:text-8xl" style={{textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>
                        Small Snaps. <br /> Global Impact.
                    </h1>
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    <p className="mx-auto mt-6 max-w-[700px] text-lg text-white/90" style={{textShadow: '0 1px 5px rgba(0,0,0,0.5)'}}>
                        Empowering you to make sustainable choices, one scan at a time.
                    </p>
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                    <Link href="/dashboard" className="mt-8 inline-block">
                        <button className="cssbuttons-io-button">
                        Start Scanning
                        <div className="icon">
                            <svg
                            height="24"
                            width="24"
                            viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg"
                            >
                            <path d="M0 0h24v24H0z" fill="none"></path>
                            <path
                                d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z"
                                fill="currentColor"
                            ></path>
                            </svg>
                        </div>
                        </button>
                    </Link>
                </div>
            </div>
          </div>
        </section>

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
