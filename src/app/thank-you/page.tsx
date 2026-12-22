import Link from 'next/link';
import type { Metadata } from 'next';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { BUSINESS } from '@/data/business';

export const metadata: Metadata = {
  title: 'Enquiry Received | Chowdhury Designer',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-start justify-center px-5 pt-28 pb-20 md:px-10">
      <CheckCircle2 className="h-10 w-10 text-walnut" aria-hidden="true" />
      <h1 className="mt-4 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
        Thank you for reaching out.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-charcoal/80">
        Your consultation request has been received by {BUSINESS.name}. We will review your
        project location and requirements and follow up using the contact details you provided.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/projects"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-charcoal px-6 py-3 text-sm font-medium text-ivory transition hover:bg-charcoal/90"
        >
          <span>Explore Our Work</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/services"
          className="inline-flex min-h-[46px] items-center rounded-sm border border-charcoal/25 px-6 py-3 text-sm font-medium text-charcoal transition hover:bg-ivory-warm"
        >
          Browse Services
        </Link>
      </div>
    </section>
  );
}
