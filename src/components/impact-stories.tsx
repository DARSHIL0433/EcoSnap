'use client';

export function ImpactStories() {
  return (
    <section id="impact" className="bg-secondary py-24 md:py-32">
      <div
        className="container flex flex-col items-center opacity-0 animate-fade-in-up"
        style={{ animationDelay: '0.2s' }}
      >
        <h2 className="text-center font-headline text-4xl font-bold">
          How It Works
        </h2>
        <p className="mb-24 text-center text-lg text-muted-foreground">
          Explore the core features of EcoSnap.
        </p>

        {/* From Uiverse.io by codebykay101 - Adapted for React/JSX and Theming */}
        <div className="impact-container">
          <div data-text="Scan" style={{ '--r': -22.5 } as React.CSSProperties} className="glass">
            <svg viewBox="0 0 24 24" className="svg-icon" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 4h6v6H4zm2 2v2h2V6zm-2 8h6v6H4zm2 2v2h2v-2zM14 4h6v6h-6zm2 2v2h2V6zm2 6h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-4 0h2v2h-2zm2 2h2v2h-2zm-6-2h2v2H8z"/>
            </svg>
          </div>
          <div data-text="Search" style={{ '--r': -7.5 } as React.CSSProperties} className="glass">
            <svg viewBox="0 0 24 24" className="svg-icon" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
            </svg>
          </div>
          <div data-text="AI Assistant" style={{ '--r': 7.5 } as React.CSSProperties} className="glass">
             <svg viewBox="0 0 24 24" className="svg-icon" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8 17.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm8 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zM15 11H9V9h6v2z" />
            </svg>
          </div>
          <div data-text="Leaderboard" style={{ '--r': 22.5 } as React.CSSProperties} className="glass">
            <svg viewBox="0 0 24 24" className="svg-icon" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-4h2v4zm4 0h-2v-7h2v7zm4 0h-2v-2h2v2z"/>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
