
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, Globe, MessageSquare, TrendingUp, Users } from 'lucide-react';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing-header';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import React from 'react';
import { SustainabilityChart } from '@/components/sustainability-chart';

const Logo = () => (
    <Link href="/" className="flex items-center gap-2">
      <span className="font-headline text-2xl font-bold text-foreground">
        EcoSnap
      </span>
    </Link>
);


const Footer = () => (
    <footer className="border-t border-border bg-secondary">
      <div className="container grid grid-cols-1 gap-8 py-16 md:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Harnessing collective intelligence to drive environmental transparency and global sustainable growth.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-3">
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Product</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/dashboard" className="text-sm hover:underline">Scan</Link>
              <Link href="/search" className="text-sm hover:underline">Search</Link>
              <Link href="/leaderboard" className="text-sm hover:underline">Leaderboard</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Community</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#" className="text-sm hover:underline">Impact Stories</Link>
              <Link href="#" className="text-sm hover:underline">Ambassador Program</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Get Involved</h4>
            <nav className="flex flex-col gap-2">
                <Link href="/login" className="text-sm hover:underline">Join the Movement</Link>
                <Link href="/#mission" className="text-sm hover:underline">Our Mission</Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground text-center sm:text-left">&copy; {new Date().getFullYear()} EcoSnap Global Impact Collective</p>
            <div className="flex gap-4">
                {/* Social links can go here */}
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">MADE BY DARSHIL DESAI</p>
        </div>
      </div>
    </footer>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <div className="rounded-2xl bg-card p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
    <p className="font-headline text-4xl font-bold text-foreground">{value}</p>
    <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
  </div>
);

const testimonials = [
    {
        quote: "EcoSnap changed my grocery routine. I've reduced my household plastic waste by 40% just by choosing the right alternatives.",
        name: "Elena R.",
        location: "Stockholm, SE",
    },
    {
        quote: "The community data helped me convince our local cafe to switch to compostable lids. The power of collective data is real.",
        name: "Marcus T.",
        location: "Austin, TX",
    },
    {
        quote: "Seeing the live impact stats made me feel like I'm part of something bigger. Every scan contributes to the bigger picture.",
        name: "Sana K.",
        location: "Berlin, DE",
    },
    {
        quote: "I never realized how much my choice of shampoo mattered for the environment until I used EcoSnap. Mind-blowing data.",
        name: "David L.",
        location: "Sydney, AU",
    }
];

const TestimonialCard = ({ quote, name, location }: { quote: string; name: string; location: string; }) => (
    <Card className="h-full border bg-card p-8 shadow-sm">
        <CardContent className="relative flex h-full flex-col justify-between p-0">
            <MessageSquare className="absolute -top-2 -left-2 h-8 w-8 text-secondary" strokeWidth={1} />
            <blockquote className="text-base text-foreground z-10">
                “{quote}”
            </blockquote>
            <div className="mt-6">
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">{location}</p>
            </div>
        </CardContent>
    </Card>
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

        {/* Impact Stories */}
        <section id="impact" className="bg-secondary py-24 md:py-32">
            <div className="container opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <h2 className="text-center font-headline text-4xl font-bold">Impact Stories</h2>
                <p className="mb-12 text-center text-lg text-muted-foreground">Real stories from our community members around the world.</p>
                
                <Carousel opts={{ loop: true, align: 'start' }} className="mx-auto max-w-6xl">
                    <CarouselContent className="-ml-4">
                        {testimonials.map((testimonial, index) => (
                            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                                <TestimonialCard {...testimonial} />
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="mt-8 flex justify-center gap-4">
                        <CarouselPrevious className="static -translate-x-0" />
                        <CarouselNext className="static -translate-x-0" />
                    </div>
                </Carousel>
            </div>
        </section>
        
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
                        <AvatarImage src="https://picsum.photos/seed/1/100" />
                        <AvatarFallback>U1</AvatarFallback>
                    </Avatar>
                     <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/2/100" />
                        <AvatarFallback>U2</AvatarFallback>
                    </Avatar>
                     <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/3/100" />
                        <AvatarFallback>U3</AvatarFallback>
                    </Avatar>
                     <Avatar className="h-16 w-16 border-2 border-secondary">
                        <AvatarImage src="https://picsum.photos/seed/4/100" />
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
