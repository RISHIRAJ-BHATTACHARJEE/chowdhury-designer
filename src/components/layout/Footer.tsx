import Link from 'next/link';
import Image from 'next/image';
import { Mail, Instagram, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES } from '@/data/services';
import { buildWhatsAppUrl, getContactConfig } from '@/lib/contact';

export function Footer() {
  const contact = getContactConfig();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-hairline-dark bg-charcoal pb-24 text-ivory md:pb-12">
      <div className="mx-auto max-w-[1380px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-10 w-10 overflow-hidden rounded-sm border border-ivory/20 bg-ivory">
                <Image
                  src="/media/brand/logo.webp"
                  alt="Chowdhury Designer logo"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="font-serif text-2xl font-semibold tracking-tight">
                {BUSINESS.name}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/75">
              {BUSINESS.tagline} Interior design and execution based in {BUSINESS.locationLabel},
              serving Assam, Arunachal Pradesh, Nagaland and Northeast India.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-ivory/20 px-3.5 py-2 text-xs font-medium text-ivory transition hover:border-champagne hover:text-champagne"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{contact.email}</span>
              </a>
              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-ivory/20 px-3.5 py-2 text-xs font-medium text-ivory transition hover:border-champagne hover:text-champagne"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{BUSINESS.instagramHandle}</span>
              </a>
              {contact.phoneE164 && (
                <a
                  href={`tel:${contact.phoneE164}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-ivory/20 px-3.5 py-2 text-xs font-medium text-ivory transition hover:border-champagne hover:text-champagne"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call {contact.phoneE164}</span>
                </a>
              )}
              {contact.whatsappE164 && (
                <a
                  href={buildWhatsAppUrl(contact.whatsappE164)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-sm border border-ivory/20 px-3.5 py-2 text-xs font-medium text-ivory transition hover:border-champagne hover:text-champagne"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-champagne uppercase">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              {SERVICES.map((svc) => (
                <li key={svc.slug}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="transition hover:text-champagne"
                  >
                    {svc.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-widest text-champagne uppercase">
              Studio & Enquiries
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link href="/about" className="transition hover:text-champagne">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-champagne">
                  Featured Work & Collections
                </Link>
              </li>
              <li>
                <Link href="/our-process" className="transition hover:text-champagne">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-champagne">
                  Request a Consultation
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="transition hover:text-champagne">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/10 pt-8 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p>Tinsukia, Assam · Serving Northeast India</p>
        </div>
      </div>
    </footer>
  );
}
