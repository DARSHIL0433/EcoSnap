'use client';

import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { Leaf } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { ThemeToggle } from './theme-toggle';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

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

const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name[0];
};


export function LandingHeader() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent py-3">
      <div className="container flex h-16 items-center justify-between rounded-full bg-background/80 px-4 shadow-lg backdrop-blur-lg sm:px-6">
        <div className="w-1/3">
          <Logo />
        </div>
        <nav className="hidden items-center justify-center space-x-8 rounded-full bg-background/70 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground shadow-inner md:flex">
          <NavLink href="/dashboard">Scan</NavLink>
          <NavLink href="/search">Search</NavLink>
          <NavLink href="/assistant">Assistant</NavLink>
          <NavLink href="/leaderboard">Leaderboard</NavLink>
        </nav>
        <div className="flex w-1/3 items-center justify-end gap-4">
          <ThemeToggle />
          {isUserLoading ? (
             <Skeleton className="h-9 w-9 rounded-full" />
          ) : user ? (
            <Link href="/profile">
              <Avatar className="h-9 w-9 border-2 border-transparent transition-colors hover:border-primary">
                <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? 'user'} />
                <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
              </Avatar>
            </Link>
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
