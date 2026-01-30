'use client';
import { cn } from '@/lib/utils';
import { Leaf } from 'lucide-react';
import React from 'react';

interface RevealLoaderProps {
  isLoaded: boolean;
}

export const RevealLoader: React.FC<RevealLoaderProps> = ({ isLoaded }) => {
  return (
    <div
      className={cn(
        'fixed inset-0 z-[100]',
        isLoaded ? 'pointer-events-none' : 'pointer-events-auto'
      )}
      data-loaded={isLoaded}
    >
      <div className="reveal-loader-panel reveal-loader-panel-1 bg-background" />
      <div className="reveal-loader-panel reveal-loader-panel-2 bg-background" />

      <div className="reveal-loader-logo-container">
        <Leaf className="h-12 w-12 text-primary" />
        <span className="font-headline text-5xl font-bold text-foreground">
          EcoSnap
        </span>
      </div>
    </div>
  );
};
