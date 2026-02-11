'use client';

import { Button } from '@/components/ui/button';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html>
      <body>
        <div className="flex min-h-screen flex-col items-center justify-center bg-background text-center p-4">
            <div className="flex items-center gap-4">
                <svg width="48" height="48" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style={{stopColor:'#6B8E23',stopOpacity:1}} />
                            <stop offset="100%" style={{stopColor:'#3A7D34',stopOpacity:1}} />
                        </linearGradient>
                    </defs>
                    <path fill="#345B32" d="M1.5 7C1.5 5.067 3.067 3.5 5 3.5H7.5L9 2H15L16.5 3.5H19C20.933 3.5 22.5 5.067 22.5 7V17C22.5 18.933 20.933 20.5 19 20.5H5C3.067 20.5 1.5 18.933 1.5 17V7Z"/>
                    <circle cx="12.5" cy="12.5" r="5" fill="#87CEEB" stroke="white" strokeWidth="0.5"/>
                    <path d="M9.5 14L11.5 12L13.5 13.5L15.5 11.5L17.5 14V15.5H9.5V14Z" fill="#2E8B57" />
                    <path d="M9.5 15.5H17.5V17.5H9.5V15.5Z" fill="#4169E1" />
                    <circle cx="15" cy="10.5" r="0.8" fill="#FFD700"/>
                    <path d="M9 13C2 10 3 21 9 20C13 18 12 11 9 13Z" fill="url(#leafGrad)" transform="translate(-2, -2) scale(1.1)"/>
                </svg>
                <h1 className="font-headline text-4xl font-black">EcoSnap</h1>
            </div>
            <h2 className="mt-8 font-headline text-5xl font-bold">Oops! A critical error occurred.</h2>
            <p className="mt-4 max-w-lg text-lg text-muted-foreground">
                The application encountered a problem and cannot continue. Please try reloading the page. If the problem persists, contact support.
            </p>
            <Button onClick={() => reset()} className="mt-8">
                Reload Page
            </Button>
        </div>
      </body>
    </html>
  );
}
