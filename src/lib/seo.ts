import type { Metadata } from 'next';
import { BUSINESS } from '@/data/business';

export function getSiteUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw || raw.includes('localhost') || raw.includes('example.com')) {
    return null;
  }
  return raw.replace(/\/+$/, '');
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImagePath = '/media/images/b02-001.webp',
}: {
  title: string;
  description: string;
  path: string;
  ogImagePath?: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const canonical = siteUrl ? `${siteUrl}${path}` : undefined;

  return {
    title,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'en_IN',
      siteName: BUSINESS.name,
      url: canonical,
      images: [
        {
          url: siteUrl ? `${siteUrl}${ogImagePath}` : ogImagePath,
          alt: `${BUSINESS.name} — Interior Design & Execution`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
  };
}

export function getLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: BUSINESS.name,
    description:
      'Interior design and execution company based in Tinsukia, Assam, serving Northeast India with gypsum ceilings, residential and commercial interiors, modular kitchens, custom woodwork, renovation and turnkey solutions.',
    ...(siteUrl ? { url: siteUrl } : {}),
    email: BUSINESS.email,
    sameAs: [BUSINESS.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      addressLocality: BUSINESS.baseCity,
      addressRegion: BUSINESS.baseState,
      addressCountry: 'IN',
    },
    areaServed: BUSINESS.coverageStates.map((state) => ({
      '@type': 'State',
      name: state,
    })),
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      ...(siteUrl ? { item: `${siteUrl}${item.path}` } : {}),
    })),
  };
}
