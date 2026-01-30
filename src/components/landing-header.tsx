'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { Leaf, Menu } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { ThemeToggle } from './theme-toggle';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';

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

const navItems = [
    { href: '/dashboard', label: 'Scan' },
    { href: '/search', label: 'Search' },
    { href: '/assistant', label: 'Assistant' },
    { href: '/leaderboard', label: 'Leaderboard' },
];

const NavLink = ({ href, children, isActive }: { href: string; children: React.ReactNode; isActive?: boolean }) => (
    <Link
        href={href}
        className={cn("transition-colors", isActive ? "text-foreground" : "hover:text-foreground")}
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
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full bg-transparent py-3">
      <div className="container flex h-16 items-center justify-between rounded-full bg-background/80 px-4 shadow-lg backdrop-blur-lg sm:px-6">
        <div className="flex items-center justify-start md:w-1/3">
          <Logo />
        </div>
        <nav className="hidden items-center justify-center space-x-8 rounded-full bg-background/70 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground shadow-inner md:flex">
          {navItems.map((item) => (
              <NavLink key={item.href} href={item.href} isActive={pathname.startsWith(item.href)}>
                {item.label}
              </NavLink>
          ))}
        </nav>
        <div className="flex w-1/3 items-center justify-end gap-2 md:gap-4">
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
            <Button asChild variant="outline" size="sm" className="hidden sm:flex rounded-full uppercase tracking-widest text-xs">
              <Link href="/login">Join Movement</Link>
            </Button>
          )}
           <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[80%]">
                <SheetHeader className="sr-only">
                    <SheetTitle>Menu</SheetTitle>
                    <SheetDescription>Mobile navigation menu</SheetDescription>
                </SheetHeader>
                <div className="flex flex-col gap-6 py-8">
                    {navItems.map(item => (
                        <SheetClose asChild key={item.href}>
                            <Link href={item.href} className="text-xl font-medium hover:text-primary">
                                {item.label}
                            </Link>
                        </SheetClose>
                    ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
