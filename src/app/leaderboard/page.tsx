'use client';

import { useState } from 'react';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
  useUser
} from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Trophy, Medal, Award, Search, ArrowRight, Leaf, Droplet } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface LeaderboardEntry {
  userId: string;
  username: string;
  points: number;
  totalScans: number;
  avatar: string;
  // Location is not in the schema, will use placeholder
  location?: string;
}

const PodiumItem = ({ user, rank }: { user: LeaderboardEntry; rank: 1 | 2 | 3 }) => {
  const isFirst = rank === 1;

  const rankIcon = {
    1: <Trophy className="h-6 w-6 fill-yellow-400 text-yellow-500" />,
    2: <Medal className="h-6 w-6 fill-slate-400 text-slate-500" />,
    3: <Award className="h-6 w-6 fill-amber-600 text-amber-700" />,
  };

  const rankColor = {
    1: 'border-yellow-400 shadow-yellow-400/20',
    2: 'border-slate-400',
    3: 'border-amber-600',
  };

  return (
    <div className={cn(
        "flex flex-col items-center gap-2 text-center",
        isFirst ? "relative -top-8" : "mt-8"
    )}>
      {rankIcon[rank]}
      <div className="relative">
        <Avatar className={cn(
            "h-24 w-24 border-4",
            isFirst ? "h-32 w-32" : "h-24 w-24",
            rankColor[rank]
        )}>
          <AvatarImage src={user.avatar} alt={user.username} />
          <AvatarFallback>{user.username.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className={cn(
            "absolute -bottom-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold",
            isFirst ? "h-10 w-10 text-base" : "h-8 w-8 text-sm",
            rank === 1 && "bg-yellow-400 text-yellow-900",
            rank === 2 && "bg-slate-400 text-slate-900",
            rank === 3 && "bg-amber-600 text-amber-100",
        )}>
            {rank}
        </div>
      </div>
      <h3 className="mt-2 text-xl font-bold">{user.username}</h3>
      <p className="text-sm text-muted-foreground">{user.location || "Eco City"}</p>
      <p className="text-2xl font-bold text-primary">{user.points.toLocaleString()} pts</p>
      {isFirst && <Badge>GOD LEGEND</Badge>}
    </div>
  );
};

const Badge = ({ children }: { children: React.ReactNode }) => (
    <div className="mt-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
        {children}
    </div>
);


export default function LeaderboardPage() {
  const firestore = useFirestore();
  const { user: currentUser } = useUser();
  const [searchQuery, setSearchQuery] = useState('');

  const leaderboardQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    // We fetch more items to ensure we have enough for display even if the current user is in the top 3
    return query(collection(firestore, 'leaderboard'), orderBy('points', 'desc'), limit(50));
  }, [firestore]);

  const { data: leaderboardData, isLoading } =
    useCollection<LeaderboardEntry>(leaderboardQuery);

  const topThree = leaderboardData ? leaderboardData.slice(0, 3) : [];
  const restOfLeaderboard = leaderboardData ? leaderboardData.slice(3) : [];

  const filteredLeaderboard = restOfLeaderboard.filter(user =>
    user.username.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentUserStanding = leaderboardData?.find(u => u.userId === currentUser?.uid);
  const currentUserRank = leaderboardData?.findIndex(u => u.userId === currentUser?.uid);

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      {/* Header Section */}
      <div className="relative text-center py-12 md:py-20 rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent -z-10" />
        <Badge>Global Rankings</Badge>
        <h1 className="mt-4 font-headline text-4xl md:text-6xl font-bold tracking-tight text-foreground">
          Global <span className="text-primary">Eco-Warrior</span> Leaderboard
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Join the elite ranks of climate-conscious shoppers. Every point earned is a step towards a healthier planet.
        </p>

        {/* Podium Section */}
        <div className="mt-12">
            {isLoading ? (
                <div className="flex justify-center items-end gap-4 md:gap-8 h-64">
                    <Skeleton className="w-24 h-40 rounded-t-lg" />
                    <Skeleton className="w-32 h-48 rounded-t-lg" />
                    <Skeleton className="w-24 h-40 rounded-t-lg" />
                </div>
            ) : topThree.length >= 3 ? (
                <div className="flex justify-center items-end gap-4 md:gap-8">
                    <PodiumItem user={topThree[1]} rank={2} />
                    <PodiumItem user={topThree[0]} rank={1} />
                    <PodiumItem user={topThree[2]} rank={3} />
                </div>
            ) : (
                <div className="h-64 flex items-center justify-center text-muted-foreground">Not enough warriors for a podium.</div>
            )}
        </div>
      </div>

      {/* Main Leaderboard List */}
      <div className="max-w-4xl mx-auto mt-12 space-y-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between">
            <Tabs defaultValue="weekly" className="w-full md:w-auto">
                <TabsList>
                    <TabsTrigger value="daily">Daily</TabsTrigger>
                    <TabsTrigger value="weekly">Weekly</TabsTrigger>
                    <TabsTrigger value="all-time">All-Time</TabsTrigger>
                </TabsList>
            </Tabs>
            <div className="relative w-full md:max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="Search eco-warriors..." 
                    className="pl-10 h-11"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
        </div>

        {currentUserStanding && currentUserRank !== undefined && (
            <Card className="bg-primary/10 border-primary/20">
                <CardContent className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20 text-primary font-bold text-lg">{currentUserRank + 1}</div>
                        <Avatar className="h-12 w-12 border-2 border-primary">
                            <AvatarImage src={currentUserStanding.avatar} />
                            <AvatarFallback>{currentUserStanding.username.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="text-xs text-primary font-bold uppercase">Your Standing</p>
                            <p className="text-lg font-bold">{currentUserStanding.username}</p>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground font-bold uppercase">Total Points</p>
                        <p className="text-2xl font-bold text-primary">{currentUserStanding.points.toLocaleString()}</p>
                    </div>
                </CardContent>
            </Card>
        )}
        
        {/* Table */}
        <div className="space-y-2">
            <div className="hidden md:grid grid-cols-[50px_1fr_1fr_1fr_1fr] gap-4 px-4 py-2 text-xs font-bold uppercase text-muted-foreground">
                <span>Rank</span>
                <span>Warrior</span>
                <span className="text-center">Location</span>
                <span className="text-center">Swaps</span>
                <span className="text-right">Points</span>
            </div>

            {isLoading && Array.from({length: 5}).map((_, i) => (
                <Card key={i} className="p-4"><Skeleton className="h-12 w-full" /></Card>
            ))}

            {filteredLeaderboard.map((item, index) => (
                <Card key={item.userId} className="p-3 transition-all duration-300 hover:bg-secondary/50 hover:border-primary/20">
                    <div className="grid grid-cols-2 md:grid-cols-[50px_1fr_1fr_1fr_1fr] items-center gap-4">
                        <div className="flex items-center justify-center font-bold text-lg text-muted-foreground">{index + 4}</div>
                        <div className="flex items-center gap-3">
                            <Avatar className="h-10 w-10">
                                <AvatarImage src={item.avatar} />
                                <AvatarFallback>{item.username.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <p className="font-bold text-base text-foreground truncate">{item.username}</p>
                        </div>
                        <p className="hidden md:block text-sm text-muted-foreground text-center">{item.location || "Eco City"}</p>
                        <p className="hidden md:block text-sm text-muted-foreground text-center">{item.totalScans} Swaps</p>
                        <p className="font-bold text-lg text-primary text-right">{item.points.toLocaleString()}</p>
                        
                        {/* Mobile view details */}
                        <div className="md:hidden col-span-2 flex justify-between text-sm text-muted-foreground -mt-2 px-1">
                             <span>{item.location || "Eco City"}</span>
                             <span>{item.totalScans} Swaps</span>
                        </div>
                    </div>
                </Card>
            ))}
        </div>
        <div className="text-center">
            <Button variant="link" className="text-primary font-bold">Load More Eco-Warriors <ArrowRight className="ml-2 h-4 w-4"/></Button>
        </div>
      </div>

       {/* Unlock Status Section */}
       <div className="max-w-5xl mx-auto mt-24 py-16 text-center md:text-left">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-4">
                    <h2 className="font-headline text-3xl font-bold">Unlock Exclusive Status</h2>
                    <p className="text-lg text-muted-foreground">Every eco-conscious choice moves you up the ladder. Earn unique badges that showcase your commitment to the planet and unlock special partner rewards.</p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Card className="flex-1 bg-secondary/50 p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                                    <Leaf className="h-6 w-6 text-green-400"/>
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground">Carbon Conqueror</h4>
                                    <p className="text-xs text-muted-foreground">SAVED 100KG CO2</p>
                                </div>
                            </div>
                        </Card>
                         <Card className="flex-1 bg-secondary/50 p-4">
                            <div className="flex items-center gap-3">
                                 <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                                    <Droplet className="h-6 w-6 text-blue-400"/>
                                </div>
                                <div>
                                    <h4 className="font-bold text-foreground">Water Warden</h4>
                                    <p className="text-xs text-muted-foreground">50 SUSTAINABLE SWAPS</p>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>
                <Card className="bg-gradient-to-br from-primary/30 to-primary/10 p-8 rounded-2xl">
                    <div className="flex flex-col items-center justify-center text-center">
                        <Leaf className="h-24 w-24 text-primary/80" />
                        <h3 className="mt-4 font-headline text-3xl font-bold">Green Lifestyle</h3>
                        <p className="text-muted-foreground">Join 2.4 Million Eco-Warriors</p>
                        <p className="mt-2 font-semibold">Together, we can make a difference.</p>
                    </div>
                </Card>
            </div>
       </div>

    </div>
  );
}
