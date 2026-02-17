'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export function SampleResult() {
  const bottleImage = PlaceHolderImages.find((p) => p.id === 'product-bottle');
  return (
    <motion.section 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.2 }}
      className="py-24 bg-secondary/30"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={fadeIn}>
            <h2 className="font-headline text-4xl font-bold">See the impact before you buy.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              EcoSnap breaks down complex data into a simple score, so you can make confident, conscious decisions in seconds.
            </p>
            <Link href="/dashboard" className="button-glow mt-6">
                <span className="button-glow-text">Scan Product</span>
                <span className="button-glow-hover-content" />
            </Link>
          </motion.div>
          <motion.div variants={fadeIn}>
            <Card className="border-white/10 bg-background/50">
              <CardHeader>
                  <div className="flex items-center gap-4">
                      {bottleImage && (
                          <Image src={bottleImage.imageUrl} width={80} height={80} alt="Plastic Water Bottle" className="rounded-lg bg-white/10 p-2" data-ai-hint={bottleImage.imageHint} />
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
                      <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Key Issues:</h4>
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
                      <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Better Alternatives:</h4>
                      <div className="flex items-center justify-between rounded-lg bg-primary/10 border border-primary/20 p-3">
                          <div className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-primary" />
                              <p className="font-semibold">Stainless Steel Bottle</p>
                          </div>
                          <span className="font-bold text-primary">Score: 89</span>
                      </div>
                       <div className="flex items-center justify-between rounded-lg bg-primary/10 border border-primary/20 p-3">
                          <div className="flex items-center gap-3">
                              <CheckCircle className="h-5 w-5 text-primary" />
                              <p className="font-semibold">Glass Bottle</p>
                          </div>
                          <span className="font-bold text-primary">Score: 84</span>
                      </div>
                  </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
