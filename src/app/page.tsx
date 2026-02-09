'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ArrowRight, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import React from 'react';
import { Footer } from '@/components/footer';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const ChartSkeleton = () => (
    <Card className="glass-card w-full">
      <CardHeader>
        <Skeleton className="h-7 w-1/2" />
        <Skeleton className="h-4 w-1/3 mt-2" />
      </CardHeader>
      <CardContent className="pt-0">
        <Skeleton className="min-h-[200px] w-full" />
      </CardContent>
    </Card>
);

const SustainabilityChart = dynamic(
  () =>
    import('@/components/sustainability-chart').then(
      (mod) => mod.SustainabilityChart
    ),
  {
    ssr: false,
    loading: () => <ChartSkeleton />,
  }
);

const ImpactStories = dynamic(
  () => import('@/components/impact-stories').then((mod) => mod.ImpactStories),
  {
    ssr: false,
    loading: () => (
      <div className="bg-secondary py-24 md:py-32">
        <div className="container">
          <Skeleton className="h-[300px] w-full rounded-2xl" />
        </div>
      </div>
    ),
  }
);


export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <LandingHeader />
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="relative h-[80vh] w-full md:h-screen">
          <iframe
            src="https://my.spline.design/thebluemarble-mW0nBeviGLQsch7HXWqdw5tB/"
            className="absolute inset-0 h-full w-full border-0"
          ></iframe>
          <div className="relative z-10 flex h-full flex-col items-center justify-center bg-gradient-to-t from-background/80 via-background/20 to-transparent text-center">
            <div className="container">
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    <h1 className="font-headline text-5xl font-bold !leading-tight text-white md:text-7xl lg:text-8xl" style={{textShadow: '0 2px 10px rgba(0,0,0,0.5)'}}>
                        One Planet. <br /> One Choice at a Time.
                    </h1>
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <p className="mx-auto mt-6 max-w-[700px] text-lg text-white/90" style={{textShadow: '0 1px 5px rgba(0,0,0,0.5)'}}>
                        Join a global movement to protect our blue marble. Your scans create a ripple effect for a sustainable future.
                    </p>
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                    <Button asChild size="lg" className="mt-8 button-glow">
                        <Link href="/dashboard" className="flex items-center gap-2">
                            Start Scanning <ArrowRight className="h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
          </div>
        </section>

        <ImpactStories />
        
        {/* Global Sustainability Graph */}
        <section id="mission" className="container py-24 md:py-32">
            <div className="grid items-center gap-12 md:grid-cols-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="space-y-6">
                    <h2 className="font-headline text-4xl font-bold">The Global Sustainability Graph.</h2>
                    <p className="text-lg text-muted-foreground">
                        Our real-time dashboard aggregates individual choices into a powerful map of global change. Watch the movement grow, block by block.
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-start gap-4">
                            <TrendingUp className="h-6 w-6 flex-shrink-0 text-primary" />
                            <div>
                                <p className="font-semibold">28% increase in eco-purchasing year-over-year</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Users className="h-6 w-6 flex-shrink-0 text-primary" />
                            <div>
                                <p className="font-semibold">3,400+ Local community hubs worldwide</p>
                            </div>
                        </div>
                    </div>
                </div>
                <SustainabilityChart />
            </div>
        </section>

        {/* Join the Movement */}
        <section className="bg-secondary py-24 md:py-32">
            <div className="container text-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                 <div className="flex justify-center -space-x-2 mb-6">
                    <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/1/100" alt="Avatar of a user" />
                        <AvatarFallback>U1</AvatarFallback>
                    </Avatar>
                     <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/2/100" alt="Avatar of a user" />
                        <AvatarFallback>U2</AvatarFallback>
                    </Avatar>
                     <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/3/100" alt="Avatar of a user" />
                        <AvatarFallback>U3</AvatarFallback>
                    </Avatar>
                     <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/4/100" alt="Avatar of a user" />
                        <AvatarFallback>U4</AvatarFallback>
                    </Avatar>
                </div>
                <h2 className="font-headline text-4xl font-bold">Join the Movement</h2>
                <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">Become part of a community that’s making a measurable difference for our planet.</p>
                <Button asChild size="lg" className="mt-8">
                    <Link href="/login" className="flex items-center gap-2">
                        Start Your Journey <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
