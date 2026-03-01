'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth, useUser } from '@/firebase';
import { Button } from './ui/button';
import { Menu, ArrowRight, LogOut, User as UserIcon } from 'lucide-react';
import { Skeleton } from './ui/skeleton';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { ThemeToggle } from './theme-toggle';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { SpotlightNavbar } from './spotlight-navbar';

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-transparent">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="leafGradHeader" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                style={{ stopColor: 'hsl(var(--primary))', stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: '#3A7D34', stopOpacity: 1 }}
              />
            </linearGradient>
          </defs>
          <path
            fill="hsl(var(--primary))"
            d="M1.5 7C1.5 5.067 3.067 3.5 5 3.5H7.5L9 2H15L16.5 3.5H19C20.933 3.5 22.5 5.067 22.5 7V17C22.5 18.933 20.933 20.5 19 20.5H5C3.067 20.5 1.5 18.933 1.5 17V7Z"
          />
          <circle
            cx="12.5"
            cy="12.5"
            r="5"
            fill="#87CEEB"
            stroke="white"
            strokeWidth="0.5"
          />
          <path
            d="M9.5 14L11.5 12L13.5 13.5L15.5 11.5L17.5 14V15.5H9.5V14Z"
            fill="#2E8B57"
          />
          <path
            d="M9.5 15.5H17.5V17.5H9.5V15.5Z"
            fill="#4169E1"
          />
          <circle cx="15" cy="10.5" r="0.8" fill="#FFD700" />
          <path
            d="M9 13C2 10 3 21 9 20C13 18 12 11 9 13Z"
            fill="url(#leafGradHeader)"
            transform="translate(-2, -2) scale(1.1)"
          />
        </svg>
      </div>
      <span className="font-headline text-2xl font-bold text-foreground">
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
  const router = useRouter();
  const auth = useAuth();

  const activeIndex = navItems.findIndex((item) => pathname.startsWith(item.href));

  const handleSignOut = () => {
    auth.signOut();
    router.push('/');
  };

  return (
    <header className="fixed top-0 z-50 w-full bg-background/80 backdrop-blur-md border-b border-border pt-4">
      <div className="container flex h-16 items-center justify-between">
        <div className="md:w-1/4">
          <Logo />
        </div>

        <div className="hidden md:flex justify-center md:w-2/4">
          <SpotlightNavbar
            items={navItems}
            defaultActiveIndex={activeIndex === -1 ? undefined : activeIndex}
            onItemClick={(item) => router.push(item.href)}
          />
        </div>

        <div className="flex items-center justify-end md:w-1/4 gap-2">
          <ThemeToggle />
          
          {isUserLoading ? (
            <Skeleton className="h-9 w-9 rounded-full" />
          ) : user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-9 w-9 rounded-full"
                >
                  <Avatar className="h-9 w-9 border-2 border-transparent transition-colors hover:border-primary">
                    <AvatarImage
                      src={user.photoURL ?? undefined}
                      alt={user.displayName ?? 'user'}
                    />
                    <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user.isAnonymous ? 'Guest User' : user.displayName}
                    </p>
                    {!user.isAnonymous && user.email && (
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    )}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/profile">
                    <UserIcon className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link href="/login" className="join-button hidden sm:inline-flex">
              Join Movement <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          )}

          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-foreground"
                >
                  <Menu />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[80%]">
                <SheetHeader className="sr-only">
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription>Mobile navigation menu</SheetDescription>
                </SheetHeader>
                <div className="flex h-full flex-col">
                  <div className="flex flex-1 flex-col gap-6 py-8">
                    {navItems.map((item) => (
                      <SheetClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="text-xl font-medium hover:text-primary"
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    ))}
                  </div>
                  <div className="py-6 flex flex-col gap-4">
                    <div className="flex items-center justify-between px-2">
                      <span className="text-sm font-medium">Theme</span>
                      <ThemeToggle />
                    </div>
                    {user ? (
                      <SheetClose asChild>
                        <Link href="/profile" className="flex items-center gap-4 p-2 rounded-lg hover:bg-accent">
                          <Avatar className="h-12 w-12 border-2 border-primary">
                            <AvatarImage
                              src={user.photoURL ?? undefined}
                              alt={user.displayName ?? 'user'}
                            />
                            <AvatarFallback>
                              {getInitials(user.displayName)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{user.displayName}</p>
                            {user.email && (
                              <p className="text-sm text-muted-foreground">
                                {user.email}
                              </p>
                            )}
                          </div>
                        </Link>
                      </SheetClose>
                    ) : (
                      <SheetClose asChild>
                        <Link href="/login" className="join-button w-full">
                          Join Movement <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </SheetClose>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
