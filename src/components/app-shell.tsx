import { MainSidebar } from '@/components/main-sidebar';
import React from 'react';
import { Footer } from './footer';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <MainSidebar />
      <main className="flex-1 pt-24">{children}</main>
      <Footer />
    </div>
  );
}
