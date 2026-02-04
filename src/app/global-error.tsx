'use client';

import { Button } from '@/components/ui/button';
import { Leaf } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-background text-center p-4">
            <div className="flex items-center gap-2">
                <Leaf className="h-12 w-12 text-destructive" />
                <h1 className="font-headline text-4xl font-bold">EcoSnap</h1>
            </div>
            <h2 className="mt-8 font-headline text-5xl font-bold">Oops! A critical error occurred.</h2>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
                The application encountered a problem and cannot continue. Please try reloading the page. If the problem persists, contact support.
            </p>
            <Button onClick={() => reset()} className="mt-8">
                Reload Page
            </Button>
        </div>
      </body>
    </html>
  );
}
