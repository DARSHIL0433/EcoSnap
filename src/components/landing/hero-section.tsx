'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle } from 'lucide-react';

export function HeroSection() {
    return (
        <section className="relative w-full overflow-hidden bg-background">
            <div className="absolute inset-0 aurora-background z-0" />
            <div className="relative z-10 container text-center flex flex-col items-center min-h-[80vh] md:min-h-[calc(100vh-80px)] justify-center py-24">
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <h1 className="font-headline text-5xl font-black text-gradient-heading md:text-7xl lg:text-8xl !leading-tight">
                        Small Snaps.
                        <br />
                        <span className="text-gradient-green">Global Impact.</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                        Empowering you to make sustainable choices, one scan at a time. Get instant eco-scores and discover greener alternatives with a single snap.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Button size="lg" asChild className="button-glow">
                            <Link href="/dashboard">
                                Start Scanning <ArrowRight className="ml-2" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="lg" asChild>
                            <Link href="/search">
                                Try Smart Search
                            </Link>
                        </Button>
                    </div>
                     <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            AI-powered insights
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            Instant eco score
                        </div>
                         <div className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-primary" />
                            No signup required
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
