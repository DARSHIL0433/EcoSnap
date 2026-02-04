import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const size = {
  width: 180,
  height: 180,
}
export const contentType = 'image/png'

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
          background: 'linear-gradient(135deg, hsl(95, 35%, 50%), hsl(95, 40%, 40%))',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="120"
          height="120"
          viewBox="0 0 24 24"
          fill="hsl(40, 50%, 98%)"
          stroke="none"
        >
          <path d="M11 20A7 7 0 0 1 4 13V8a7.99 7.99 0 0 1 10-6 7.99 7.99 0 0 1 10 6v5a7 7 0 0 1-7 7h-2Z" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
