import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { ProjectsGrid } from '@/components/portfolio/ProjectsGrid';

export const metadata = buildPageMetadata({
  title: 'Projects & Design Collections | Chowdhury Designer',
  description:
    'Browse curated gypsum ceiling, architectural lighting, wall panelling and site transformation collections by Chowdhury Designer in Tinsukia, Assam.',
  path: '/projects',
});

export default function ProjectsPage() {
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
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
            Curated Portfolio Collections
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.08] font-semibold">
            Our work speaks for itself.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Explore real ceiling designs, integrated lighting, feature walls and on-site
            installation sequences grouped by design theme.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <ProjectsGrid projects={PROJECTS} />

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-sm border border-hairline bg-white p-8 md:flex-row md:items-center">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal md:text-3xl">
                Planning a ceiling or interior project?
              </h2>
              <p className="mt-1.5 text-sm text-charcoal/75">
                Share your room dimensions and preferred style for a consultation.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-sm bg-charcoal px-6 py-3 text-sm font-medium text-ivory transition hover:bg-charcoal/90"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
