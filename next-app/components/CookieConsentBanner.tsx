'use client';

import React from 'react';
import Link from 'next/link';

interface CookieConsentBannerProps {
  isVisible: boolean;
  onAccept: () => void;
  onReject: () => void;
  onOpenSettings: () => void;
}

const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({
  isVisible,
  onAccept,
  onReject,
  onOpenSettings,
}) => {
  if (!isVisible) return null;

  return (
    <section
      aria-label="Cookie-Hinweis"
      className="fixed inset-x-0 bottom-0 z-[90] bg-white border-t border-slate-200 shadow-[0_-8px_32px_#0f172a0d] text-brand-dark max-h-[85dvh] overflow-auto"
    >
      <div className="mx-auto max-w-[1328px] px-5 lg:px-10 py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-10">
        <div>
          <h2 className="text-lg tracking-tight font-semibold">Ihre Privatsphäre</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Wir nutzen Analytics und Google Ads zur Nutzungsanalyse und Erfolgsmessung nur mit Ihrer Einwilligung.
            Sie können Ihre Wahl jederzeit ändern.{' '}
            <Link href="/datenschutz" className="font-semibold underline underline-offset-2">
              Datenschutz
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap gap-2 shrink-0 text-sm font-semibold">
          <button
            type="button"
            onClick={onReject}
            className="min-h-11 flex-1 lg:flex-none rounded-lg border border-slate-300 px-3 hover:bg-slate-50"
          >
            Alle ablehnen
          </button>
          <button
            type="button"
            onClick={onOpenSettings}
            className="min-h-11 flex-1 lg:flex-none rounded-lg border border-slate-300 px-3 hover:bg-slate-50"
          >
            Einstellungen
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="min-h-11 w-full sm:w-auto rounded-lg bg-brand-orange px-4 hover:brightness-105"
          >
            Analytics &amp; Ads akzeptieren
          </button>
        </div>
      </div>
    </section>
  );
};

export default CookieConsentBanner;
