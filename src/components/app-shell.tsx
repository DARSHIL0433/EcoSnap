import { MainSidebar } from '@/components/main-sidebar';
import React from 'react';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <MainSidebar />
      <main className="flex-1">{children}</main>
    </div>
  );
}
