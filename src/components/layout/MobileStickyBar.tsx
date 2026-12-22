'use client';

import Link from 'next/link';
import { Phone, MessageCircle, ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl, getContactConfig } from '@/lib/contact';
import { trackEvent } from '@/lib/analytics';

export function MobileStickyBar() {
  const contact = getContactConfig();

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-ivory/95 px-4 py-2.5 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <Link
          href="/contact"
          onClick={() => trackEvent('cta_clicked', { location: 'mobile_sticky_bar' })}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-sm bg-charcoal px-4 py-2.5 text-sm font-medium text-ivory"
        >
          <span>Request a Consultation</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {contact.phoneE164 && (
          <a
            href={`tel:${contact.phoneE164}`}
            onClick={() => trackEvent('call_clicked', { location: 'mobile_sticky_bar' })}
            aria-label="Call Chowdhury Designer"
            className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-sm border border-charcoal/25 bg-ivory text-charcoal"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
          </a>
        )}

        {contact.whatsappE164 && (
          <a
            href={buildWhatsAppUrl(contact.whatsappE164)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_clicked', { location: 'mobile_sticky_bar' })}
            aria-label="Chat on WhatsApp"
            className="inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-sm border border-charcoal/25 bg-ivory text-charcoal"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
