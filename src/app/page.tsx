import Link from 'next/link';
import { ArrowRight, Mail, Instagram } from 'lucide-react';
import { BUSINESS, PROCESS_STEPS } from '@/data/business';
import { getFeaturedProjects } from '@/data/projects';
import { HOME_FAQS } from '@/data/faqs';
import { getContactConfig } from '@/lib/contact';
import { buildPageMetadata, getLocalBusinessJsonLd } from '@/lib/seo';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';
import { Reveal } from '@/components/animations/Reveal';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { ProjectEnquiryForm } from '@/components/forms/ProjectEnquiryForm';
import { HeroStage } from '@/components/sections/HeroStage';
import { InteractiveServicesShowcase } from '@/components/sections/InteractiveServicesShowcase';
import { TransformationStage } from '@/components/sections/TransformationStage';
import { CoverageExplorer } from '@/components/sections/CoverageExplorer';
import { CraftsmanshipStage } from '@/components/sections/CraftsmanshipStage';

export const metadata = buildPageMetadata({
  title: 'Interior Designer in Tinsukia, Assam | Chowdhury Designer',
  description:
    'Transform your home or business with Chowdhury Designer. Gypsum ceilings, modular kitchens, custom furniture and turnkey interiors across Northeast India.',
  path: '/',
  ogImagePath: '/media/images/b02-001.webp',
});

