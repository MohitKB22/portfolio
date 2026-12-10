import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';

import { portfolio } from '@/data';
import { siteConfig } from '@/lib/site';
import { personJsonLd, websiteJsonLd } from '@/lib/jsonld';
import { Providers } from '@/components/providers';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Backdrop } from '@/components/ui/backdrop';
import { BOOT_SCRIPT, BootSequence } from '@/components/layout/boot-sequence';
import { JsonLd } from '@/components/ui/json-ld';
import { ScrollProgress } from '@/components/motion/scroll-progress';

/*
 * Mona Sans (variable weight and width) and Geist Mono, self-hosted from
 * `src/fonts` (OFL-1.1, see src/fonts/OFL.txt). Mona Sans carries headings
 * and body: headings use its expanded widths, reading text the normal width.
 * Geist Mono is reserved for measured values and code. Self-hosting means no
 * request to a font CDN at build time or at runtime.
 */
const monaSans = localFont({
  src: [
    { path: '../fonts/mona-sans-latin-variable.woff2', weight: '200 900', style: 'normal' },
    { path: '../fonts/mona-sans-latin-variable-italic.woff2', weight: '200 900', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-mona',
  declarations: [{ prop: 'font-stretch', value: '75% 125%' }],
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'sans-serif'],
});

const geistMono = localFont({
  src: [{ path: '../fonts/geist-mono-latin-variable.woff2', weight: '100 900', style: 'normal' }],
  display: 'swap',
  variable: '--font-geist-mono',
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: siteConfig.titleTemplate },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: portfolio.profile.name, url: siteConfig.url }],
  creator: portfolio.profile.name,
  publisher: portfolio.profile.name,
  applicationName: siteConfig.name,
  category: 'technology',
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': `${siteConfig.url}/rss.xml` },
  },
  openGraph: {
    type: 'website',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
    images: [{ url: '/api/og', width: 1200, height: 630, alt: siteConfig.title }],
  },
  twitter: {
    card: 'summary_large_image',
    creator: siteConfig.twitter,
    title: siteConfig.title,
    description: siteConfig.description,
    images: ['/api/og'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon.png' }],
  },
  manifest: '/manifest.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#0b1018',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${monaSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT_SCRIPT }} />
      </head>
      <body className="min-h-svh antialiased">
        <BootSequence />
        <JsonLd data={personJsonLd()} />
        <JsonLd data={websiteJsonLd()} />

        <a href="#main" className="skip-link">
          Skip to content
        </a>

        <Backdrop />

        <Providers>
          <ScrollProgress />
          <Navbar />
          <main id="main" className="relative">
            {children}
          </main>
          <Footer />
        </Providers>

        {/* Vercel serves these scripts only on its own platform; elsewhere they 404. */}
        {process.env.VERCEL ? (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        ) : null}
      </body>
    </html>
  );
}
