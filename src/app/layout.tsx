import type { Metadata } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileStickyBar } from '@/components/layout/MobileStickyBar';
import { ScrollProgressBar } from '@/components/animations/ScrollProgressBar';
import { BUSINESS } from '@/data/business';
import { getSiteUrl } from '@/lib/seo';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: 'Interior Designer in Tinsukia, Assam | Chowdhury Designer',
    template: '%s | Chowdhury Designer',
  },
  description:
    'Transform your home or business with Chowdhury Designer. Gypsum ceilings, modular kitchens, custom furniture and turnkey interiors across Northeast India.',
  robots:
    process.env.VERCEL_ENV === 'preview'
      ? { index: false, follow: false }
      : { index: true, follow: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: BUSINESS.name,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="bg-ivory text-charcoal antialiased selection:bg-champagne/30">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ScrollProgressBar />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
