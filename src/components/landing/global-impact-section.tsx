'use client';

import { SustainabilityChart } from '@/components/sustainability-chart';
import { Globe, ScanLine, Sparkles } from 'lucide-react';

export function GlobalImpactSection() {
  return (
    <section className="py-24 animated-bg-gradient">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-headline text-4xl font-bold">Small snaps. Global impact.</h2>
            <div className="mt-8 space-y-6">
                <div className="flex items-center gap-4">
                    <ScanLine className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-2xl font-bold">5,200+</p>
                        <p className="text-muted-foreground">products scanned</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Sparkles className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-2xl font-bold">1,800</p>
                        <p className="text-muted-foreground">eco alternatives chosen</p>
                    </div>
                </div>
                <div className="flex items-center gap-4">
                    <Globe className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-2xl font-bold">12</p>
                        <p className="text-muted-foreground">cities participating</p>
                    </div>
                </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <SustainabilityChart />
          </div>
        </div>
      </div>
    </section>
  );
}
