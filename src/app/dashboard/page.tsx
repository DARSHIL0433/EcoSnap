import React from 'react';
import ScanView from './components/scan-view';

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          EcoScan AI
        </h1>
        <p className="text-muted-foreground">
          Scan a product to get its eco-impact analysis and discover greener
          alternatives.
        </p>
      </div>
      <div className="mt-8">
        <ScanView />
      </div>
    </div>
  );
}
