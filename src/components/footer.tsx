import Link from 'next/link';

const Logo = () => (
    <Link href="/" className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-transparent">
          <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <defs>
                  <linearGradient id="leafGradFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{stopColor:'hsl(var(--primary))', stopOpacity:1}} />
                      <stop offset="100%" style={{stopColor:'#3A7D34', stopOpacity:1}} />
                  </linearGradient>
              </defs>
              <path fill="hsl(var(--primary))" d="M1.5 7C1.5 5.067 3.067 3.5 5 3.5H7.5L9 2H15L16.5 3.5H19C20.933 3.5 22.5 5.067 22.5 7V17C22.5 18.933 20.933 20.5 19 20.5H5C3.067 20.5 1.5 18.933 1.5 17V7Z"/>
              <circle cx="12.5" cy="12.5" r="5" fill="#87CEEB" stroke="white" strokeWidth="0.5"/>
              <path d="M9.5 14L11.5 12L13.5 13.5L15.5 11.5L17.5 14V15.5H9.5V14Z" fill="#2E8B57" />
              <path d="M9.5 15.5H17.5V17.5H9.5V15.5Z" fill="#4169E1" />
              <circle cx="15" cy="10.5" r="0.8" fill="#FFD700"/>
              <path d="M9 13C2 10 3 21 9 20C13 18 12 11 9 13Z" fill="url(#leafGradFooter)" transform="translate(-2, -2) scale(1.1)"/>
          </svg>
        </div>
        <span className="font-headline text-2xl font-bold">EcoSnap</span>
    </Link>
);

export const Footer = () => (
    <footer className="border-t border-white/10 bg-background">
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
              <Link href="/dashboard" className="text-sm hover:underline text-foreground/80 hover:text-white">Scan</Link>
              <Link href="/search" className="text-sm hover:underline text-foreground/80 hover:text-white">Search</Link>
              <Link href="/leaderboard" className="text-sm hover:underline text-foreground/80 hover:text-white">Leaderboard</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Community</h4>
            <nav className="flex flex-col gap-2">
              <Link href="#" className="text-sm hover:underline text-foreground/80 hover:text-white">Impact Stories</Link>
              <Link href="#" className="text-sm hover:underline text-foreground/80 hover:text-white">Ambassador Program</Link>
            </nav>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold uppercase tracking-wider text-muted-foreground">Get Involved</h4>
            <nav className="flex flex-col gap-2">
                <Link href="/login" className="text-sm hover:underline text-foreground/80 hover:text-white">Join the Movement</Link>
                <Link href="/#mission" className="text-sm hover:underline text-foreground/80 hover:text-white">Our Mission</Link>
            </nav>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4">
        <div className="container flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-xs text-muted-foreground text-center sm:text-left">&copy; {new Date().getFullYear()} EcoSnap Global Impact Collective</p>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">MADE BY DARSHIL DESAI</p>
        </div>
      </div>
    </footer>
);
