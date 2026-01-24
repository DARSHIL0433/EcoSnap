import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { CheckCircle, Leaf, ScanLine, Search, Trophy } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Leaf className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold text-primary">
        EcoSnap
      </span>
    </Link>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            <Button asChild variant="ghost">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard">Get Started</Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t">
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

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'landing-hero');
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <section className="relative">
          <div className="container relative z-10 flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 text-center">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Snap, Scan, Sustain.
            </h1>
            <p className="max-w-[700px] text-lg text-muted-foreground sm:text-xl">
              Instantly analyze products for their eco-friendliness. Make
              smarter, greener choices with every purchase.
            </p>
            <div className="flex gap-4">
              <Button asChild size="lg">
                <Link href="/dashboard">Start Scanning Now</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
          <div className="absolute inset-0 z-0 bg-gradient-to-t from-background/80 via-background/50 to-transparent" />
        </section>

        <section id="features" className="container space-y-6 py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-headline text-3xl font-bold leading-[1.1] sm:text-3xl md:text-5xl">
              Features
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              EcoSnap is packed with features to empower your sustainable
              shopping journey.
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <ScanLine className="mb-4 h-10 w-10 text-primary" />
                <CardTitle className="font-headline">AI-Powered Scanning</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Use your camera or upload an image to get an instant
                  eco-impact analysis of any product.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <Leaf className="mb-4 h-10 w-10 text-primary" />
                <CardTitle className="font-headline">Green Alternatives</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Discover eco-friendly alternatives for your favorite
                  products, complete with price comparisons.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <Trophy className="mb-4 h-10 w-10 text-primary" />
                <CardTitle className="font-headline">Earn Rewards</CardTitle>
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

        <section className="container py-8 md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-5xl flex-col-reverse items-center justify-between gap-12 md:flex-row">
            <div className="flex-1 space-y-6">
              <h2 className="font-headline text-3xl font-bold sm:text-4xl">How It Works</h2>
              <ul className="space-y-4 text-lg text-muted-foreground">
                <li className="flex items-start gap-4">
                  <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">1. Scan a Product:</strong> Use your phone's camera or upload a picture.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">2. Get Insights:</strong> Our AI provides a detailed eco-score and sustainability report.
                  </span>
                </li>
                <li className="flex items-start gap-4">
                  <CheckCircle className="mt-1 h-6 w-6 flex-shrink-0 text-primary" />
                  <span>
                    <strong className="text-foreground">3. Choose Better:</strong> We show you greener, affordable alternatives and where to buy them.
                  </span>
                </li>
              </ul>
            </div>
            <div className="flex-1">
              <Image
                src="https://picsum.photos/seed/ecosnap-how/600/500"
                alt="Phone scanning a product"
                width={600}
                height={500}
                className="rounded-xl shadow-2xl"
                data-ai-hint="phone scanning product"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
