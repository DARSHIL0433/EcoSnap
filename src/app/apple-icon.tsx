import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'

// Image metadata
export const size = {
  width: 180,
  height: 180,
}
export const contentType = 'image/png'

// Image generation
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '32px',
          background: 'hsl(40, 50%, 98%)', // light theme background
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="120"
          height="120"
          viewBox="0 0 24 24"
          fill="none"
          stroke="hsl(95, 30%, 45%)" // light theme primary
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 20A7 7 0 0 1 4 13V8a7.99 7.99 0 0 1 10-6 7.99 7.99 0 0 1 10 6v5a7 7 0 0 1-7 7h-2Z"></path>
          <path d="M11 13a3 3 0 0 0-3-3"></path>
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
