'use client'; // Error components must be Client Components

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AppShell } from '@/components/app-shell';
import { AlertTriangle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <AppShell>
        <div className="container mx-auto flex h-[70vh] flex-col items-center justify-center text-center">
            <AlertTriangle className="h-24 w-24 text-destructive" />
            <h1 className="mt-8 font-headline text-5xl font-bold">Something went wrong!</h1>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
                We're sorry, but an unexpected error occurred. You can try to reload the page.
            </p>
            <Button onClick={() => reset()} className="mt-8">
                Try Again
            </Button>
        </div>
    </AppShell>
  );
}
