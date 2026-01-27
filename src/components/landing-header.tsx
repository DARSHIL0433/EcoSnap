'use client';

import Link from 'next/link';
import { Leaf } from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { ThemeToggle } from './theme-toggle';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Leaf className="h-8 w-8 text-primary" />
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
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/50 backdrop-blur-lg">
      <div className="container flex h-20 items-center">
        <Logo />
        <div className="flex flex-1 items-center justify-end space-x-2 md:space-x-4">
          <nav className="flex items-center space-x-2">
            {isUserLoading ? null : user ? (
              <>
                <Button asChild variant="ghost" className='hidden sm:flex' onClick={() => auth.signOut()}>
                  <Link href="/">Logout</Link>
                </Button>
                <Button asChild className='button-glow'>
                  <Link href="/dashboard">Go to Dashboard</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild variant="ghost" className='hidden sm:flex'>
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild className='button-glow'>
                  <Link href="/login">Get Started</Link>
                </Button>
              </>
            )}
            <ThemeToggle />
          </nav>
        </div>
      </div>
    </header>
  );
}
