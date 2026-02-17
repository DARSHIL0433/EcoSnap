'use client';

import { ScanLine, Sparkles, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: <ScanLine className="h-8 w-8 text-primary" />,
    title: 'Scan',
    description: 'Use your camera to scan any product barcode or the product itself.',
  },
  {
    icon: <Sparkles className="h-8 w-8 text-primary" />,
    title: 'Analyze',
    description: "Our AI analyzes the product's full lifecycle, from ingredients to disposal.",
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-primary" />,
    title: 'Improve',
    description: 'Get a clear eco-score and discover sustainable alternatives.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-headline text-4xl font-bold">How EcoSnap Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get sustainability insights in three simple steps.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 1)}s` }}>
              <div className="flex justify-center mb-6">
                <div 
                  className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10 animate-float-up-down"
                  style={{ animationDelay: `${index * 0.4}s` }}
                >
                  {step.icon}
                </div>
              </div>
              <h3 className="font-headline text-2xl font-bold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground max-w-xs mx-auto">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
