import { Mail, Instagram, MapPin, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { buildWhatsAppUrl, getContactConfig } from '@/lib/contact';
import { buildPageMetadata, getBreadcrumbJsonLd } from '@/lib/seo';
import { ProjectEnquiryForm } from '@/components/forms/ProjectEnquiryForm';

export const metadata = buildPageMetadata({
  title: 'Contact & Request a Consultation | Chowdhury Designer',
  description:
    'Request an interior design or gypsum ceiling consultation with Chowdhury Designer in Tinsukia, Assam. Serving Assam, Arunachal Pradesh, Nagaland and Northeast India.',
  path: '/contact',
});

interface ContactPageProps {
  searchParams: Promise<{ service?: string; project?: string; location?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const contact = getContactConfig();
  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="bg-charcoal pt-28 pb-16 text-ivory md:pt-36 md:pb-20">
        <div className="mx-auto max-w-[1380px] px-5 md:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-champagne uppercase">
            Project Consultation
          </p>
          <h1 className="mt-4 max-w-3xl font-serif text-[clamp(2.4rem,4.5vw,3.8rem)] leading-[1.08] font-semibold">
            Tell us about your space.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 md:text-lg">
            Share your project location, preferred service and requirements. We will review your
            enquiry and follow up to discuss the next steps.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto grid max-w-[1380px] gap-12 px-5 lg:grid-cols-12 lg:px-10">
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-sm border border-hairline bg-white p-6 md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Direct Contact Routes
              </h2>
              <p className="mt-2 text-sm text-charcoal/75">
                Based in {BUSINESS.locationLabel}.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-charcoal hover:text-walnut"
                >
                  <Mail className="h-4 w-4 text-walnut" aria-hidden="true" />
                  <span>{contact.email}</span>
                </a>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-charcoal hover:text-walnut"
                >
                  <Instagram className="h-4 w-4 text-walnut" aria-hidden="true" />
                  <span>{BUSINESS.instagramHandle}</span>
                </a>

                {contact.phoneE164 && (
                  <a
                    href={`tel:${contact.phoneE164}`}
                    className="flex items-center gap-3 text-charcoal hover:text-walnut"
                  >
                    <Phone className="h-4 w-4 text-walnut" aria-hidden="true" />
                    <span>{contact.phoneE164}</span>
                  </a>
                )}

                {contact.whatsappE164 && (
                  <a
                    href={buildWhatsAppUrl(contact.whatsappE164, {
                      service: params.service,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-charcoal px-4 py-2.5 text-xs font-semibold text-ivory hover:bg-charcoal/90"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-sm border border-hairline bg-white p-6 md:p-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-walnut uppercase">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>Service Area</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
                {BUSINESS.serviceAreaSummary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {BUSINESS.coverageCities.map((city) => (
                  <span
                    key={city}
                    className="rounded-sm border border-hairline bg-ivory px-2.5 py-1 text-xs text-charcoal"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-sm border border-hairline bg-white p-6 md:p-10 lg:col-span-7">
            <h2 className="font-serif text-3xl font-semibold text-charcoal">
              Project Enquiry Form
            </h2>
            <p className="mt-2 mb-6 text-sm text-charcoal/75">
              Fields marked with * are required.
            </p>
            <ProjectEnquiryForm
              defaultService={params.service}
              defaultLocation={params.location}
              projectSlug={params.project}
              sourcePage="/contact"
            />
          </div>
        </div>
      </section>
    </>
  );
}
