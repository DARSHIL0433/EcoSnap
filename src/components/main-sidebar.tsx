'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Leaf,
  LogOut,
  User as UserIcon,
  Menu,
} from 'lucide-react';
import { useAuth, useUser } from '@/firebase';
import { Skeleton } from './ui/skeleton';
import { ThemeToggle } from './theme-toggle';
import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger, SheetClose, SheetHeader, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { Separator } from './ui/separator';

const navItems = [
  { href: '/dashboard', label: 'Scan' },
  { href: '/search', label: 'Search' },
  { href: '/assistant', label: 'Assistant' },
  { href: '/leaderboard', label: 'Leaderboard' },
];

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

const NavLink = ({ href, children, isActive }: { href: string; children: React.ReactNode; isActive: boolean }) => (
    <Link
        href={href}
        className={cn(
            "transition-colors",
            isActive ? "text-foreground" : "hover:text-foreground"
        )}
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

export function MainSidebar() { 
  const pathname = usePathname();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const handleSignOut = () => {
    auth.signOut();
    router.push('/');
  };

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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9 border-2 border-transparent transition-colors hover:border-primary">
                    <AvatarImage src={user.photoURL ?? undefined} alt={user.displayName ?? 'user'} />
                    <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.isAnonymous ? 'Guest User' : user.displayName}</p>
                    {!user.isAnonymous && user.email && <p className="text-xs leading-none text-muted-foreground">{user.email}</p>}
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
            <Button asChild size="sm" className="hidden sm:flex rounded-full uppercase tracking-widest text-xs">
              <Link href="/login">Login</Link>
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
                    {!user && (
                        <>
                        <Separator className="my-4" />
                        <SheetClose asChild>
                             <Button asChild>
                                <Link href="/login">Login / Sign Up</Link>
                             </Button>
                        </SheetClose>
                        </>
                    )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
