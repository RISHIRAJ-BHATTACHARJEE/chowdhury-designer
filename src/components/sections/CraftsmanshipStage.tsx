'use client';

import { useState } from 'react';
import { Check, Sun } from 'lucide-react';
import { AssetImage } from '@/components/media/AssetImage';
import { AssetVideo } from '@/components/media/AssetVideo';
import { Reveal } from '@/components/animations/Reveal';

const KELVIN_MOODS = [
  {
    id: '2700k',
    label: '2700K Warm Amber',
    wash: 'rgba(217, 138, 56, 0.22)',
    note: 'Evening ambiance — deepens walnut wood slats and softens marble veining.',
  },
  {
    id: '3500k',
    label: '3500K Natural Ivory',
    wash: 'rgba(245, 224, 184, 0.10)',
    note: 'Balanced architectural light — faithful colour rendering for daily living.',
  },
  {
    id: '4500k',
    label: '4500K Crisp Daylight',
    wash: 'rgba(215, 232, 250, 0.16)',
    note: 'Cool daylight tone — sharpens edges and foliage contrast.',
  },
];

export function CraftsmanshipStage() {
  const [moodIdx, setMoodIdx] = useState(1);
  const current = KELVIN_MOODS[moodIdx];

  return (
    <div className="mx-auto grid max-w-[1380px] items-center gap-12 px-5 md:grid-cols-12 md:px-10">
      <Reveal className="md:col-span-6">
        <h2 className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold text-charcoal">
          Crafted with precision.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/80">
          Clean architectural detailing shows in the junctions—consistent wood-slat spacing,
          concealed LED channels that wash textured panels evenly, and crisp gypsum edge returns.
        </p>
        <ul className="mt-6 space-y-3 text-sm text-charcoal/85">
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
            <span>Concealed warm perimeter LED integration without visible light dots</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
            <span>Vertical wood-slat rhythm paired with marble-effect feature backdrops</span>
          </li>
          <li className="flex items-start gap-2.5">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-walnut" aria-hidden="true" />
            <span>Smoothly radiused gypsum curves finished for clean paint application</span>
          </li>
        </ul>

        {/* Interactive Lighting Temperature Preview */}
        <div className="mt-8 border-t border-hairline pt-6">
          <div className="flex items-center gap-2 text-xs font-medium text-walnut">
            <Sun className="h-4 w-4" aria-hidden="true" />
            <span>Preview Cove Lighting Tone on Timber &amp; Stone</span>
          </div>
          <div className="mt-3 flex flex-wrap gap-2" role="tablist" aria-label="Lighting temperature">
            {KELVIN_MOODS.map((mood, idx) => {
              const active = idx === moodIdx;
              return (
                <button
                  key={mood.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMoodIdx(idx)}
                  className={`min-h-[38px] rounded-sm px-3.5 py-1.5 font-mono text-xs transition active:scale-[0.98] ${
                    active
                      ? 'bg-charcoal text-ivory'
                      : 'border border-hairline bg-white text-charcoal hover:border-walnut/50'
                  }`}
                >
                  {mood.label}
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs text-charcoal/75">{current.note}</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-12 gap-4 md:col-span-6">
        <div className="col-span-6 aspect-[3/4] overflow-hidden rounded-sm border border-hairline">
          <AssetVideo
            id="B03-018"
            preload="none"
            label="Illuminated marble-effect feature wall with vertical wood slats"
          />
        </div>
        <div className="relative col-span-6 aspect-[3/4] overflow-hidden rounded-sm border border-hairline">
          <AssetImage
            id="B02-010"
            fill
            sizes="(max-width: 768px) 48vw, 24vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-colors duration-500"
            style={{ backgroundColor: current.wash, mixBlendMode: 'multiply' }}
          />
        </div>
      </div>
    </div>
  );
}
