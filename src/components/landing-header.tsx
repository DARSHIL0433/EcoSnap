'use client';

import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { ThemeToggle } from './theme-toggle';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <span className="font-headline text-2xl font-bold text-foreground">
        EcoSnap
      </span>
    </Link>
  );
}

export function LandingHeader() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-lg">
      <div className="container flex h-20 items-center">
        <Logo />
        <nav className="mx-auto hidden items-center space-x-6 text-sm font-medium md:flex">
          <Link href="/#impact" className="text-muted-foreground hover:text-foreground">Impact Stories</Link>
          <Link href="/#mission" className="text-muted-foreground hover:text-foreground">Our Mission</Link>
          <Link href="/leaderboard" className="text-muted-foreground hover:text-foreground">Leaderboard</Link>
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          {isUserLoading ? null : user ? (
            <Button asChild>
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          ) : (
            <Button asChild>
              <Link href="/login">Join the Movement</Link>
            </Button>
          )}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