export default function HomePage() {
  const featuredProjects = getFeaturedProjects();
  const contact = getContactConfig();
  const localBusinessJsonLd = getLocalBusinessJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* 1. Hero — interactive split stage with entrance choreography */}
      <HeroStage />

      {/* 2. Credibility strip */}
      <section className="border-b border-hairline bg-ivory-warm/60 py-8">
        <div className="mx-auto grid max-w-[1380px] grid-cols-2 gap-6 px-5 md:grid-cols-4 md:px-10">
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-charcoal md:text-4xl">
              {BUSINESS.experienceYears}
            </p>
            <p className="mt-1 text-xs font-medium text-walnut">Of experience</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-charcoal md:text-4xl">
              {BUSINESS.completedProjects}
            </p>
            <p className="mt-1 text-xs font-medium text-walnut">Completed projects</p>
          </div>
          <div>
            <p className="font-serif text-3xl font-semibold tabular-nums text-charcoal md:text-4xl">
              {BUSINESS.specialisedServicesCount}
            </p>
            <p className="mt-1 text-xs font-medium text-walnut">Specialised services</p>
          </div>
          <div>
            <p className="font-serif text-2xl font-semibold text-charcoal md:text-3xl">
              Northeast India
            </p>
            <p className="mt-1 text-xs font-medium text-walnut">Assam · Arunachal · Nagaland</p>
          </div>
        </div>
      </section>

      {/* 3. About / brand introduction */}
      <section className="py-18 md:py-26">
        <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 md:grid-cols-12 md:px-10">
          <Reveal className="md:col-span-6">
            <div className="grid grid-cols-12 gap-4">
              <div className="col-span-7 relative aspect-square overflow-hidden rounded-sm border border-hairline">
                <AssetImage
                  id="B01-007"
                  fill
                  sizes="(max-width: 768px) 60vw, 28vw"
                  className="object-cover"
                />
              </div>
              <div className="col-span-5 aspect-[9/16] overflow-hidden rounded-sm border border-hairline">
                <AssetVideo
                  id="B03-017"
                  preload="none"
                  label="Craftsmen fitting slatted decorative wall panels"
                />
              </div>
            </div>
          </Reveal>

          <Reveal className="md:col-span-6" delay={0.1}>
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-semibold text-charcoal">
              Beautiful spaces begin with a better vision.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-charcoal/80">
              Based in Tinsukia, Assam, Chowdhury Designer brings together creativity,
              craftsmanship and practical expertise to create interiors around your lifestyle and
              aspirations.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-charcoal/75">
              With 7 years of hands-on experience and 13+ completed projects, we work directly with
              homeowners, businesses, builders and architects across Northeast India.
            </p>
            <div className="mt-7">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-5 py-2.5 text-sm font-medium text-charcoal transition hover:bg-charcoal hover:text-ivory active:scale-[0.98]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. Seven services — interactive architectural monograph */}
      <section className="border-y border-hairline bg-white py-18 md:py-26">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold text-charcoal">
              Designed for every space.
            </h2>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-walnut hover:underline"
            >
              <span>All 7 services overview</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <InteractiveServicesShowcase />
        </div>
      </section>

      {/* 5. Featured work — editorial portfolio */}
      <section className="py-18 md:py-26">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold text-charcoal">
                Our work speaks for itself.
              </h2>
              <p className="mt-2 max-w-xl text-sm text-charcoal/75">
                Real ceiling, lighting and feature-wall installations from our design and execution
                collections.
              </p>
            </div>
            <Link
              href="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-5 py-2.5 text-sm font-medium text-charcoal transition hover:bg-charcoal hover:text-ivory active:scale-[0.98]"
            >
              <span>View All Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. Transformation and execution proof */}
      <section className="border-y border-hairline bg-charcoal py-18 text-ivory md:py-26">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="max-w-2xl">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold">
              From imagination to reality.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ivory/80 md:text-base">
              See how raw ceiling frameworks and open lighting channels progress into finished,
              warmly illuminated spaces.
            </p>
          </div>

          <TransformationStage />
        </div>
      </section>

      {/* 7. Detail / craftsmanship */}
      <section className="py-18 md:py-26">
        <CraftsmanshipStage />
      </section>

      {/* 8. Our process */}
      <section className="border-y border-hairline bg-white py-18 md:py-26">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-semibold text-charcoal">
                A clear journey from idea to installation.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
                Our structured consultation-to-handover workflow keeps design choices, material
                quotations and site execution aligned.
              </p>
              <div className="relative mt-6 aspect-square max-w-[280px] overflow-hidden rounded-sm border border-hairline">
                <AssetImage id="B02-006" fill sizes="280px" className="object-cover" />
              </div>
              <div className="mt-6">
                <Link
                  href="/our-process"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-charcoal px-5 py-2.5 text-sm font-medium text-charcoal transition hover:bg-charcoal hover:text-ivory active:scale-[0.98]"
                >
                  <span>How We Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.step} className="grid gap-2 py-6 sm:grid-cols-12 sm:items-baseline">
                  <span className="font-mono text-sm font-semibold tabular-nums text-walnut sm:col-span-2">
                    {step.step}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl font-semibold text-charcoal">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Why choose us & interactive service coverage */}
      <section className="py-18 md:py-26">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-6">
            <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold text-charcoal">
              Rooted in Assam. Serving the Northeast.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/80">
              Based in Tinsukia, we bring 7 years of practical experience and 13+ completed
              projects to homeowners, commercial property owners, builders and architects.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/75">
              Project availability for your specific site and schedule is confirmed during your
              consultation.
            </p>
          </div>

          <div className="md:col-span-6">
            <CoverageExplorer />
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="border-t border-hairline bg-white py-18 md:py-26">
        <div className="mx-auto grid max-w-[1380px] gap-10 px-5 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <h2 className="font-serif text-[clamp(2rem,3.4vw,2.8rem)] font-semibold text-charcoal">
              Frequently asked questions.
            </h2>
          </div>
          <div className="md:col-span-8">
            <FaqAccordion items={HOME_FAQS} />
          </div>
        </div>
      </section>

      {/* 11. Final lead conversion */}
      <section className="bg-charcoal py-18 text-ivory md:py-26">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-[clamp(2.2rem,4vw,3.4rem)] leading-[1.1] font-semibold">
              Your dream space starts here.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ivory/80">
              Tell us about your project. Let&apos;s explore the possibilities together.
            </p>

            <div className="mt-8 space-y-3 text-sm text-ivory/85">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 hover:text-champagne"
              >
                <Mail className="h-4 w-4 text-champagne" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-champagne"
              >
                <Instagram className="h-4 w-4 text-champagne" aria-hidden="true" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="rounded-sm bg-ivory p-6 text-charcoal md:p-8 lg:col-span-7">
            <ProjectEnquiryForm compact sourcePage="/" />
          </div>
        </div>
      </section>
    </>
  );
}
