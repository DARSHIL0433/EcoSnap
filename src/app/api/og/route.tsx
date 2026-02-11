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
          <svg width="100" height="100" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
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
          <h1 style={{ fontSize: '72px', fontFamily: '"Playfair Display"', fontWeight: 700 }}>EcoSnap</h1>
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
