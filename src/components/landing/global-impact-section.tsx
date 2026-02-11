'use client';

import { SustainabilityChart } from '@/components/sustainability-chart';

export function GlobalImpactSection() {
  return (
    <section className="py-24 animated-bg-gradient">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-headline text-4xl font-bold">Track Our Collective Progress</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              This chart represents the growing positive impact of our community. Every scan and sustainable choice contributes to a healthier planet.
            </p>
          </div>
          <div className="flex justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <SustainabilityChart />
          </div>
        </div>
      </div>
    </section>
  );
}
