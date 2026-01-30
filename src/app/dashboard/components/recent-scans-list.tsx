'use client';

import React from 'react';
import { useCollection, useFirestore, useUser, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { GlassWater, ShoppingBag, Milk, Leaf, ChevronRight, Package } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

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
    if (name.includes('water') || name.includes('soda') || name.includes('juice') || name.includes('bottle')) return <GlassWater className="size-5 text-muted-foreground" />;
    if (name.includes('tote') || name.includes('bag')) return <ShoppingBag className="size-5 text-muted-foreground" />;
    if (name.includes('milk') || name.includes('yogurt')) return <Milk className="size-5 text-muted-foreground" />;
    if (name.includes('snack') || name.includes('processed')) return <Package className="size-5 text-muted-foreground" />;
    if (name.includes('organic') || name.includes('plant')) return <Leaf className="size-5 text-muted-foreground" />;
    return <Package className="size-5 text-muted-foreground" />;
};

const getGradeFromScore = (score: number): { grade: string; color: string } => {
    if (score >= 90) return { grade: 'A+ GRADE', color: 'text-green-500' };
    if (score >= 80) return { grade: 'B GRADE', color: 'text-yellow-500' };
    if (score >= 70) return { grade: 'C GRADE', color: 'text-orange-500' };
    if (score >= 60) return { grade: 'D GRADE', color: 'text-red-500' };
    return { grade: 'F GRADE', color: 'text-red-600' };
}

const GradeBadge = ({ score }: { score: number }) => {
    const { grade, color } = getGradeFromScore(score);
    return (
      <span className={cn('text-sm font-bold', color)}>
        {grade}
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
    <div className="w-full max-w-xl mx-auto mt-16">
        <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Recent Insights</h3>
            <Link href="/profile" className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
                VIEW HISTORY <ChevronRight className="size-4" />
            </Link>
        </div>
        <Card className="p-4 bg-white shadow-sm">
            <CardContent className="p-0">
                <div className="space-y-4">
                    {isLoading && Array.from({ length: 3 }).map((_, i) => (
                        <div key={i}>
                            <div className="flex items-center gap-4 p-2">
                                <Skeleton className="h-10 w-10 rounded-lg" />
                                <div className="flex-1 space-y-2">
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-3 w-1/2" />
                                </div>
                                <Skeleton className="h-6 w-24 rounded-md" />
                            </div>
                            {i < 2 && <Separator />}
                        </div>
                    ))}
                    {scans && scans.map((scan, index) => (
                        <React.Fragment key={scan.id}>
                            <div className="flex items-center gap-4 p-2">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                                    {getProductIcon(scan.productName)}
                                </div>
                                <div className="flex-1">
                                    <p className="font-semibold text-foreground">{scan.productName}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {scan.packagingType && `${scan.packagingType} • `}
                                        {formatDistanceToNow(scan.scannedAt.toDate(), { addSuffix: true })}
                                    </p>
                                </div>
                                <GradeBadge score={scan.ecoScore} />
                            </div>
                            {index < scans.length - 1 && <Separator />}
                        </React.Fragment>
                    ))}
                    {scans && scans.length === 0 && !isLoading && (
                        <div className="text-center text-muted-foreground p-8">
                            <p>Your recent insights will appear here.</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
