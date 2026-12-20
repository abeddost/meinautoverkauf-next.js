'use client';

import React from 'react';
import DesignerCredit from '@/components/DesignerCredit';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { COOKIE_SETTINGS_OPEN_EVENT } from '@/lib/consent';
import { CITY_PAGES } from '@/lib/cityPages';
import { BRAND_LINKS, MARKEN_OVERVIEW_PATH } from '@/lib/brandLinks';

interface FooterProps {
  showBrandLinks?: boolean;
}

const Footer: React.FC<FooterProps> = ({ showBrandLinks = true }) => {
  const isHomepage = usePathname() === '/';
  const currentYear = new Date().getFullYear();

  const serviceLinks = [
    { href: '/auto-bewerten', label: 'Auto bewerten' },
    { href: '/auto-verkaufen', label: 'Auto verkaufen' },
    { href: '/vorteile', label: 'Ihre Vorteile' },
    { href: '/ratgeber', label: 'Verkaufs-Ratgeber' },
  ];

  const locationLinks = CITY_PAGES.slice(0, 3);
  const brandLinks = [...BRAND_LINKS].sort((a, b) => a.order - b.order);

  const headingClass = 'text-white font-semibold text-lg tracking-tight mb-4';
  const linkClass =
    'inline-flex min-h-[36px] items-center gap-2 text-sm font-medium transition-all hover:text-brand-orange hover:translate-x-1';
  const moreLinkClass =
    'mt-2 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-500/50 bg-white/5 px-3 text-xs font-semibold text-slate-300 transition-all hover:border-brand-orange hover:bg-white/10 hover:text-brand-orange';
  const Arrow = () => (
    <span className="text-brand-orange" aria-hidden="true">
      →
    </span>
  );

  return (
    <footer className="relative overflow-hidden bg-brand-dark text-slate-300">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative mx-auto max-w-[1328px] px-5 lg:px-10 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-3">
            <Link
              href="/"
              aria-label="Zur Startseite"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-block"
            >
              <img
                src="/logo-white-295.webp"
                srcSet="/logo-white-295.webp 295w, /logo-white.webp 700w"
                sizes="200px"
                alt="MeinAutoVerkauf.de"
                className="h-14 w-auto"
                width={1260}
                height={410}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              Wir kaufen Gebrauchtwagen von Privatpersonen. Bewertung online, Prüfung und Kaufvertrag vor Ort, Abmeldung kostenlos.
            </p>
            {!isHomepage && (
              <address className="mt-5 not-italic text-sm leading-relaxed text-slate-300">
                Autohaus HF – Inhaber Idris Sarwari
                <br />
                Am Kümmerling 41a, 55294 Bodenheim
              </address>
            )}
            <p className="mt-4 text-sm">
              <a href="tel:+491782415897" className="tnum text-base font-black text-white hover:text-brand-orange transition-colors">
                0178 2415897
              </a>
              <br />
              <a href="mailto:info@meinautoverkauf.de" className="font-bold text-slate-200 hover:text-brand-orange transition-colors">
                info@meinautoverkauf.de
              </a>
            </p>
          </div>

          <nav aria-label="Service" className="lg:col-span-2">
            <h2 className={headingClass}>Service</h2>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    <Arrow />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Standorte" className="lg:col-span-3">
            <h2 className={headingClass}>Standorte</h2>
            <ul>
              {locationLinks.map((link) => (
                <li key={link.path}>
                  <Link href={link.path} className={linkClass}>
                    <Arrow />
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/standorte" className={moreLinkClass}>
                  + viele weitere Orte
                </Link>
              </li>
            </ul>
          </nav>

          {showBrandLinks && (
            <nav aria-label="Marken" className="sm:col-span-2 lg:col-span-4">
              <h2 className={headingClass}>Marken</h2>
              <ul className="grid grid-cols-2 gap-x-6">
                {brandLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      <Arrow />
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="col-span-2">
                  <Link href={MARKEN_OVERVIEW_PATH} className={moreLinkClass}>
                    + alle Marken im Überblick
                  </Link>
                </li>
              </ul>
            </nav>
          )}
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm font-bold text-slate-400 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <span className="tnum">&copy; {currentYear} Meinautoverkauf.de</span>
            <Link href="/impressum" className="inline-flex min-h-[44px] items-center hover:text-brand-orange transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="inline-flex min-h-[44px] items-center hover:text-brand-orange transition-colors">
              Datenschutz
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event(COOKIE_SETTINGS_OPEN_EVENT))}
              className="inline-flex min-h-[44px] items-center hover:text-brand-orange transition-colors"
            >
              Cookie-Einstellungen
            </button>
          </div>
          <span className="text-slate-300">
            <DesignerCredit site="meinautoverkauf" />
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
