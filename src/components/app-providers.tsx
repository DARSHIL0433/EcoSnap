'use client';

import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/components/theme-provider';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { Toaster } from '@/components/ui/toaster';
import { RevealLoader } from '@/components/ui/reveal-loader';

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // We use a timeout to ensure the animation is visible.
    // In a real app, this could be tied to data fetching.
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 1200); // Duration of the splash screen

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <RevealLoader isLoaded={isLoaded} />
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <FirebaseClientProvider>{children}</FirebaseClientProvider>
        <Toaster />
      </ThemeProvider>
    </>
  );
}
