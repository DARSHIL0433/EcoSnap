'use client';

import { Scan, Search, Bot, Trophy } from 'lucide-react';
import Link from 'next/link';

// Define the feature data here
const features = [
  {
    icon: Scan,
    title: 'Scan Products',
    description: 'Instantly analyze any item with your camera.',
    href: '/dashboard',
  },
  {
    icon: Search,
    title: 'Smart Search',
    description: 'Find detailed sustainability insights on products.',
    href: '/search',
  },
  {
    icon: Bot,
    title: 'AI Assistant',
    description: 'Ask our AI anything about sustainable living.',
    href: '/assistant',
  },
  {
    icon: Trophy,
    title: 'Leaderboard',
    description: 'Earn eco-points and compete with others.',
    href: '/leaderboard',
  },
];

const FeatureCard = ({ feature }: { feature: (typeof features)[0] }) => {
  const Icon = feature.icon;

  return (
    <Link
      href={feature.href}
      className="group relative block h-[265px] w-[190px] cursor-pointer overflow-hidden rounded-lg bg-white shadow-md transition-all duration-100 active:scale-95"
    >
      {/* Inner shadow overlay */}
      <div className="pointer-events-none absolute inset-0 z-10 h-full w-full shadow-[inset_0px_0px_25px_5px_rgba(255,255,255,0.5)]"></div>

      {/* "Explore" banner */}
      <div className="absolute -bottom-1/2 left-0 z-20 h-[60px] w-full bg-neutral-800 pl-4 uppercase leading-[50px] text-white transition-all duration-200 ease-in group-hover:bottom-0 group-active:h-[65px]">
        Explore
      </div>

      {/* Icon container */}
      <div className="absolute left-1/2 top-1/2 z-0 h-auto w-24 -translate-x-1/2 -translate-y-1/2 animate-shoes-float transition-all duration-500 ease-in group-hover:w-40 group-hover:-translate-x-1/4 group-hover:-translate-y-1/2 group-hover:rotate-15 group-hover:animate-none">
        <Icon className="h-full w-full text-amber-700 drop-shadow-lg" />
      </div>

      {/* Text container */}
      <div className="absolute top-[15%] -left-[80%] z-10 text-neutral-800 transition-all duration-300 ease-in group-hover:left-[5%]">
        <span className="text-xl font-bold">{feature.title}</span>
        <p className="max-w-[150px] text-sm text-neutral-600">
          {feature.description}
        </p>
      </div>
    </Link>
  );
};

export function Features() {
  return (
    <section className="py-24">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold">Core Features</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A suite of powerful tools to guide your eco-friendly journey.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
            >
              <FeatureCard feature={feature} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
