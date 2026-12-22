import type { MetadataRoute } from 'next';
import { SERVICES } from '@/data/services';
import { PROJECTS } from '@/data/projects';
import { getSiteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl() || 'https://chowdhurydesigner.example';
  const now = new Date();

  const staticRoutes = [
    '/',
    '/about',
    '/services',
    '/projects',
    '/our-process',
    '/contact',
    '/privacy-policy',
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: route === '/' ? 1 : 0.8,
    })),
    ...SERVICES.map((service) => ({
      url: `${base}/services/${service.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    ...PROJECTS.map((project) => ({
      url: `${base}/projects/${project.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.75,
    })),
  ];
}
