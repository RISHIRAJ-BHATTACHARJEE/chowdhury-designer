import { BUSINESS } from '@/data/business';
import { buildPageMetadata } from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Privacy Policy | Chowdhury Designer',
  description:
    'Privacy policy for project consultation enquiries submitted to Chowdhury Designer.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 pt-32 pb-20 md:px-10">
      <p className="text-xs font-semibold tracking-widest text-walnut uppercase">Legal Draft</p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-charcoal md:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-stone">
        Draft policy prepared for {BUSINESS.name} ({BUSINESS.locationLabel}). Confirm retention
        periods and legal review prior to public launch.
      </p>

      <div className="mt-10 space-y-6 text-sm leading-relaxed text-charcoal/85">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            1. Information We Collect
          </h2>
          <p className="mt-2">
            When you submit a consultation enquiry through this website, we collect the details you
            provide—such as your full name, mobile number, optional email address, project
            location, property type, service of interest, optional budget/timeline estimates, and
            project brief.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            2. How We Use Your Information
          </h2>
          <p className="mt-2">
            Your enquiry details are used solely to review your project requirements, confirm
            service availability in your location, and contact you regarding your consultation or
            quotation request. We do not sell or rent your personal data to third parties.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">
            3. Storage, Security &amp; Analytics
          </h2>
          <p className="mt-2">
            Live enquiries are stored in a secured database with restricted server-only access and
            forwarded to our confirmed business email ({BUSINESS.email}). Optional website
            analytics, if enabled, are configured without personal form field values.
          </p>
        </div>

        <div>
          <h2 className="font-serif text-2xl font-semibold text-charcoal">4. Contact</h2>
          <p className="mt-2">
            To request updates or deletion of your enquiry details, email{' '}
            <a href={`mailto:${BUSINESS.email}`} className="underline hover:text-walnut">
              {BUSINESS.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
