import { ImageResponse } from 'next/og'

// Route segment config
export const runtime = 'edge'

// Image metadata
export const size = {
  width: 32,
  height: 32,
}
export const contentType = 'image/png'

// Image generation
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '6px',
          background: 'hsl(95, 35%, 45%)',
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="hsl(40, 50%, 98%)"
          stroke="none"
        >
          <path d="M11 20A7 7 0 0 1 4 13V8a7.99 7.99 0 0 1 10-6 7.99 7.99 0 0 1 10 6v5a7 7 0 0 1-7 7h-2Z"></path>
        </svg>
      </div>
    ),
    {
      ...size,
    }
  )
}
