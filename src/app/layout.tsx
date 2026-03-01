import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { AppProviders } from '@/components/app-providers';
import { Inter, Playfair_Display } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const headlineFont = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-headline',
});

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
    <html lang="en" className={`${inter.variable} ${headlineFont.variable} dark`}>
      <body className="font-body antialiased" suppressHydrationWarning={true}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
