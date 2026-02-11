'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle } from 'lucide-react';

export function HeroSection() {
    const bottleImage = PlaceHolderImages.find((p) => p.id === 'product-bottle');
    
    return (
        <section className="relative w-full overflow-hidden bg-background">
            <div className="absolute inset-0 hero-background z-0" />
            <div className="relative z-10 container grid lg:grid-cols-2 items-center min-h-[80vh] md:min-h-screen gap-12 py-24">
                {/* Left Column */}
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <h1 className="font-headline text-5xl font-black !leading-tight text-foreground md:text-6xl lg:text-7xl">
                        Small Snaps.
                        <br />
                        <span className="text-primary">Global Impact.</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-[600px] text-lg text-muted-foreground">
                        Empowering you to make sustainable choices, one scan at a time. Get instant eco-scores and discover greener alternatives with a single snap.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link href="/dashboard">
                            <button className="cssbuttons-io-button">
                                Start Scanning
                                <div className="icon">
                                    <svg height="24" width="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h24v24H0z" fill="none"></path><path d="M16.172 11l-5.364-5.364 1.414-1.414L20 12l-7.778 7.778-1.414-1.414L16.172 13H4v-2z" fill="currentColor"></path></svg>
                                </div>
                            </button>
                        </Link>
                        <Button variant="outline" size="lg" asChild>
                            <Link href="/search">
                                Try Smart Search
                            </Link>
                        </Button>
                    </div>
                </div>

                {/* Right Column */}
                <div className="hidden lg:flex justify-center opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    <div className="relative w-full max-w-sm">
                        <div className="absolute -top-8 -left-8 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                        <div className="absolute -bottom-8 -right-8 w-72 h-72 bg-secondary/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                        
                        <div className="relative glass-card p-6 space-y-4">
                             <div className="flex items-center gap-4">
                                {bottleImage && (
                                    <Image src={bottleImage.imageUrl} width={60} height={60} alt="Plastic Water Bottle" className="rounded-lg" data-ai-hint={bottleImage.imageHint} />
                                )}
                                <div>
                                    <h3 className="font-headline text-lg font-bold">Plastic Water Bottle</h3>
                                    <p className="text-sm text-muted-foreground">Generic Brand</p>
                                </div>
                            </div>
                            
                            <div>
                                <div className="flex items-baseline justify-between mb-2">
                                    <h4 className="text-sm font-semibold">Eco Score</h4>
                                    <span className="font-headline text-3xl font-bold text-orange-400">
                                        42<span className="text-lg text-muted-foreground">/100</span>
                                    </span>
                                </div>
                                <Progress value={42} indicatorClassName="bg-orange-400" />
                            </div>

                            <div className='space-y-2 text-xs'>
                                <div className="flex items-start gap-2">
                                    <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                                    <p><span className="font-semibold">Single-use Plastic:</span> Contributes to landfill waste.</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <XCircle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                                    <p><span className="font-semibold">High Carbon Footprint:</span> Energy-intensive production.</p>
                                </div>
                            </div>

                             <div className='space-y-2 text-xs'>
                                <div className="flex items-center justify-between rounded-md bg-primary/10 p-2">
                                    <div className="flex items-center gap-2">
                                        <CheckCircle className="h-4 w-4 text-green-400" />
                                        <p className="font-semibold">Stainless Steel Bottle</p>
                                    </div>
                                    <span className="font-bold text-green-400">Score: 89</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
