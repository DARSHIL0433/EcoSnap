'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from 'framer-motion';

const leaderboardData = [
    {
        username: 'Aanya',
        points: 1240,
        avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-1')?.imageUrl || '',
    },
    {
        username: 'Rohan',
        points: 1110,
        avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-2')?.imageUrl || '',
    },
    {
        username: 'Meera',
        points: 980,
        avatar: PlaceHolderImages.find(p => p.id === 'user-avatar-3')?.imageUrl || '',
    }
];

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export function LeaderboardPromo() {
  return (
    <motion.section 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.2 }}
      className="py-24 bg-secondary/30"
    >
      <div className="container text-center">
        <motion.div variants={fadeIn} className="max-w-2xl mx-auto">
            <h2 className="font-headline text-4xl font-bold">Compete. Improve. Make an impact.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Join thousands of users making a difference. Earn points for sustainable choices and climb the leaderboard.
            </p>
        </motion.div>
        <motion.div 
            variants={fadeIn}
            className="mt-12 max-w-lg mx-auto space-y-4"
        >
            {leaderboardData.map((item, index) => (
                <Card key={item.username} className="p-4 bg-background/50 border-white/10">
                    <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-8 h-8 rounded-full font-bold text-lg bg-card text-card-foreground">
                            {index + 1}
                        </div>
                        <Avatar className="h-12 w-12 border-2 border-primary/50">
                            <AvatarImage src={item.avatar} />
                            <AvatarFallback>{item.username.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <p className="font-bold text-lg text-foreground flex-1 text-left">{item.username}</p>
                        <div className='flex items-center gap-2'>
                            <Zap className='text-primary h-5 w-5' />
                            <span className="font-bold text-lg">{item.points.toLocaleString()}</span>
                        </div>
                    </div>
                </Card>
            ))}
        </motion.div>
        <motion.div variants={fadeIn} className="mt-12">
            <Link href="/leaderboard" className="button-glow">
                <span className="button-glow-text">View Leaderboard</span>
                <span className="button-glow-hover-content" />
            </Link>
        </motion.div>
      </div>
    </motion.section>
  );
}
