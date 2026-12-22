import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES } from '@/data/services';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';

export const metadata = buildPageMetadata({
  title: 'About Chowdhury Designer | Tinsukia, Assam',
  description:
    'Learn about Chowdhury Designer — 7 years of interior design and execution experience, 13+ completed projects, serving Tinsukia, Assam and Northeast India.',
  path: '/about',
  ogImagePath: '/media/images/b01-007.webp',
});

export default function AboutPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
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
            About Us · Tinsukia, Assam
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.08] font-semibold">
            Beautiful spaces begin with a better vision.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Based in Tinsukia, Assam, Chowdhury Designer brings together creativity,
            craftsmanship and practical expertise to create interiors around your lifestyle and
            aspirations.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-ivory-warm/60 py-10">
        <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-6 px-5 sm:grid-cols-3 md:px-10">
          <div>
            <p className="font-serif text-3xl font-semibold text-charcoal">
              {BUSINESS.experienceYears}
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-walnut uppercase">
              Practical Industry Experience
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold text-charcoal">
              {BUSINESS.completedProjects}
            </p>
            <p className="mt-1 text-xs font-medium tracking-wide text-walnut uppercase">
              Completed Projects
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold text-charcoal">Northeast India</p>
            <p className="mt-1 text-xs font-medium tracking-wide text-walnut uppercase">
              Assam · Arunachal Pradesh · Nagaland
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-6">
            <h2 className="font-serif text-3xl font-semibold text-charcoal md:text-4xl">
              Design thinking paired with on-site execution.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              We work with residential homeowners, business owners, commercial property owners,
              builders and architects. Our portfolio highlights a strong foundation in gypsum
              false ceilings, integrated architectural lighting and decorative wall panelling.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-charcoal/85">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <span>Personalised project discussion tailored to room size and site conditions</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <span>Coordinated framing, electrical channel planning and surface finishing</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                <span>Transparent scope discussions before execution begins</span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-charcoal px-6 py-3 text-sm font-medium text-ivory transition hover:bg-charcoal/90"
              >
                <span>Request a Consultation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-[46px] items-center rounded-sm border border-charcoal/25 px-6 py-3 text-sm font-medium text-charcoal transition hover:bg-ivory-warm"
              >
                View Our Work
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-4 md:col-span-6">
            <div className="col-span-6 relative aspect-square overflow-hidden rounded-sm border border-hairline">
              <AssetImage
                id="B01-007"
                fill
                sizes="(max-width: 768px) 48vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-6 relative aspect-square overflow-hidden rounded-sm border border-hairline">
              <AssetImage
                id="B02-006"
                fill
                sizes="(max-width: 768px) 48vw, 24vw"
                className="object-cover"
              />
            </div>
            <div className="col-span-12 aspect-[16/9] overflow-hidden rounded-sm border border-hairline">
              <AssetVideo
                id="B03-017"
                preload="none"
                label="On-site slatted panel installation craftsmanship"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-white py-16 md:py-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <h2 className="font-serif text-3xl font-semibold text-charcoal">Core Services</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="rounded-sm border border-hairline bg-ivory/40 p-5 transition hover:border-walnut/50 hover:bg-ivory"
              >
                <h3 className="font-serif text-xl font-semibold text-charcoal">{svc.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal/75">{svc.bodyLead}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
