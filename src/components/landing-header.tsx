'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Leaf className="h-7 w-7 text-primary" />
      <span className="font-headline text-2xl font-bold text-primary">
        EcoSnap
      </span>
    </Link>
  );
}

export function LandingHeader() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-4">
          <nav className="flex items-center space-x-2">
            {isUserLoading ? null : user ? (
              <>
                <Button asChild variant="ghost" onClick={() => auth.signOut()}>
                  <Link href="/">Logout</Link>
                </Button>
                <Button asChild>
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/dashboard">Get Started</Link>
                </Button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
