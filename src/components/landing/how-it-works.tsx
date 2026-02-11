'use client';

import { ScanLine, Sparkles, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const steps = [
  {
    icon: <ScanLine className="h-10 w-10 text-primary" />,
    title: 'Scan',
    description: 'Use your camera to scan any product barcode or the product itself.',
  },
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: 'Analyze',
    description: 'Our AI analyzes the product\'s full lifecycle, from ingredients to disposal.',
  },
  {
    icon: <TrendingUp className="h-10 w-10 text-primary" />,
    title: 'Improve',
    description: 'Get a clear eco-score and discover sustainable alternatives.',
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-secondary">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-headline text-4xl font-bold">How EcoSnap Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Get sustainability insights in three simple steps.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="glass-card text-center opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 1)}s` }}>
              <CardHeader className="items-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-primary/20 bg-primary/10">
                  {step.icon}
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-headline text-2xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
