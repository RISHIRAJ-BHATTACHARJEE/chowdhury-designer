'use client';

import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';

export function TransformationStage() {
  const [splitPercent, setSplitPercent] = useState(50);

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-12">
      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
        <div className="flex flex-col">
          <div className="aspect-[9/16] max-h-[460px] w-full overflow-hidden rounded-sm border border-ivory/15">
            <AssetVideo
              id="B03-014"
              preload="none"
              label="Ceiling framework, gypsum board installation and finishing"
            />
          </div>
          <p className="mt-3 text-sm font-medium text-ivory">Framework &amp; Boarding Sequence</p>
          <p className="mt-1 text-xs text-ivory/70">
            Metal grid alignment, gypsum sheet fixing and surface finishing.
          </p>
        </div>

        <div className="flex flex-col">
          <div className="aspect-[9/16] max-h-[460px] w-full overflow-hidden rounded-sm border border-ivory/15">
            <AssetVideo
              id="B03-020"
              preload="none"
              label="Construction to finished circular blue-lit ceiling"
            />
          </div>
          <p className="mt-3 text-sm font-medium text-ivory">
            Construction-to-Finish Transformation
          </p>
          <p className="mt-1 text-xs text-ivory/70">
            Circular ceiling progression from raw site stage to lit chandelier finish.
          </p>
        </div>
      </div>

      {/* Interactive Before/After Comparison Slider (B02-005 vs B01-006) */}
      <div className="flex flex-col justify-between rounded-sm border border-ivory/15 bg-charcoal-soft p-6 lg:col-span-5">
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-champagne">
              Drag to Compare · Geometric Ceiling
            </p>
            <div className="flex gap-1.5 font-mono text-[11px]">
              <button
                type="button"
                onClick={() => setSplitPercent(100)}
                className="rounded-sm border border-ivory/20 px-2 py-1 text-ivory/75 hover:border-champagne hover:text-ivory"
              >
                Framing
              </button>
              <button
                type="button"
                onClick={() => setSplitPercent(0)}
                className="rounded-sm border border-ivory/20 px-2 py-1 text-ivory/75 hover:border-champagne hover:text-ivory"
              >
                Finished
              </button>
            </div>
          </div>

          <div className="relative mt-4 aspect-[3/4] max-h-[380px] w-full select-none overflow-hidden rounded-sm border border-ivory/10 bg-charcoal">
            {/* Base: Completed (B01-006) */}
            <AssetImage
              id="B01-006"
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover"
            />
            <span className="pointer-events-none absolute bottom-3 right-3 rounded-sm bg-charcoal/80 px-2 py-1 font-mono text-[10px] text-champagne">
              Completed
            </span>

            {/* Overlay: In-Progress Framing (B02-005) clipped by splitPercent */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <AssetImage
                id="B02-005"
                fill
                sizes="(max-width: 1024px) 100vw, 35vw"
                className="object-cover"
              />
              <span className="pointer-events-none absolute bottom-3 left-3 rounded-sm bg-charcoal/80 px-2 py-1 font-mono text-[10px] text-ivory">
                In Progress
              </span>
            </div>

            {/* Divider line + handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-champagne"
              style={{ left: `${splitPercent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-charcoal bg-champagne text-charcoal shadow-md">
                <MoveHorizontal className="h-4 w-4" />
              </div>
            </div>

            {/* Accessible range input overlaid for smooth drag & keyboard control */}
            <input
              type="range"
              min={0}
              max={100}
              value={splitPercent}
              onChange={(e) => setSplitPercent(Number(e.target.value))}
              aria-label="Compare in-progress ceiling framing and completed ceiling finish"
              className="absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
            />
          </div>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-ivory/75">
          Slide across the circular and diamond ceiling to inspect the underlying framework stage
          against the finished chandelier installation.
        </p>
      </div>
    </div>
  );
}
