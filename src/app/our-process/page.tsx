import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/business';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';

export const metadata = buildPageMetadata({
  title: 'Our Process | Chowdhury Designer',
  description:
    'See how Chowdhury Designer works from initial consultation and concept design to material selection, installation and final handover.',
  path: '/our-process',
  ogImagePath: '/media/images/b02-006.webp',
});

export default function OurProcessPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Our Process', path: '/our-process' },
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
            How We Work
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.08] font-semibold">
            A clear journey from idea to installation.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Our proposed five-stage workflow keeps design choices, material quotations and site
            execution coordinated. Specific deliverables and schedules are agreed for each
            project.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="divide-y divide-hairline border-y border-hairline">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="grid gap-4 py-8 md:grid-cols-12 md:items-baseline"
              >
                <span className="font-serif text-3xl font-semibold text-walnut md:col-span-2">
                  {item.step}
                </span>
                <h2 className="font-serif text-2xl font-semibold text-charcoal md:col-span-4">
                  {item.title}
                </h2>
                <p className="text-base leading-relaxed text-charcoal/80 md:col-span-6">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h2 className="font-serif text-3xl font-semibold text-charcoal">
              On-Site Execution &amp; Craftsmanship
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-charcoal/75">
              Real site photos and installation sequences showing framework alignment, open lighting
              channels and surface finishing.
            </p>

            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <figure className="overflow-hidden rounded-sm border border-hairline bg-white">
                <div className="relative aspect-square bg-charcoal">
                  <AssetImage
                    id="B01-007"
                    fill
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 text-xs text-charcoal/80">
                  Installer fitting radial gypsum false ceiling on site.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-sm border border-hairline bg-white">
                <div className="relative aspect-square bg-charcoal">
                  <AssetImage
                    id="B02-006"
                    fill
                    sizes="(max-width: 768px) 100vw, 32vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-4 text-xs text-charcoal/80">
                  Open lighting channels prepared prior to strip installation and painting.
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-sm border border-hairline bg-white">
                <div className="aspect-[9/16] max-h-[360px] w-full bg-charcoal">
                  <AssetVideo
                    id="B03-014"
                    preload="none"
                    label="Ceiling metal framework and finishing sequence"
                  />
                </div>
                <figcaption className="p-4 text-xs text-charcoal/80">
                  Metal framing, gypsum boarding and surface finishing sequence.
                </figcaption>
              </figure>
            </div>
          </div>

          <div className="mt-14 rounded-sm bg-charcoal p-8 text-ivory md:flex md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold md:text-3xl">
                Ready to discuss your space?
              </h2>
              <p className="mt-1.5 text-sm text-ivory/80">
                Share your location and requirements to schedule a consultation.
              </p>
            </div>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-champagne px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-champagne/90 md:mt-0"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
