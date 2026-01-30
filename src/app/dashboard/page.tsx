import React from 'react';
import ScanView from './components/scan-view';

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="space-y-2 opacity-0 animate-fade-in-up text-center">
        <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground">
          Scan Product
        </h1>
        <p className="text-lg text-muted-foreground">
          Point your camera to analyze sustainability
        </p>
      </div>
      <div className="mt-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <ScanView />
      </div>
    </div>
  );
}
