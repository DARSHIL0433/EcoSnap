'use client';

import { Scan, Search, Bot, Trophy } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

// Define the feature data here
const features = [
  {
    icon: Scan,
    title: 'Scan Products',
    href: '/dashboard',
    theme: 'green',
  },
  {
    icon: Search,
    title: 'Smart Search',
    href: '/search',
    theme: 'blue',
  },
  {
    icon: Bot,
    title: 'AI Assistant',
    href: '/assistant',
    theme: 'purple',
  },
  {
    icon: Trophy,
    title: 'Leaderboard',
    href: '/leaderboard',
    theme: 'yellow',
  },
];

const themes = {
    green: {
        '--bg-color': 'hsl(var(--primary))',
        '--bg-color-light': 'hsl(var(--primary) / 0.2)',
        '--text-color-hover': 'hsl(var(--primary-foreground))',
        '--box-shadow-color': 'hsl(var(--primary) / 0.4)',
    },
    blue: {
        '--bg-color': 'hsl(210, 90%, 60%)',
        '--bg-color-light': 'hsl(210, 90%, 80%)',
        '--text-color-hover': '#fff',
        '--box-shadow-color': 'rgba(59, 130, 246, 0.4)',
    },
    purple: {
        '--bg-color': 'hsl(262, 82%, 60%)',
        '--bg-color-light': 'hsl(262, 82%, 80%)',
        '--text-color-hover': '#fff',
        '--box-shadow-color': 'rgba(139, 92, 246, 0.4)',
    },
    yellow: {
        '--bg-color': 'hsl(48, 96%, 56%)',
        '--bg-color-light': 'hsl(48, 96%, 76%)',
        '--text-color-hover': '#4c5656',
        '--box-shadow-color': 'rgba(250, 204, 21, 0.4)',
    }
}

const FeatureCard = ({ feature }: { feature: (typeof features)[0] }) => {
  const Icon = feature.icon;

  return (
    <Link
      href={feature.href}
      className={cn(
          "group w-[220px] h-[321px] bg-card rounded-tr-lg overflow-hidden flex flex-col justify-center items-center relative shadow-lg transition-all duration-300 ease-out no-underline",
          "hover:-translate-y-1 hover:scale-105 active:scale-100",
          "hover:shadow-[0_24px_36px_rgba(0,0,0,0.11),_0_24px_46px_var(--box-shadow-color)]",
          "active:shadow-[0_15px_24px_rgba(0,0,0,0.11),_0_15px_24px_var(--box-shadow-color)]"
      )}
      style={themes[feature.theme as keyof typeof themes] as React.CSSProperties}
    >
        <div className="absolute w-[118px] h-[118px] rounded-full bg-[var(--bg-color)] top-[70px] left-[50px] z-0 transition-transform duration-300 ease-out group-hover:scale-[4]" />
        <div className="w-[136px] h-[136px] rounded-full bg-card border-2 border-[var(--bg-color)] flex justify-center items-center relative z-[1] transition-all duration-300 ease-out group-hover:border-[var(--bg-color-light)] group-hover:bg-[var(--bg-color)]">
            <div className="content-[''] w-[118px] h-[118px] block absolute bg-[var(--bg-color)] rounded-full top-[7px] left-[7px] transition-opacity duration-300 ease-out group-hover:bg-[var(--bg-color-light)]" />
            <Icon className="h-14 w-14 z-10 text-[var(--bg-color)] group-hover:text-[var(--text-color-hover)] transition-colors duration-300 ease-out" />
        </div>
        <p className="text-lg font-bold text-muted-foreground mt-[30px] z-10 transition-colors duration-300 ease-out group-hover:text-[var(--text-color-hover)]">
            {feature.title}
        </p>
    </Link>
  );
};


const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export function Features() {
  return (
    <motion.section 
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ staggerChildren: 0.1 }}
      className="py-24"
    >
      <div className="container">
        <motion.div variants={fadeIn} className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold">Core Features</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A suite of powerful tools to guide your eco-friendly journey.
          </p>
        </motion.div>
        <div className="mt-16 flex flex-wrap justify-center gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeIn}
            >
              <FeatureCard feature={feature} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
