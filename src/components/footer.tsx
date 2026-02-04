import Link from 'next/link';
import { Leaf } from 'lucide-react';

const Logo = () => (
    <Link href="/" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-background/80 shadow-inner">
            <Leaf className="h-5 w-5 text-primary" />
        </div>
      <span className="font-headline text-xl font-bold text-foreground">
        EcoSnap
      </span>
    </Link>
);

export const Footer = () => (
    <footer className="border-t border-border bg-secondary">
      <div className="container grid grid-cols-1 gap-8 py-16 md:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">
            Harnessing collective intelligence to drive environmental transparency and global sustainable growth.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-3">
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Product</h4>
            <nav className="flex flex-col gap-2">
              <Link href="/dashboard" className="text-sm hover:underline">Scan</Link>
              <Link href="/search" className="text-sm hover:underline">Search</Link>
              <Link href="/leaderboard" className="text-sm hover:underline">Leaderboard</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Community</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#" className="text-sm hover:underline">Impact Stories</Link>
              <Link href="#" className="text-sm hover:underline">Ambassador Program</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Get Involved</h4>
            <nav className="flex flex-col gap-2">
                <Link href="/login" className="text-sm hover:underline">Join the Movement</Link>
                <Link href="/#mission" className="text-sm hover:underline">Our Mission</Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="border-t border-border py-4">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground text-center sm:text-left">&copy; {new Date().getFullYear()} EcoSnap Global Impact Collective</p>
            <div className="flex gap-4">
                {/* Social links can go here */}
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">MADE BY DARSHIL DESAI</p>
        </div>
      </div>
    </footer>
);
