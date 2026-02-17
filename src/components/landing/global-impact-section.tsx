'use client';

import { Globe, ScanLine, Sparkles } from 'lucide-react';
import Image from 'next/image';

export function GlobalImpactSection() {
  return (
    <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 aurora-background opacity-50 -z-10" />
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-headline text-4xl font-bold">Small snaps. Global impact.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our community is growing, and so is our positive impact. Every scan contributes to a global movement for sustainability.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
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
                <div className="flex items-center gap-4 col-span-1 sm:col-span-2">
                    <Globe className="h-8 w-8 text-primary" />
                    <div>
                        <p className="text-2xl font-bold">12</p>
                        <p className="text-muted-foreground">cities participating</p>
                    </div>
                </div>
            </div>
          </div>
          <div className="flex justify-center lg:justify-end opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Image src="/images/world-map.svg" width={600} height={400} alt="World map with impact points" />
          </div>
        </div>
      </div>
    </section>
  );
}
