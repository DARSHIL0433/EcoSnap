'use client';

import { Scan, Search, Bot, Trophy } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect } from 'react';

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

const FeatureCard = ({ feature, index }: { feature: (typeof features)[0], index: number }) => {
  
  useEffect(() => {
    const card = document.getElementById(`feature-card-${index}`);
    if (card) {
      card.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
      });
    }
  }, [index]);

  return (
    <Link href={feature.href} id={`feature-card-${index}`} className="feature-card opacity-0 animate-fade-in-up" style={{ animationDelay: `${0.1 * (index + 1)}s` }}>
        <div className="text-primary mb-4">{feature.icon}</div>
        <h3 className="font-headline text-xl font-bold">{feature.title}</h3>
        <p className="mt-2 text-muted-foreground">{feature.description}</p>
    </Link>
  );
};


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
            <FeatureCard feature={feature} key={index} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
