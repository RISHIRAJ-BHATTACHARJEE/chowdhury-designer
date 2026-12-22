'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';

export function InteractiveServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  const previewMediaId =
    activeService.slug === 'gypsum-ceiling'
      ? 'B02-001'
      : activeService.slug === 'residential-interior-design'
        ? 'B02-003'
        : activeService.slug === 'custom-furniture'
          ? 'B02-009'
          : activeService.slug === 'renovation'
            ? 'B02-005'
            : activeService.slug === 'turnkey-interiors'
              ? 'B03-014'
              : null;

  return (
    <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-start">
      {/* Left: Architectural index list */}
      <div className="divide-y divide-hairline border-y border-hairline lg:col-span-6">
        {SERVICES.map((svc, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={svc.slug}
              className={`transition-colors ${
                isActive ? 'bg-ivory/80' : 'hover:bg-ivory/40'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                aria-expanded={isActive}
                className="flex w-full items-center justify-between gap-4 px-4 py-5 text-left"
              >
                <div className="flex items-baseline gap-4">
                  <span
                    className={`font-mono text-xs tabular-nums transition-colors ${
                      isActive ? 'font-semibold text-walnut' : 'text-stone'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <div>
                    <span className="block font-serif text-2xl font-semibold text-charcoal md:text-[26px]">
                      {svc.title}
                    </span>
                    <span className="mt-1 block text-xs text-charcoal/70">
                      {svc.headline}
                    </span>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full transition-colors ${
                    isActive ? 'bg-walnut' : 'bg-charcoal/15'
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Right: Live architectural monograph preview */}
      <div className="lg:sticky lg:top-24 lg:col-span-6">
        <div className="overflow-hidden rounded-sm border border-hairline bg-ivory/60 p-6 md:p-8">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <span className="font-mono text-xs text-walnut tabular-nums">
              0{activeIndex + 1} / 07
            </span>
            <span className="text-xs font-medium text-stone">
              {activeService.visualMode === 'text-led'
                ? 'Tailored Consultation Scope'
                : 'Verified Portfolio Detail'}
            </span>
          </div>

          <h3 className="mt-5 font-serif text-3xl font-semibold text-charcoal">
            {activeService.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/80 md:text-base">
            {activeService.bodyLead}
          </p>

          {previewMediaId ? (
            <div className="mt-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-hairline bg-charcoal">
                {previewMediaId === 'B03-014' ? (
                  <AssetVideo
                    id="B03-014"
                    preload="none"
                    label="Ceiling metal framework, panel installation and finishing sequence"
                  />
                ) : (
                  <AssetImage
                    key={previewMediaId}
                    id={previewMediaId}
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                )}
              </div>
              {activeService.visualCaptionNote && (
                <p className="mt-2 text-xs text-stone">{activeService.visualCaptionNote}</p>
              )}
            </div>
          ) : (
            <div className="mt-6 rounded-sm border border-hairline bg-white p-5">
              <p className="text-xs font-semibold text-walnut">Key Planning Focus</p>
              <ul className="mt-3 space-y-2.5 text-sm text-charcoal/85">
                {activeService.scopeTopics.slice(0, 3).map((topic) => (
                  <li key={topic} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={`/services/${activeService.slug}`}
              className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-sm bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory transition hover:bg-charcoal/90 active:scale-[0.98]"
            >
              <span>Explore {activeService.shortTitle}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/contact?service=${activeService.slug}`}
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-sm border border-charcoal/25 px-5 py-2.5 text-sm font-medium text-charcoal transition hover:bg-ivory-warm active:scale-[0.98]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
