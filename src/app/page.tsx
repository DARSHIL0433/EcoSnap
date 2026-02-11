'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Users, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing-header';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import React from 'react';
import { Footer } from '@/components/footer';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import { ImpactStories } from '@/components/impact-stories';

const ChartSkeleton = () => (
    <div className="w-[300px] h-[300px] bg-secondary rounded-3xl">
      <div className="w-full h-full flex items-center justify-center">
        <Skeleton className="h-[250px] w-[250px]" />
      </div>
    </div>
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

        <ImpactStories />
        
        {/* Global Sustainability Graph */}
        <section id="mission" className="container py-24 md:py-32">
            <div className="grid items-center justify-center gap-12 md:grid-cols-2 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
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
                <div className="flex justify-center">
                  <SustainabilityChart />
                </div>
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
                <Link href="/login" className="mt-8 inline-block">
                    <button className="cssbuttons-io-button">
                        Start Your Journey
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
        </section>
      </main>
      <Footer />
    </div>
  );
}
