
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Sparkles, Leaf, CheckCircle2, Search } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const floatingAnimation = {
  initial: { y: 0 },
  animate: {
    y: [-10, 10, -10],
    transition: {
      duration: 6,
      repeat: Infinity,
      ease: "easeInOut"
    }
  }
};

const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={`rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl shadow-2xl ${className}`}>
    {children}
  </div>
);

const highlights = [
  "AI-powered insights",
  "Instant eco score",
  "No signup required"
];

export function HeroSection() {
  const heroBg = PlaceHolderImages.find(p => p.id === 'hero-background');
  
  const avatars = [
    'https://picsum.photos/seed/user1/40/40',
    'https://picsum.photos/seed/user2/40/40',
    'https://picsum.photos/seed/user3/40/40',
    'https://picsum.photos/seed/user4/40/40',
  ];

  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center pt-20">
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-0">
        {heroBg && (
          <Image
            src={heroBg.imageUrl}
            alt={heroBg.description}
            fill
            className="object-cover"
            data-ai-hint={heroBg.imageHint}
            priority
          />
        )}
        {/* Dark Overlay for contrast */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="h-3 w-3" />
              Revolutionizing Sustainable Shopping
            </div>
            
            <h1 className="font-headline text-6xl font-black text-white md:text-7xl lg:text-8xl leading-[1.1] tracking-tight">
              Small Snaps.
              <br />
              Global <span className="text-primary">Impact.</span>
            </h1>
            
            <p className="mt-8 text-xl text-neutral-300 leading-relaxed max-w-xl">
              Empowering you to make sustainable choices, one scan at a time. Get instant eco-scores and discover greener alternatives with a single snap.
            </p>
            
            <div className="mt-10 flex flex-wrap gap-4 items-center">
              <Link 
                href="/dashboard" 
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-4 text-lg font-bold text-white transition-all hover:scale-105 active:scale-95 shadow-[0_0_20px_rgba(147,51,234,0.3)]"
              >
                Start Scanning <ChevronRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link 
                href="/search" 
                className="group inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 py-4 text-lg font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <Search className="h-5 w-5" />
                Try Smart Search
              </Link>
            </div>

            {/* Highlights List */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {highlights.map((text, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-medium text-neutral-400">
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                  {text}
                </div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {avatars.map((src, i) => (
                  <Avatar key={i} className="h-10 w-10 border-2 border-background shadow-lg">
                    <AvatarImage src={src} />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                ))}
              </div>
              <p className="text-sm font-medium text-neutral-400">
                <span className="text-white font-bold">500+</span> Eco Warriors Making a Difference
              </p>
            </div>
          </motion.div>

          {/* Right Visual Content */}
          <div className="relative hidden lg:flex justify-center items-center h-[600px]">
            
            {/* Central Decorative Glow */}
            <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-br from-primary/20 via-blue-500/10 to-purple-500/20 blur-[80px] animate-pulse" />
            
            {/* 3D-like Decorative Sphere */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              className="absolute w-72 h-72 rounded-full border border-white/10 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-sm shadow-inner"
            />

            {/* Floating Card: Eco Score */}
            <motion.div
              variants={floatingAnimation}
              initial="initial"
              animate="animate"
              className="absolute -top-10 right-0 z-20"
            >
              <Card className="w-56 border-green-500/30">
                <div className="flex items-center gap-2 mb-3">
                  <div className="p-2 rounded-lg bg-green-500/20">
                    <Leaf className="h-5 w-5 text-green-400" />
                  </div>
                  <span className="text-sm font-bold text-neutral-300">Eco Analysis</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <p className="text-2xl font-black text-white">Excellent</p>
                  <span className="text-green-400 font-bold">92/100</span>
                </div>
                <p className="text-xs text-neutral-500 mt-1 mb-3">Recyclable Packaging</p>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map(i => <div key={i} className="h-1.5 flex-1 rounded-full bg-green-400" />)}
                </div>
              </Card>
            </motion.div>

            {/* Floating Card: AI Suggestion */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                x: [0, 5, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute top-20 -left-10 z-20"
            >
              <Card className="flex items-center gap-3 px-4 py-3 border-pink-500/30">
                <div className="p-1.5 rounded-md bg-pink-500/20">
                  <Sparkles className="h-4 w-4 text-pink-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">AI Insight Ready</p>
                  <p className="text-[10px] text-neutral-500 mt-1">Carbon footprint calculated</p>
                </div>
              </Card>
            </motion.div>

            {/* Floating Card: AI Assistant Chat */}
            <motion.div
              animate={{ 
                y: [0, 20, 0],
                x: [0, -10, 0]
              }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-10 -right-4 z-20"
            >
              <Card className="w-80 border-purple-500/30">
                <div className="flex items-start gap-3">
                  <Avatar className="h-8 w-8 border border-white/10 shrink-0">
                    <AvatarImage src="https://picsum.photos/seed/user5/40/40" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1.5">
                    <p className="text-[11px] text-neutral-300 font-medium">Is this detergent plastic-free?</p>
                    <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                      <Sparkles className="h-3 w-3 text-purple-400 shrink-0" />
                      <p className="text-[10px] text-neutral-400 leading-tight">
                        <span className="text-white font-bold">EcoSnap AI:</span> Yes! It uses cardboard packaging. Score: 9.2
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
