import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { FirebaseClientProvider } from '@/firebase/client-provider';
import { ThemeProvider } from '@/components/theme-provider';
import { AppProviders } from '@/components/app-providers';

const siteUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'EcoSnap - Smart Eco-Friendly Product Scanner',
    template: `%s | EcoSnap`,
  },
  description:
    'AI-Powered Sustainable Product Scanner & Comparison Platform. Scan products, get eco-impact analysis, and discover greener alternatives.',
  openGraph: {
    title: 'EcoSnap - Smart Eco-Friendly Product Scanner',
    description: 'Scan products, get eco-impact analysis, and discover greener alternatives with AI.',
    url: siteUrl,
    siteName: 'EcoSnap',
    images: [
      {
        url: `${siteUrl}/api/og`,
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoSnap - Smart Eco-Friendly Product Scanner',
    description: 'Scan products, get eco-impact analysis, and discover greener alternatives with AI.',
    images: [`${siteUrl}/api/og`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased" suppressHydrationWarning={true}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
