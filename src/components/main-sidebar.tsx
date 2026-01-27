'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LayoutDashboard,
  Leaf,
  LogOut,
  Search,
  Trophy,
  User as UserIcon,
} from 'lucide-react';
import { Separator } from './ui/separator';
import { useAuth, useUser } from '@/firebase';
import { Skeleton } from './ui/skeleton';
import { ThemeToggle } from './theme-toggle';

const menuItems = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    href: '/search',
    label: 'Search',
    icon: Search,
  },
  {
    href: '/leaderboard',
    label: 'Leaderboard',
    icon: Trophy,
  },
];

export function MainSidebar() {
  const pathname = usePathname();
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const handleSignOut = () => {
    auth.signOut();
    router.push('/');
  };

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name[0];
  }

  return (
    <Sidebar collapsible="icon" variant="floating" side="left" className="border-r-0">
      <SidebarHeader className="h-20 justify-center">
        <Link href="/" className="flex items-center gap-2">
          <Leaf className="size-8 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground group-data-[collapsible=icon]:hidden">
            EcoSnap
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label }}
                className="justify-center md:justify-start"
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="flex-col items-center gap-2 p-2">
        <ThemeToggle />
        <Separator className="bg-border" />
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith('/profile')}
                  tooltip={{ children: 'Profile' }}
                  className="justify-center"
                >
                  <Link href="/profile">
                    {isUserLoading ? <Skeleton className="h-8 w-8 rounded-full" /> : (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user?.photoURL ?? undefined} />
                        <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
                      </Avatar>
                    )}
                    <div className="flex flex-col truncate group-data-[collapsible=icon]:hidden text-left">
                        <span className="font-medium text-sm">{user?.isAnonymous ? 'Guest User' : user?.displayName || 'Eco Warrior'}</span>
                        <span className="text-xs text-muted-foreground">
                            Profile
                        </span>
                    </div>
                  </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
             <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Logout' }} onClick={handleSignOut} className="justify-center md:justify-start">
                    <LogOut />
                    <span>Logout</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
