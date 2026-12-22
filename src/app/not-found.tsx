import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-[1380px] flex-col items-start justify-center px-5 pt-28 pb-20 md:px-10">
      <p className="text-xs font-semibold tracking-widest text-walnut uppercase">404</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold md:text-6xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/80">
        The page or project collection you requested could not be found. Explore our services or
        return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Link
          href="/"
          className="inline-flex min-h-[46px] items-center gap-2 rounded-sm bg-charcoal px-6 py-3 text-sm font-medium text-ivory transition hover:bg-charcoal/90"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/services"
          className="inline-flex min-h-[46px] items-center rounded-sm border border-charcoal/25 px-6 py-3 text-sm font-medium text-charcoal transition hover:bg-ivory-warm"
        >
          View Services
        </Link>
      </div>
    </section>
  );
}
