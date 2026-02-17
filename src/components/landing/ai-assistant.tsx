'use client';

import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export function AiAssistant() {
  const userAvatar = PlaceHolderImages.find((p) => p.id === 'user-avatar-generic');
  return (
    <motion.section 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.2 }}
      className="py-24"
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeIn} className="p-8 rounded-2xl bg-secondary/30">
                <div className="space-y-6">
                    {/* User message */}
                    <div className='flex items-start gap-4 justify-end'>
                        <div className='max-w-md rounded-2xl p-4 bg-primary text-primary-foreground'>
                            <p className="text-sm font-medium">"Is this shampoo eco-friendly?"</p>
                        </div>
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={userAvatar?.imageUrl} />
                            <AvatarFallback>U</AvatarFallback>
                        </Avatar>
                    </div>
                    {/* AI message */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className='flex items-start gap-4 justify-start'>
                        <Avatar className="h-9 w-9 border-2 border-primary">
                            <AvatarFallback>
                                <Sparkles />
                            </AvatarFallback>
                        </Avatar>
                        <div className='max-w-md rounded-2xl p-4 bg-card border border-border'>
                            <p className="text-sm text-muted-foreground">"This product contains microplastics. Here are better alternatives with higher eco scores to consider."</p>
                        </div>
                    </motion.div>
                </div>
            </motion.div>
            <motion.div variants={fadeIn}>
                <h2 className="font-headline text-4xl font-bold">Your personal sustainability guide.</h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Have questions about recycling, ingredients, or sustainable living? Our AI assistant has the answers.
                </p>
                <Link href="/assistant" className="button-glow mt-6">
                    <span className="button-glow-text">Ask EcoSnap AI</span>
                    <span className="button-glow-hover-content" />
                </Link>
            </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
