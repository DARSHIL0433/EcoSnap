'use client';

import {
  useCollection,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Medal, Shield, Star, Trophy, Zap } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface LeaderboardEntry {
  userId: string;
  username: string;
  points: number;
  totalScans: number;
  avatar: string;
}

const RankIndicator = ({ rank }: { rank: number }) => {
  const rankClass = cn(
    "flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg",
    {
      'bg-yellow-400 text-yellow-900 border-2 border-yellow-300': rank === 1,
      'bg-slate-400 text-slate-900 border-2 border-slate-300': rank === 2,
      'bg-amber-600 text-amber-100 border-2 border-amber-500': rank === 3,
      'bg-secondary text-secondary-foreground': rank > 3,
    }
  );

  const icon = rank === 1 ? <Trophy /> : rank === 2 ? <Medal /> : rank === 3 ? <Star /> : rank;

  return <div className={rankClass}>{icon}</div>;
};

export default function LeaderboardPage() {
  const firestore = useFirestore();

  const leaderboardQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'leaderboard'), orderBy('points', 'desc'));
  }, [firestore]);

  const { data: leaderboardData, isLoading } =
    useCollection<LeaderboardEntry>(leaderboardQuery);

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 opacity-0 animate-fade-in-up">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground">
          Leaderboard
        </h1>
        <p className="text-lg text-muted-foreground">
          See who's making the biggest impact.
        </p>
      </div>
      <div className="mt-8 space-y-4 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        {isLoading &&
          Array.from({ length: 5 }).map((_, i) => (
            <Card key={i} className="glass-card p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-5 w-32" />
                </div>
                <Skeleton className="h-6 w-24" />
              </div>
            </Card>
          ))}
        {leaderboardData &&
          leaderboardData.map((item, index) => (
            <Card key={item.userId} className={cn("glass-card p-4 transition-all duration-300", {
                'border-2 border-yellow-400/50 shadow-lg shadow-yellow-400/10': index === 0
            })}>
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <div className="flex items-center gap-4">
                  <RankIndicator rank={index + 1} />
                  <Avatar className="h-12 w-12 border-2 border-primary/50">
                    <AvatarImage src={item.avatar} />
                    <AvatarFallback>
                      {item.username.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-bold text-lg text-foreground">{item.username}</p>
                  </div>
                </div>
                <div className='flex items-center gap-4 sm:gap-6 text-right'>
                    <div className='flex items-center gap-2'>
                        <Zap className='text-primary h-5 w-5' />
                        <span className="font-bold text-lg sm:text-xl">{item.points.toLocaleString()}</span>
                    </div>
                    <div className='flex items-center gap-2 text-muted-foreground'>
                        <Shield className="h-5 w-5"/>
                        <span className="font-mono text-sm sm:text-base">{item.totalScans}</span>
                    </div>
                </div>
              </div>
            </Card>
          ))}
      </div>
    </div>
  );
}
