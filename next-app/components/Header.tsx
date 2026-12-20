'use client';

import { Arrow } from './Arrow';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { requestBrandPicker } from '@/lib/brandPicker';

const links = [
  ['/auto-bewerten', 'Bewertung'],
  ['/auto-verkaufen', 'Verkaufen'],
  ['/vorteile', 'Vorteile'],
  ['/ratgeber', 'Ratgeber'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const close = () => setOpen(false);
  useEffect(close, [pathname]);

  const inValuation = ['/bewertung-laeuft', '/bewertung-ergebnis', '/termin-buchen'].includes(pathname);

  const navigation = links.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      onClick={close}
      aria-current={pathname === href ? 'page' : inValuation && href === '/auto-bewerten' ? 'location' : undefined}
    >
      {label}<Arrow />
    </Link>
  ));

  const valuationHref = pathname === '/' || pathname === '/auto-bewerten' ? '#bewerten' : '/#bewerten';
  // Opens the form's brand list; without JavaScript the link still leads to the form.
  const openBrandPicker = (event: React.MouseEvent) => {
    event.preventDefault();
    close();
    requestBrandPicker(() => router.push('/#bewerten'));
  };

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          close();
          toggle.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="astra-wrap header-inner">
        <Link href="/" onClick={close} className="wordmark" aria-label="Meinautoverkauf Startseite">
          <Image priority unoptimized src="/logo.webp" width="1260" height="410" alt="meinautoverkauf.de" />
        </Link>
        <nav className="desktop-nav" aria-label="Hauptmenü">
          {navigation}
        </nav>
        <a className="header-phone" href="tel:+491782415897" aria-label="0178 2415897 anrufen">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#b53e00"
            strokeWidth="1.8"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 3H3c-1 0-1 2-1 3 1 8 8 15 16 16 2 0 3 0 3-2v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5Z" />
          </svg>
          <span>0178 2415897</span>
        </a>
        <Link className="astra-button header-cta" href={valuationHref} onClick={openBrandPicker}>
          Auto verkaufen
        </Link>
        <button
          type="button"
          className="nav-toggle"
          ref={toggle}
          aria-expanded={open}
          aria-label={open ? 'Menü schließen' : 'Menü öffnen'}
          aria-controls="mobile-nav"
          onClick={() => setOpen(!open)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <path d={open ? 'M5 5l14 14M5 19L19 5' : 'M2 8h20M2 16h20'} />
          </svg>
        </button>
      </div>
      {open && <div className="mobile-shade" onClick={close} />}
      <nav id="mobile-nav" aria-label="Mobile Navigation" hidden={!open}>
        {navigation}
        <Link className="astra-button" onClick={openBrandPicker} href={valuationHref}>
          JETZT BEWERTEN
        </Link>
      </nav>
    </header>
  );
}
