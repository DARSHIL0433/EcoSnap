'use client';
import { cn } from '@/lib/utils';
import { Leaf } from 'lucide-react';
import React from 'react';

interface RevealLoaderProps {
  isLoaded: boolean;
}

export const RevealLoader: React.FC<RevealLoaderProps> = ({ isLoaded }) => {
  const logoText = "EcoSnap";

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
        <Leaf className="h-12 w-12 text-primary opacity-0 animate-fade-in-up" style={{ animationDelay: '0.3s' }} />
        <div className="font-headline text-5xl font-bold text-foreground flex overflow-hidden">
          {logoText.split('').map((char, index) => (
            <span
              key={index}
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.4 + index * 0.08}s` }}
            >
              {char}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
