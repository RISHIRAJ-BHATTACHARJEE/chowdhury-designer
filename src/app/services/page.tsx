import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { AssetImage } from '@/components/media/AssetImage';

export const metadata = buildPageMetadata({
  title: 'Interior Design Services | Chowdhury Designer',
  description:
    'Explore all 7 interior design and execution services: gypsum ceilings, residential and commercial interiors, modular kitchens, custom woodwork, renovation and turnkey solutions.',
  path: '/services',
});

export default function ServicesOverviewPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-charcoal pt-28 pb-16 text-ivory md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-champagne uppercase">
            7 Specialised Offerings
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.08] font-semibold">
            Designed for every space.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
            From architectural gypsum ceilings and lighting to residential, commercial and
            turnkey interior solutions across Tinsukia and Northeast India.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] space-y-8 px-5 md:px-10">
          {SERVICES.map((svc, idx) => (
            <article
              key={svc.slug}
              className="grid items-center gap-8 rounded-sm border border-hairline bg-white p-6 md:grid-cols-12 md:p-8"
            >
              <div className={svc.coverAssetId ? 'md:col-span-7' : 'md:col-span-12'}>
                <p className="text-xs font-semibold tracking-widest text-walnut uppercase">
                  0{idx + 1} · {svc.title}
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                  {svc.headline}
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-charcoal/80">
                  {svc.bodyLead}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-charcoal/70">
                  {svc.overview}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href={`/services/${svc.slug}`}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-charcoal/90"
                  >
                    <span>Explore {svc.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/contact?service=${svc.slug}`}
                    className="inline-flex min-h-[44px] items-center rounded-sm border border-charcoal/25 px-5 py-2.5 text-sm font-medium text-charcoal transition hover:bg-ivory-warm"
                  >
                    Discuss Your Project
                  </Link>
                </div>
              </div>

              {svc.coverAssetId && (
                <div className="md:col-span-5">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-hairline">
                    <AssetImage
                      id={svc.coverAssetId}
                      fill
                      sizes="(max-width: 768px) 100vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                  {svc.visualCaptionNote && (
                    <p className="mt-2 text-xs text-stone">{svc.visualCaptionNote}</p>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
