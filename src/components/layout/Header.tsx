'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS } from '@/data/business';
import { SERVICES } from '@/data/services';
import { trackEvent } from '@/lib/analytics';

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuCloseRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    menuCloseRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const darkSurface = isHome && !scrolled;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        darkSurface
          ? 'border-b border-ivory/10 bg-charcoal/85 text-ivory backdrop-blur-md'
          : 'border-b border-hairline bg-ivory/95 text-charcoal backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1380px] items-center justify-between px-5 md:px-10">
        <Link
          href="/"
          className="flex items-center gap-3 focus-visible:outline-offset-4"
          aria-label={`${BUSINESS.name} — Home`}
        >
          <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-sm border border-current/15 bg-ivory">
            <Image
              src="/media/brand/logo.webp"
              alt="Chowdhury Designer logo"
              width={36}
              height={36}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-tight md:text-[22px]">
              {BUSINESS.name}
            </span>
            <span
              className={`text-[11px] tracking-wider uppercase ${
                darkSurface ? 'text-champagne' : 'text-walnut'
              }`}
            >
              Tinsukia · Assam
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          <Link
            href="/"
            className={`text-sm font-medium transition hover:opacity-75 ${
              pathname === '/' ? 'underline underline-offset-8' : ''
            }`}
          >
            Home
          </Link>
          <Link
            href="/about"
            className={`text-sm font-medium transition hover:opacity-75 ${
              pathname === '/about' ? 'underline underline-offset-8' : ''
            }`}
          >
            About
          </Link>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-sm font-medium transition hover:opacity-75 ${
                pathname.startsWith('/services') ? 'underline underline-offset-8' : ''
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-72 rounded-md border border-hairline bg-ivory p-2 text-charcoal shadow-xl">
                <Link
                  href="/services"
                  className="block rounded px-3 py-2 text-xs font-semibold tracking-wider text-walnut uppercase hover:bg-ivory-warm"
                >
                  All 7 Services Overview
                </Link>
                <div className="my-1 border-t border-hairline" />
                {SERVICES.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    className="block rounded px-3 py-2 text-sm text-charcoal transition hover:bg-ivory-warm"
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/projects"
            className={`text-sm font-medium transition hover:opacity-75 ${
              pathname.startsWith('/projects') ? 'underline underline-offset-8' : ''
            }`}
          >
            Projects
          </Link>
          <Link
            href="/our-process"
            className={`text-sm font-medium transition hover:opacity-75 ${
              pathname === '/our-process' ? 'underline underline-offset-8' : ''
            }`}
          >
            Our Process
          </Link>
          <Link
            href="/contact"
            className={`text-sm font-medium transition hover:opacity-75 ${
              pathname === '/contact' ? 'underline underline-offset-8' : ''
            }`}
          >
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/contact"
            onClick={() => trackEvent('cta_clicked', { location: 'header' })}
            className={`inline-flex min-h-[42px] items-center justify-center rounded-sm px-5 py-2.5 text-sm font-medium transition ${
              darkSurface
                ? 'bg-champagne text-charcoal hover:bg-champagne/90'
                : 'bg-charcoal text-ivory hover:bg-charcoal/90'
            }`}
          >
            Request a Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-current/20 lg:hidden"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile full-width drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-charcoal text-ivory lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex h-18 items-center justify-between border-b border-ivory/10 px-5">
            <span className="font-serif text-xl font-semibold">{BUSINESS.name}</span>
            <button
              ref={menuCloseRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ivory/20 text-ivory"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile menu">
            <ul className="space-y-4">
              <li>
                <Link href="/" className="block py-1 font-serif text-2xl">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="block py-1 font-serif text-2xl">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="block py-1 font-serif text-2xl">
                  Services
                </Link>
                <ul className="mt-2 space-y-2 border-l border-ivory/20 pl-4">
                  {SERVICES.map((svc) => (
                    <li key={svc.slug}>
                      <Link
                        href={`/services/${svc.slug}`}
                        className="block py-1 text-sm text-ivory/80 hover:text-champagne"
                      >
                        {svc.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li>
                <Link href="/projects" className="block py-1 font-serif text-2xl">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/our-process" className="block py-1 font-serif text-2xl">
                  Our Process
                </Link>
              </li>
              <li>
                <Link href="/contact" className="block py-1 font-serif text-2xl">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="border-t border-ivory/10 p-6">
            <Link
              href="/contact"
              className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-champagne px-5 py-3 text-sm font-semibold text-charcoal"
            >
              Request a Consultation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
