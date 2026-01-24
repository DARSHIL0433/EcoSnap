'use client';

import { useMemo } from 'react';
import {
  useCollection,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Medal } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

interface LeaderboardEntry {
  userId: string;
  username: string;
  points: number;
  totalScans: number;
  avatar: string;
}

const getRankIcon = (rank: number) => {
  if (rank === 1) return <Medal className="text-yellow-500" />;
  if (rank === 2) return <Medal className="text-slate-400" />;
  if (rank === 3) return <Medal className="text-amber-700" />;
  return <span className="text-muted-foreground">{rank}</span>;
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
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Leaderboard
        </h1>
        <p className="text-muted-foreground">
          See who's making the biggest impact.
        </p>
      </div>
      <div className="mt-8">
        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16 text-center">Rank</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead className="text-right">Points</TableHead>
                  <TableHead className="text-right">Total Scans</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading &&
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell>
                        <Skeleton className="h-6 w-6 rounded-full mx-auto" />
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Skeleton className="h-10 w-10 rounded-full" />
                          <Skeleton className="h-4 w-24" />
                        </div>
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-12 ml-auto" />
                      </TableCell>
                      <TableCell>
                        <Skeleton className="h-4 w-8 ml-auto" />
                      </TableCell>
                    </TableRow>
                  ))}
                {leaderboardData &&
                  leaderboardData.map((item, index) => (
                    <TableRow key={item.userId}>
                      <TableCell className="text-center font-bold">
                        <div className="flex items-center justify-center">
                          {getRankIcon(index + 1)}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={item.avatar} />
                            <AvatarFallback>
                              {item.username.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="font-medium">{item.username}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {item.points.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right font-mono">
                        {item.totalScans}
                      </TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
