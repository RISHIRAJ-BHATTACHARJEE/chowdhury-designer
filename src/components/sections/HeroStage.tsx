'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';
import { ArchitecturalGlyphCanvas } from '@/components/media/ArchitecturalGlyphCanvas';

const HERO_PLATES = [
  {
    id: 'B03-003',
    kind: 'video' as const,
    label: '01 · Motion',
    caption: 'Double-layer rounded gypsum ceiling with warm concealed cove lighting',
  },
  {
    id: 'B02-011',
    kind: 'image' as const,
    label: '02 · Detail',
    caption: 'Radiused ceiling tiers and recessed downlight alignment',
  },
  {
    id: 'B02-009',
    kind: 'image' as const,
    label: '03 · Timber',
    caption: 'Vertical wood slats with illuminated marble-effect backdrop',
  },
  {
    id: 'B02-011-blueprint',
    kind: 'glyph' as const,
    label: '04 · Blueprint',
    caption: 'Architectural drafting study of layered ceiling illumination',
  },
];

export function HeroStage() {
  const [activePlate, setActivePlate] = useState(0);
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        el.querySelectorAll('[data-hero-stagger]'),
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, stagger: 0.09 }
      ).fromTo(
        el.querySelector('[data-hero-media]'),
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85 },
        '-=0.55'
      );
    });

    return () => mm.revert();
  }, []);

  const current = HERO_PLATES[activePlate];

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[100dvh] items-center bg-charcoal pt-24 pb-14 text-ivory md:pt-24 md:pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-24 bottom-8 mx-auto max-w-[1380px] px-5 md:px-10"
      >
        <div className="relative h-full w-full border-b border-ivory/10">
          <span className="absolute -bottom-[5px] left-0 font-mono text-[10px] text-ivory/30">+</span>
          <span className="absolute -bottom-[5px] right-0 font-mono text-[10px] text-ivory/30">+</span>
        </div>
      </div>

      <div className="relative mx-auto grid w-full max-w-[1380px] items-center gap-10 px-5 md:grid-cols-12 md:gap-12 md:px-10">
        <div className="md:col-span-7">
          <p data-hero-stagger className="text-xs font-medium tracking-wider text-champagne">
            Tinsukia, Assam · Serving Northeast India
          </p>
          <h1
            data-hero-stagger
            className="mt-4 font-serif text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.04] font-semibold text-ivory"
          >
            We don&apos;t just design interiors. We transform spaces.
          </h1>
          <p
            data-hero-stagger
            className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 md:text-lg"
          >
            From elegant homes to inspiring commercial spaces, we bring your vision to life
            through thoughtful design and exceptional craftsmanship.
          </p>

          <div data-hero-stagger className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-sm bg-champagne px-6 py-3 text-sm font-semibold text-charcoal transition hover:bg-champagne/90 active:scale-[0.98]"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex min-h-[48px] items-center whitespace-nowrap rounded-sm border border-ivory/25 px-6 py-3 text-sm font-medium text-ivory transition hover:border-champagne hover:text-champagne active:scale-[0.98]"
            >
              Explore Our Work
            </Link>
          </div>
        </div>

        <div data-hero-media className="md:col-span-5">
          <div className="overflow-hidden rounded-sm border border-ivory/15 bg-charcoal-soft">
            <div className="relative aspect-[3/4] max-h-[540px] w-full overflow-hidden">
              {current.kind === 'video' ? (
                <AssetVideo
                  key={current.id}
                  id={current.id}
                  autoPlayLoop
                  preload="metadata"
                  label={current.caption}
                />
              ) : current.kind === 'glyph' ? (
                <ArchitecturalGlyphCanvas
                  src="/media/images/b02-011.webp"
                  alt={current.caption}
                  className="h-full w-full"
                />
              ) : (
                <AssetImage
                  key={current.id}
                  id={current.id}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              )}
            </div>

            <div className="border-t border-ivory/10 p-3.5">
              <p className="text-xs text-ivory/75">{current.caption}</p>
              <div
                className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
                role="tablist"
                aria-label="Hero showcase plates"
              >
                {HERO_PLATES.map((plate, idx) => {
                  const active = idx === activePlate;
                  return (
                    <button
                      key={plate.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActivePlate(idx)}
                      className={`min-h-[36px] rounded-sm px-2 py-1.5 text-left font-mono text-[11px] transition active:scale-[0.98] ${
                        active
                          ? 'bg-champagne font-semibold text-charcoal'
                          : 'border border-ivory/15 text-ivory/70 hover:border-ivory/35 hover:text-ivory'
                      }`}
                    >
                      {plate.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
