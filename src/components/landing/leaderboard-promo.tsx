'use client';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Trophy, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';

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

export function LeaderboardPromo() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container text-center">
        <div className="max-w-2xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="font-headline text-4xl font-bold">Compete. Improve. Make an impact.</h2>
            <p className="mt-4 text-lg text-muted-foreground">
                Join thousands of users making a difference. Earn points for sustainable choices and climb the leaderboard.
            </p>
        </div>
        <div className="mt-12 max-w-lg mx-auto space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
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
        </div>
        <div className="mt-12 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link href="/leaderboard" className="button-glow">
                <span className="button-glow-text">View Leaderboard</span>
                <span className="button-glow-hover-content" />
            </Link>
        </div>
      </div>
    </section>
  );
}
