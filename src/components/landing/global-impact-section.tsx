'use client';

import GlobalImpactGraph from './global-impact-graph';

export function GlobalImpactSection() {
  return (
    <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 aurora-background opacity-50 -z-10" />
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-center md:text-left">
                <h2 className="font-headline text-4xl font-bold">Join a global movement.</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Our community is growing, and so is our positive impact. Every scan contributes to a global database for sustainability.
                </p>
                <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
                    <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <p className="text-5xl font-bold text-gradient-green">5,200+</p>
                        <p className="text-muted-foreground mt-2">products scanned</p>
                    </div>
                    <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                        <p className="text-5xl font-bold text-gradient-green">1,800+</p>
                        <p className="text-muted-foreground mt-2">eco alternatives chosen</p>
                    </div>
                    <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                        <p className="text-5xl font-bold text-gradient-green">12</p>
                        <p className="text-muted-foreground mt-2">cities participating</p>
                    </div>
                </div>
            </div>
            <div className="flex justify-center items-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <GlobalImpactGraph />
            </div>
        </div>
      </div>
    </section>
  );
}
