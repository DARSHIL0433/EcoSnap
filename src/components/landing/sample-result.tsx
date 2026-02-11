'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function SampleResult() {
  const bottleImage = PlaceHolderImages.find((p) => p.id === 'product-bottle');
  return (
    <section className="py-24 bg-secondary">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-headline text-4xl font-bold">See the impact before you buy.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              EcoSnap breaks down complex data into a simple score, so you can make confident, conscious decisions in seconds.
            </p>
            <Button asChild className="mt-6" size="lg">
                <Link href="/dashboard">Scan Your First Product</Link>
            </Button>
          </div>
          <Card className="glass-card opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <CardHeader>
                <div className="flex items-center gap-4">
                    {bottleImage && (
                        <Image src={bottleImage.imageUrl} width={80} height={80} alt="Plastic Water Bottle" className="rounded-lg" data-ai-hint={bottleImage.imageHint} />
                    )}
                    <div>
                        <CardTitle className="font-headline text-2xl">Plastic Water Bottle</CardTitle>
                        <CardDescription>Generic Brand</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <div className="flex items-baseline justify-between mb-2">
                        <h3 className="text-lg font-semibold">Eco Score</h3>
                        <span className="font-headline text-4xl font-bold text-orange-400">
                            42<span className="text-xl text-muted-foreground">/100</span>
                        </span>
                    </div>
                    <Progress value={42} indicatorClassName="bg-orange-400" />
                </div>
                <div className='space-y-3'>
                    <h4 className="font-semibold">Key Issues:</h4>
                    <div className="flex items-start gap-2 text-sm">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <p><span className="font-semibold">Single-use Plastic:</span> Contributes to landfill waste and ocean pollution.</p>
                    </div>
                    <div className="flex items-start gap-2 text-sm">
                        <XCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                        <p><span className="font-semibold">High Carbon Footprint:</span> Production and transportation are energy-intensive.</p>
                    </div>
                </div>
                 <div className='space-y-3'>
                    <h4 className="font-semibold">Better Alternatives:</h4>
                    <div className="flex items-center justify-between rounded-lg bg-primary/10 p-3">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-400" />
                            <p className="font-semibold">Stainless Steel Bottle</p>
                        </div>
                        <span className="font-bold text-green-400">Score: 89</span>
                    </div>
                     <div className="flex items-center justify-between rounded-lg bg-primary/10 p-3">
                        <div className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-400" />
                            <p className="font-semibold">Glass Bottle</p>
                        </div>
                        <span className="font-bold text-green-400">Score: 84</span>
                    </div>
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
