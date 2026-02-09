'use client';

import Link from 'next/link';

export function ImpactStories() {
  return (
    <section id="impact" className="animated-bg-gradient py-24 md:py-32">
      <div
        className="container flex flex-col items-center opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        <h2 className="text-center font-headline text-4xl font-bold">
          Making Sustainability Simple
        </h2>
        <p className="mb-24 max-w-2xl text-center text-lg text-muted-foreground">
          EcoSnap provides a suite of powerful tools designed to integrate
          sustainability into your daily shopping. From instant product
          analysis to finding greener alternatives, we empower you to make
          informed decisions effortlessly.
        </p>

        {/* From Uiverse.io by codebykay101 - Adapted for React/JSX and Theming */}
        <div className="impact-container">
          <Link href="/dashboard">
            <div
              data-text="Scan"
              style={{ '--r': -15 } as React.CSSProperties}
              className="glass"
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <svg
                  viewBox="0 0 24 24"
                  className="svg-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="currentColor"
                >
                  <path d="M3 7V4C3 3.44772 3.44772 3 4 3H7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17 3H20C20.5523 3 21 3.44772 21 4V7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M21 17V20C21 20.5523 20.5523 21 20 21H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 21H4C3.44772 21 3 20.5523 3 20V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 12L17 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="px-2 text-xs font-medium text-foreground/80">
                  Get instant eco-analysis from any product.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/search">
            <div
              data-text="Search"
              style={{ '--r': 0 } as React.CSSProperties}
              className="glass"
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <svg
                  viewBox="0 0 24 24"
                  className="svg-icon"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
                </svg>
                <p className="px-2 text-xs font-medium text-foreground/80">
                  Find sustainable products and greener alternatives.
                </p>
              </div>
            </div>
          </Link>
          <Link href="/assistant">
            <div
              data-text="AI Assistant"
              style={{ '--r': 15 } as React.CSSProperties}
              className="glass"
            >
              <div className="flex flex-col items-center gap-2 text-center">
                <svg
                  viewBox="0 0 24 24"
                  className="svg-icon"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8 17.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm8 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM15 11H9V9h6v2z" />
                </svg>
                <p className="px-2 text-xs font-medium text-foreground/80">
                  Ask anything about sustainability and eco-living.
                </p>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
