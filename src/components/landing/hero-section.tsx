'use client';
import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useRouter } from 'next/navigation';
import AnimatedButton from '@/components/ui/animated-button';

export function HeroSection() {
    const heroBg = PlaceHolderImages.find(p => p.id === 'hero-background');
    const router = useRouter();

    return (
        <section className="relative w-full overflow-hidden hero-bg">
            {heroBg && (
                <Image
                    src={heroBg.imageUrl}
                    alt={heroBg.description}
                    fill
                    className="object-cover z-[-1]"
                    data-ai-hint={heroBg.imageHint}
                    priority
                />
            )}
            <div className="absolute inset-0 bg-black/50 z-0" />
            <div className="relative z-10 container text-center flex flex-col items-center min-h-[80vh] md:min-h-[calc(100vh-80px)] justify-center py-24">
                <div className="opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <h1 className="font-headline text-5xl font-black text-white md:text-7xl lg:text-8xl !leading-tight">
                        Small Snaps.
                        <br />
                        <span className="text-primary">Global Impact.</span>
                    </h1>
                    <p className="mx-auto mt-6 max-w-2xl text-lg text-neutral-200">
                        Empowering you to make sustainable choices, one scan at a time. Get instant eco-scores and discover greener alternatives with a single snap.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link href="/dashboard" className="button-glow">
                            <span className="button-glow-text">Start Scanning</span>
                            <span className="button-glow-hover-content" />
                        </Link>
                        <AnimatedButton
                            className="bg-transparent border border-white text-white hover:bg-white/10 text-base h-12 px-8"
                            onClick={() => router.push('/search')}
                        >
                            Try Smart Search
                        </AnimatedButton>
                    </div>
                     <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-neutral-300">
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
