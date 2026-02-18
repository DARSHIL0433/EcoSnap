'use client';

import React from 'react';
import {
  useCollection,
  useFirestore,
  useUser,
  useMemoFirebase,
} from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ChevronRight, ExternalLink, Package } from 'lucide-react';
import Link from 'next/link';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';

interface ScanHistory {
  id: string;
  productName: string;
  ecoScore: number;
  scannedAt: { toDate: () => Date } | null;
  packagingType?: string;
}

const getProductImage = (productName: string): string => {
  const name = productName.toLowerCase();
  if (name.includes('milk'))
    return 'https://picsum.photos/seed/almondmilk/100/100';
  if (name.includes('soap'))
    return 'https://picsum.photos/seed/biodegradablesoap/100/100';
  return 'https://picsum.photos/seed/defaultproduct/100/100';
};

const getGradeFromScore = (score: number): { grade: string; color: string } => {
  if (score >= 90) return { grade: 'A+ SCORE', color: 'text-green-400' };
  if (score >= 80) return { grade: 'A SCORE', color: 'text-green-500' };
  if (score >= 70) return { grade: 'B SCORE', color: 'text-yellow-500' };
  if (score >= 60) return { grade: 'C SCORE', color: 'text-orange-500' };
  if (score >= 40) return { grade: 'D SCORE', color: 'text-red-500' };
  return { grade: 'F SCORE', color: 'text-red-600' };
};

const GradeBadge = ({ score }: { score: number }) => {
  const { grade, color } = getGradeFromScore(score);
  return <span className={cn('font-bold', color)}>{grade}</span>;
};

export function RecentScansList() {
  const { user } = useUser();
  const firestore = useFirestore();

  const scanHistoryQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, `users/${user.uid}/scanHistory`),
      orderBy('scannedAt', 'desc'),
      limit(2) // As per the new design
    );
  }, [user, firestore]);

  const { data: scans, isLoading } =
    useCollection<ScanHistory>(scanHistoryQuery);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          Recent Items
        </h3>
        <Link
          href="/profile"
          className="text-sm font-semibold text-primary hover:underline flex items-center gap-1"
        >
          See all <ExternalLink className="size-4" />
        </Link>
      </div>
      <div className="space-y-4">
        {isLoading &&
          Array.from({ length: 2 }).map((_, i) => (
            <Card key={i} className="bg-secondary/50 p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-[60px] w-[60px] rounded-lg" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
                <Skeleton className="h-6 w-6 rounded-full" />
              </div>
            </Card>
          ))}
        {scans &&
          scans.map((scan) => (
            <Card key={scan.id} className="bg-secondary/50 p-0 overflow-hidden">
              <Link
                href="#"
                className="flex items-center gap-4 p-4 transition-colors hover:bg-white/5"
              >
                <Image
                  src={getProductImage(scan.productName)}
                  alt={scan.productName}
                  width={60}
                  height={60}
                  className="rounded-lg bg-background"
                />
                <div className="flex-1">
                  <p className="font-semibold text-foreground">
                    {scan.productName}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <GradeBadge score={scan.ecoScore} />
                    <span>•</span>
                    <span>
                      {scan.scannedAt
                        ? formatDistanceToNow(scan.scannedAt.toDate(), {
                            addSuffix: true,
                          })
                        : 'just now'}
                    </span>
                  </div>
                </div>
                <ChevronRight className="size-5 text-muted-foreground" />
              </Link>
            </Card>
          ))}
        {scans && scans.length === 0 && !isLoading && (
          <Card className="bg-secondary/50 p-8 text-center text-muted-foreground">
            <p>Your recent scans will appear here.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
