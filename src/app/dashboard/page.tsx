import React from 'react';
import ScanView from './components/scan-view';
import { RecentScansList } from './components/recent-scans-list';
import { ProTipsCard } from './components/pro-tips-card';

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 opacity-0 animate-fade-in-up">
        <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground">
          Scan Product
        </h1>
        <p className="text-lg text-muted-foreground max-w-lg">
          Point your camera at a barcode to reveal its eco-footprint.
        </p>
      </div>
      <div
        className="mt-8 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        <ScanView />
      </div>
      <div
        className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-8 opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.4s' }}
      >
        <RecentScansList />
        <ProTipsCard />
      </div>
    </div>
  );
}
