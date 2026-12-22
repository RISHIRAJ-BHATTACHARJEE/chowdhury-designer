import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { getProjectBySlug, PROJECTS } from '@/data/projects';
import { SERVICES } from '@/data/services';
import { getAsset } from '@/lib/media';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { MediaLightboxGallery } from '@/components/portfolio/MediaLightboxGallery';
import { ProjectCard } from '@/components/portfolio/ProjectCard';

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const cover = getAsset(project.coverAssetId);
  return buildPageMetadata({
    title: `${project.title} | Chowdhury Designer`,
    description: project.summary,
    path: `/projects/${project.slug}`,
    ogImagePath: cover?.posterPath || cover?.publicPath || '/media/images/b02-001.webp',
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const relatedProjects = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);
  const relatedServices = project.relatedServiceSlugs
    .map((s) => SERVICES.find((svc) => svc.slug === s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-charcoal pt-28 pb-16 text-ivory md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-champagne hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to All Collections</span>
          </Link>
          <p className="mt-4 text-xs font-semibold tracking-widest text-ivory/70 uppercase">
            {project.category} · Collection {project.groupId}
          </p>
          <h1 className="mt-2 max-w-3xl font-serif text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.08] font-semibold">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80">
            {project.summary}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="mb-12 grid gap-8 rounded-sm border border-hairline bg-white p-6 md:grid-cols-12 md:p-8">
            <div className="md:col-span-7">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Observed Design Notes
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-charcoal/85">
                {project.designNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-hairline pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-8 md:pt-0">
              <div>
                <p className="text-xs font-semibold tracking-wider text-walnut uppercase">
                  Relevant Services
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {relatedServices.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      className="rounded-sm border border-hairline bg-ivory px-3 py-1.5 text-xs font-medium text-charcoal hover:border-walnut"
                    >
                      {svc.shortTitle}
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                href={`/contact?project=${project.slug}`}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-charcoal px-5 py-3 text-sm font-medium text-ivory transition hover:bg-charcoal/90"
              >
                <span>Enquire About This Style</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <h2 className="mb-6 font-serif text-2xl font-semibold text-charcoal md:text-3xl">
            Gallery ({project.media.length})
          </h2>
          <MediaLightboxGallery items={project.media} />
        </div>
      </section>

      <section className="border-t border-hairline bg-ivory-warm/50 py-16">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <h2 className="font-serif text-2xl font-semibold text-charcoal md:text-3xl">
            More Collections
          </h2>
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.slug} project={rel} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
