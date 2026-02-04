import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET() {
    const playfairDisplayBold = await fetch(
        "https://fonts.gstatic.com/s/playfairdisplay/v36/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWMI.woff2"
    ).then((res) => res.arrayBuffer());

    const ptSansRegular = await fetch(
        "https://fonts.gstatic.com/s/ptsans/v17/jizaRExUiTo99u79D0-ExdGM.woff2"
    ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'hsl(40, 50%, 98%)',
          color: 'hsl(220, 10%, 25%)',
          padding: '48px',
          backgroundImage: 'radial-gradient(ellipse 80% 80% at 50% -20%, hsla(95, 30%, 45%, 0.1), transparent)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="100"
            height="100"
            viewBox="0 0 24 24"
            fill="hsl(95, 30%, 45%)"
            stroke="none"
          >
            <path d="M11 20A7 7 0 0 1 4 13V8a7.99 7.99 0 0 1 10-6 7.99 7.99 0 0 1 10 6v5a7 7 0 0 1-7 7h-2Z"></path>
          </svg>
          <h1 style={{ fontSize: '100px', fontFamily: '"Playfair Display"' }}>
            EcoSnap
          </h1>
        </div>
        <p style={{ fontSize: '36px', fontFamily: '"PT Sans"', textAlign: 'center', marginTop: '32px', maxWidth: '1000px' }}>
          AI-Powered Sustainable Product Scanner & Comparison Platform.
        </p>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Playfair Display',
          data: playfairDisplayBold,
          style: 'normal',
          weight: 700,
        },
        {
          name: 'PT Sans',
          data: ptSansRegular,
          style: 'normal',
          weight: 400,
        },
      ],
    }
  );
}
