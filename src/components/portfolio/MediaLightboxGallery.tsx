'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from 'lucide-react';
import type { AssetManifestItem, ProjectMediaRef } from '@/types';
import { getAsset } from '@/lib/media';

interface MediaLightboxGalleryProps {
  items: ProjectMediaRef[];
}

interface ResolvedItem {
  ref: ProjectMediaRef;
  asset: AssetManifestItem;
}

export function MediaLightboxGallery({ items }: MediaLightboxGalleryProps) {
  const resolved: ResolvedItem[] = items
    .map((ref) => {
      const asset = getAsset(ref.assetId);
      return asset ? { ref, asset } : null;
    })
    .filter((x): x is ResolvedItem => x !== null);

  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveIdx((i) => (i === null ? null : (i + 1) % resolved.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIdx((i) => (i === null ? null : (i - 1 + resolved.length) % resolved.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIdx, resolved.length]);

  const current = activeIdx !== null ? resolved[activeIdx] : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {resolved.map(({ ref, asset }, idx) => (
          <figure
            key={`${asset.id}-${idx}`}
            className="overflow-hidden rounded-sm border border-hairline bg-white"
          >
            <button
              type="button"
              onClick={() => setActiveIdx(idx)}
              className="group relative block aspect-[3/4] w-full overflow-hidden bg-charcoal text-left"
              aria-label={`Open media ${idx + 1}: ${ref.caption}`}
            >
              {asset.type === 'video' && asset.posterPath ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.posterPath}
                    alt={asset.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-charcoal/20 transition group-hover:bg-charcoal/35">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-ivory/90 text-charcoal shadow-lg">
                      <Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
                    </span>
                  </span>
                </>
              ) : (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.publicPath || ''}
                    alt={asset.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 rounded-full bg-charcoal/75 p-2 text-ivory opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </>
              )}
              {ref.stage === 'in-progress' && (
                <span className="absolute left-3 top-3 rounded-sm bg-charcoal/85 px-2.5 py-1 text-[11px] font-medium text-champagne">
                  In-Progress / Execution
                </span>
              )}
            </button>
            <figcaption className="p-4 text-xs leading-relaxed text-charcoal/80">
              {ref.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {current && activeIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-charcoal/95 p-4 text-ivory backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Media lightbox"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-champagne">
              {activeIdx + 1} / {resolved.length}
            </span>
            <button
              type="button"
              onClick={() => setActiveIdx(null)}
              aria-label="Close lightbox"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ivory/20 text-ivory hover:bg-ivory/10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
            {current.asset.type === 'video' && current.asset.publicPath ? (
              <video
                src={current.asset.publicPath}
                poster={current.asset.posterPath || undefined}
                controls
                autoPlay
                playsInline
                className="max-h-[75vh] max-w-full rounded-sm object-contain"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={current.asset.publicPath || ''}
                alt={current.asset.alt}
                className="max-h-[75vh] max-w-full rounded-sm object-contain"
              />
            )}
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-4 sm:flex-row">
            <p className="text-sm text-ivory/85">{current.ref.caption}</p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((activeIdx - 1 + resolved.length) % resolved.length)
                }
                aria-label="Previous item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/20 hover:bg-ivory/10"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % resolved.length)}
                aria-label="Next item"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-ivory/20 hover:bg-ivory/10"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
