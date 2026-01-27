import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Leaf, Recycle, ScanLine, Search, Trophy, Package, ShieldCheck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing-header';
import { cn } from '@/lib/utils';
import React from 'react';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Leaf className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold text-foreground">
        EcoSnap
      </span>
    </Link>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container flex flex-col items-center justify-center gap-4 py-8 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built to help you make sustainable choices.
          </p>
        </div>
      </div>
    </footer>
  );
}

function FloatingIcon({ icon: Icon, className, style }: { icon: React.ElementType, className?: string, style?: React.CSSProperties }) {
    return (
        <div className={cn("absolute rounded-full glass-card p-3 animate-fade-in", className)} style={style}>
            <Icon className="h-6 w-6 text-primary" />
        </div>
    )
}

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');
  const howItWorksImage = PlaceHolderImages.find((img) => img.id === 'how-it-works');

  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden">
          <div className="container relative z-10 flex min-h-[calc(100vh-5rem)] flex-col items-center justify-center gap-6 text-center">
            
            <FloatingIcon icon={Recycle} className="top-[15%] left-[10%] hidden md:flex animate-float" style={{ animationDelay: '0s' }} />
            <FloatingIcon icon={Leaf} className="top-[20%] right-[12%] hidden md:flex animate-float" style={{ animationDelay: '1s' }} />
            <FloatingIcon icon={Package} className="bottom-[25%] left-[20%] hidden md:flex animate-float" style={{ animationDelay: '2s' }} />
            <FloatingIcon icon={ShieldCheck} className="bottom-[20%] right-[18%] hidden md:flex animate-float" style={{ animationDelay: '3s' }} />

            <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                Snap, Scan, Sustain.
              </h1>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
              <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
                Instantly analyze products for their eco-friendliness. Make
                smarter, greener choices with every purchase.
              </p>
            </div>
            <div className="flex gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <Button asChild size="lg" className="button-glow">
                <Link href="/login">Start Scanning Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          {heroImage && (
            <div className="absolute inset-0 z-0">
                <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover opacity-10 dark:opacity-20"
                data-ai-hint={heroImage.imageHint}
                priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
            </div>
          )}
        </section>

        <section id="features" className="container space-y-12 py-16 md:py-24 lg:py-32">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-4xl md:text-5xl">
              Features
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              EcoSnap is packed with features to empower your sustainable
              shopping journey.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-6 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card className="glass-card text-center">
              <CardHeader className="items-center">
                <div className='p-4 rounded-full bg-primary/10 mb-4'>
                    <ScanLine className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">AI-Powered Scanning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Use your camera or upload an image to get an instant
                  eco-impact analysis of any product.
                </p>
              </CardContent>
            </Card>
            <Card className="glass-card text-center">
              <CardHeader className="items-center">
                <div className='p-4 rounded-full bg-primary/10 mb-4'>
                    <Leaf className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">Green Alternatives</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Discover eco-friendly alternatives for your favorite
                  products, complete with price comparisons.
                </p>
              </CardContent>
            </Card>
            <Card className="glass-card text-center">
              <CardHeader className="items-center">
                <div className='p-4 rounded-full bg-primary/10 mb-4'>
                    <Trophy className="h-10 w-10 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">Earn Rewards</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Gain points for sustainable actions, unlock badges, and
                  climb the leaderboard.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="container py-16 md:py-24 lg:py-32">
          <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-16 md:flex-row">
            <div className="flex-1 space-y-6">
              <h2 className="font-headline text-3xl font-bold sm:text-5xl">How It Works</h2>
              <ul className="space-y-6 text-lg text-muted-foreground">
                <li className="flex items-start gap-4">
                  <CheckCircle className="mt-1 h-8 w-8 flex-shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">1. Scan a Product:</strong> Use your phone's camera or upload a picture.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="mt-1 h-8 w-8 flex-shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">2. Get Insights:</strong> Our AI provides a detailed eco-score and sustainability report.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="mt-1 h-8 w-8 flex-shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">3. Choose Better:</strong> We show you greener, affordable alternatives and where to buy them.
                  </span>
                </li>
              </ul>
                 <Button asChild size="lg" className="button-glow mt-6">
                    <Link href="/login">Get Started Free</Link>
                </Button>
            </div>
            <div className="flex-1">
              {howItWorksImage && <Image
                src={howItWorksImage.imageUrl}
                alt={howItWorksImage.description}
                width={600}
                height={500}
                className="rounded-2xl shadow-2xl shadow-primary/10"
                data-ai-hint={howItWorksImage.imageHint}
              />}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
