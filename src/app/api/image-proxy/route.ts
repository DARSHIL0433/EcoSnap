import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const imageUrl = searchParams.get('url');

  if (!imageUrl) {
    return new NextResponse('URL parameter is required', { status: 400 });
  }

  // Basic validation to prevent open proxy
  try {
    const url = new URL(imageUrl);
    if (!['http:', 'https:'].includes(url.protocol)) {
       return new NextResponse('Invalid image URL protocol', { status: 400 });
    }
  } catch (_) {
    return new NextResponse('Invalid image URL', { status: 400 });
  }


  try {
    const response = await fetch(imageUrl, {
        headers: {
            'User-Agent': 'EcoSnap-Image-Proxy/1.0'
        }
    });

    if (!response.ok) {
        console.error(`Failed to fetch image: ${response.status} ${response.statusText} for ${imageUrl}`);
        return new NextResponse(response.statusText, { status: response.status });
    }

    const imageBuffer = await response.arrayBuffer();
    const contentType = response.headers.get('content-type');
    
    if (!contentType || !contentType.startsWith('image/')) {
        return new NextResponse('URL is not an image', { status: 400 });
    }

    const headers = new Headers();
    headers.set('Content-Type', contentType);
    headers.set('Cache-Control', 'public, max-age=31536000, immutable');

    return new NextResponse(imageBuffer, { status: 200, statusText: 'OK', headers });

  } catch (error) {
    console.error('Image proxy error:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
