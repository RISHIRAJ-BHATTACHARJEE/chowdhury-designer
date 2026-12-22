'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS } from '@/data/business';

const CITY_NOTES: Record<string, string> = {
  Tinsukia: 'Home base — direct consultations, site visits and coordinated execution.',
  Dibrugarh: 'Neighbouring Upper Assam district — regular residential and commercial consultations.',
  Sivasagar: 'Upper Assam coverage — confirm site schedule during consultation.',
  Jorhat: 'Upper Assam coverage — ceiling, lighting and turnkey project discussions.',
  Guwahati: 'Regional Assam enquiries — confirm scope and mobilisation during consultation.',
  Itanagar: 'Arunachal Pradesh coverage — confirm site access and project timeline.',
  Pasighat: 'East Siang, Arunachal Pradesh — confirm availability during consultation.',
  Dimapur: 'Nagaland coverage — residential and commercial project enquiries.',
  Kohima: 'Nagaland coverage — confirm site feasibility and schedule.',
};

export function CoverageExplorer() {
  const [selectedCity, setSelectedCity] = useState<string>('Tinsukia');

  return (
    <div className="border-t border-hairline pt-6 md:border-l md:border-t-0 md:pl-10 md:pt-0">
      <div className="flex items-center gap-2 text-xs font-medium text-walnut">
        <MapPin className="h-4 w-4" aria-hidden="true" />
        <span>Select a city to check regional consultation flow</span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {BUSINESS.coverageCities.map((city) => {
          const active = city === selectedCity;
          return (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              aria-pressed={active}
              className={`min-h-[38px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition active:scale-[0.98] ${
                active
                  ? 'bg-charcoal text-ivory'
                  : 'border border-hairline bg-white text-charcoal hover:border-walnut/50'
              }`}
            >
              {city}
            </button>
          );
        })}
      </div>

      <div className="mt-6 border-t border-hairline pt-5">
        <p className="font-serif text-xl font-semibold text-charcoal">{selectedCity}</p>
        <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
          {CITY_NOTES[selectedCity] ||
            'Serving Northeast India; site availability is confirmed during consultation.'}
        </p>
        <Link
          href={`/contact?location=${encodeURIComponent(selectedCity)}`}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-walnut hover:underline"
        >
          <span>Request consultation for {selectedCity}</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <p className="mt-6 text-xs text-stone">
        Coverage across {BUSINESS.coverageStates.join(', ')}.
      </p>
    </div>
  );
}
