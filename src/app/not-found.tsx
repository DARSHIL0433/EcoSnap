'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { AppShell } from '@/components/app-shell';
import { Frown } from 'lucide-react';

export default function NotFound() {
  return (
    <AppShell>
      <div className="container mx-auto flex h-[70vh] flex-col items-center justify-center text-center">
        <Frown className="h-24 w-24 text-muted-foreground" />
        <h1 className="mt-8 font-headline text-5xl font-bold">404 - Page Not Found</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">Return to Homepage</Link>
        </Button>
      </div>
    </AppShell>
  );
}
