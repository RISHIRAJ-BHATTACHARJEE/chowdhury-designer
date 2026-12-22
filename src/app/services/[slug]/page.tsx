import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, Check } from 'lucide-react';
import { getAllServiceSlugs, getServiceBySlug, SERVICES } from '@/data/services';
import { BUSINESS } from '@/data/business';
import { getAsset } from '@/lib/media';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';
import { FaqAccordion } from '@/components/sections/FaqAccordion';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  const cover = service.coverAssetId ? getAsset(service.coverAssetId) : undefined;
  return buildPageMetadata({
    title: service.seoTitle,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
    ogImagePath: cover?.publicPath || '/media/images/b02-001.webp',
  });
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = service.relatedSlugs
    .map((s) => SERVICES.find((item) => item.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ]);

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.bodyLead,
    provider: {
      '@type': 'HomeAndConstructionBusiness',
      name: BUSINESS.name,
      areaServed: BUSINESS.coverageStates,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([breadcrumbJsonLd, serviceJsonLd]),
        }}
      />

      <section className="bg-charcoal pt-28 pb-16 text-ivory md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <nav aria-label="Breadcrumb" className="text-xs text-ivory/65">
            <Link href="/" className="hover:text-champagne">
              Home
            </Link>{' '}
            /{' '}
            <Link href="/services" className="hover:text-champagne">
              Services
            </Link>{' '}
            / <span className="text-champagne">{service.title}</span>
          </nav>

          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.08] font-semibold">
            {service.headline}
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-wider text-champagne uppercase">
            {service.title}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
            {service.bodyLead}
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href={`/contact?service=${service.slug}`}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-sm bg-champagne px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-champagne/90"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center rounded-sm border border-ivory/30 px-6 py-3 text-sm font-medium text-ivory transition hover:border-champagne hover:text-champagne"
            >
              Explore Our Work
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-6">
            <h2 className="font-serif text-3xl font-semibold text-charcoal">
              What this service covers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">{service.overview}</p>

            <h3 className="mt-8 font-serif text-2xl font-semibold text-charcoal">Key Benefits</h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/85">
              {service.benefits.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-sm border border-hairline bg-white p-6 md:col-span-6 md:p-8">
            <h3 className="font-serif text-2xl font-semibold text-charcoal">
              Typical Scope Topics
            </h3>
            <p className="mt-2 text-xs text-stone">
              Exact deliverables and specifications are confirmed during your project consultation.
            </p>
            <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
              {service.scopeTopics.map((topic) => (
                <li key={topic} className="py-3.5 text-sm text-charcoal/85">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {service.visualMode === 'media' && service.galleryAssetIds.length > 0 && (
        <section className="border-y border-hairline bg-white py-16 md:py-20">
          <div className="mx-auto max-w-[1380px] px-5 md:px-10">
            <h2 className="font-serif text-3xl font-semibold text-charcoal">
              Relevant Work &amp; Details
            </h2>
            {service.visualCaptionNote && (
              <p className="mt-2 text-sm text-charcoal/75">{service.visualCaptionNote}</p>
            )}

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {service.galleryAssetIds.map((assetId) => {
                const asset = getAsset(assetId);
                if (!asset) return null;
                return (
                  <figure
                    key={assetId}
                    className="overflow-hidden rounded-sm border border-hairline bg-ivory/40"
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-charcoal">
                      {asset.type === 'video' ? (
                        <AssetVideo id={assetId} preload="none" />
                      ) : (
                        <AssetImage
                          id={assetId}
                          fill
                          sizes="(max-width: 768px) 100vw, 32vw"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <figcaption className="p-3.5 text-xs text-charcoal/80">
                      {asset.alt}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-20">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-3xl font-semibold text-charcoal">Service FAQs</h2>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-ivory-warm/50 py-14">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <h2 className="font-serif text-2xl font-semibold text-charcoal">Related Services</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/services/${rel.slug}`}
                className="rounded-sm border border-hairline bg-white p-5 transition hover:border-walnut/50"
              >
                <h3 className="font-serif text-xl font-semibold text-charcoal">{rel.title}</h3>
                <p className="mt-1.5 text-xs text-charcoal/75">{rel.bodyLead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
