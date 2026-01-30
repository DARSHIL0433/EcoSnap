'use client';

import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Card } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { GlassWater, Coffee, Milk, Leaf, ChevronRight, Package } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

// Simplified ScanHistory type for this component
interface ScanHistory {
  id: string;
  productName: string;
  ecoScore: number;
  scannedAt: { toDate: () => Date }; // Firestore timestamp
  packagingType?: string;
}

// Function to get a relevant icon
const getProductIcon = (productName: string) => {
    const name = productName.toLowerCase();
    if (name.includes('water') || name.includes('soda') || name.includes('juice') || name.includes('bottle')) return <GlassWater className="size-6 text-muted-foreground" />;
    if (name.includes('coffee') || name.includes('tea') || name.includes('roast')) return <Coffee className="size-6 text-muted-foreground" />;
    if (name.includes('milk') || name.includes('yogurt')) return <Milk className="size-6 text-muted-foreground" />;
    if (name.includes('organic') || name.includes('plant')) return <Leaf className="size-6 text-muted-foreground" />;
    return <Package className="size-6 text-muted-foreground" />;
};

const ScoreBadge = ({ score }: { score: number }) => {
    const scoreColor =
      score < 40
        ? 'text-destructive'
        : score < 70
        ? 'text-orange-500'
        : 'text-foreground';
  
    return (
      <span className={cn('text-base font-bold', scoreColor)}>
        {score} SCORE
      </span>
    );
};
  

export function RecentScansList() {
  const { user } = useUser();
  const firestore = useFirestore();

  const scanHistoryQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/scanHistory`),
      orderBy('scannedAt', 'desc'),
      limit(3)
    );
  }, [user, firestore]);

  const { data: scans, isLoading } = useCollection<ScanHistory>(scanHistoryQuery);

  return (
    <div className="w-full max-w-3xl mx-auto mt-16">
        <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent Scans</h3>
            <Link href="/profile" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
                View all history
            </Link>
        </div>
        <div className="space-y-3">
            {isLoading && Array.from({ length: 3 }).map((_, i) => (
                <Card key={i} className="p-4 bg-white shadow-sm">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-12 w-12 rounded-lg" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-4 w-4/5" />
                            <Skeleton className="h-3 w-3/5" />
                        </div>
                        <Skeleton className="h-6 w-20 rounded-md" />
                    </div>
                </Card>
            ))}
            {scans && scans.map(scan => (
                <Card key={scan.id} className="p-3 bg-white shadow-sm transition-all hover:shadow-lg hover:-translate-y-0.5">
                    <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                            {getProductIcon(scan.productName)}
                        </div>
                        <div className="flex-1">
                            <p className="font-semibold text-foreground">{scan.productName}</p>
                            <p className="text-sm text-muted-foreground">
                                Scanned {formatDistanceToNow(scan.scannedAt.toDate(), { addSuffix: true })}
                                {scan.packagingType && ` • ${scan.packagingType}`}
                            </p>
                        </div>
                        <ScoreBadge score={scan.ecoScore} />
                        <ChevronRight className="h-5 w-5 text-muted-foreground/50" />
                    </div>
                </Card>
            ))}
             {scans && scans.length === 0 && (
                <Card className="p-8 text-center text-muted-foreground border-2 border-dashed bg-white">
                    <p>Your recent scans will appear here.</p>
                </Card>
             )}
        </div>
    </div>
  );
}
