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

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <div className="rounded-2xl bg-card p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
    <p className="font-headline text-4xl font-bold text-foreground">{value}</p>
    <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
  </div>
);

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
        <section className="container py-24 text-center md:py-32 lg:py-40">
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-muted-foreground">The Collective Power of Change</p>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <h1 className="font-headline text-5xl font-bold !leading-tight md:text-7xl lg:text-8xl">
                    Small Snaps. <br /> Global Impact.
                </h1>
            </div>
            <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <p className="mx-auto mt-6 max-w-[700px] text-lg text-muted-foreground">
                    We're more than an app. We're a global community of 450,000+
                    conscious consumers redirecting billions of dollars toward sustainable
                    brands.
                </p>
            </div>
            <div className="mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-8">
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
                  <StatCard value="1.2M" label="Products Scanned" />
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                  <StatCard value="45K" label="Tons of CO2 Saved" />
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
                  <StatCard value="$14M" label="Green Shifted" />
                </div>
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                  <StatCard value="124" label="Countries Active" />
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
