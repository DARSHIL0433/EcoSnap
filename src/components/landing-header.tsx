'use client';

import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { Leaf } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/80 shadow-inner">
        <Leaf className="h-6 w-6 text-primary" />
      </div>
      <span className="hidden font-headline text-2xl font-bold text-foreground sm:block">
        EcoSnap
      </span>
    </Link>
  );
}

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link
        href={href}
        className="transition-colors hover:text-foreground"
    >
        {children}
    </Link>
);


export function LandingHeader() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent py-3">
      <div className="container flex h-16 items-center justify-between rounded-full border bg-background/80 px-4 shadow-lg backdrop-blur-lg sm:px-6">
        <div className="w-1/3">
          <Logo />
        </div>
        <nav className="hidden w-1/3 items-center justify-center space-x-8 rounded-full bg-background/70 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground shadow-inner md:flex">
          <NavLink href="/leaderboard">Community</NavLink>
          <NavLink href="/#impact">Impact</NavLink>
          <NavLink href="/#mission">Mission</NavLink>
        </nav>
        <div className="flex w-1/3 items-center justify-end">
          {isUserLoading ? (
             <Skeleton className="h-9 w-36 rounded-full" />
          ) : user ? (
            <Button asChild size="sm" className="rounded-full">
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
          ) : (
            <Button asChild variant="outline" size="sm" className="rounded-full uppercase tracking-widest text-xs">
              <Link href="/login">Join Movement</Link>
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
