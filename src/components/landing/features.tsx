'use client';

import { Scan, Search, Bot, Trophy } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const features = [
  {
    icon: <Scan className="h-8 w-8" />,
    title: 'Scan Products',
    description: 'Instantly analyze any item with your camera or barcode scanner.',
    href: '/dashboard',
  },
  {
    icon: <Search className="h-8 w-8" />,
    title: 'Smart Search',
    description: 'Search for any product and get detailed sustainability insights.',
    href: '/search',
  },
  {
    icon: <Bot className="h-8 w-8" />,
    title: 'AI Assistant',
    description: 'Ask our AI anything about sustainable living and products.',
    href: '/assistant',
  },
  {
    icon: <Trophy className="h-8 w-8" />,
    title: 'Leaderboard',
    description: 'Earn eco-points for your sustainable choices and compete.',
    href: '/leaderboard',
  },
];

export function Features() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-headline text-4xl font-bold">Core Features</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A suite of powerful tools to guide your eco-friendly journey.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Link href={feature.href} key={index}>
              <Card className="glass-card h-full text-left transition-all duration-300 hover:-translate-y-2 hover:border-primary/50 opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.2 * (index + 1)}s` }}>
                <CardHeader>
                  <div className="text-primary">{feature.icon}</div>
                </CardHeader>
                <CardContent>
                  <h3 className="font-headline text-xl font-bold">{feature.title}</h3>
                  <p className="mt-2 text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
