import type { Metadata } from 'next';
import Link from 'next/link';
import { BRAND_LINKS, MARKEN_OVERVIEW_PATH } from '@/lib/brandLinks';
import { SERVICE_LANDINGS } from '@/lib/serviceLandingContent';
import ValuationBand from '@/components/ValuationBand';

const ORDERED_BRAND_LINKS = [...BRAND_LINKS].sort((a, b) => a.order - b.order);

export const metadata: Metadata = {
  title: 'Marken im Autoankauf – Alle Ankaufseiten im Überblick',
  description:
    'Alle markenspezifischen Autoankauf-Seiten im Überblick. Finden Sie die passende Ankaufseite für Ihre Marke.',
  alternates: { canonical: MARKEN_OVERVIEW_PATH },
};

export default function MarkenRoute() {
  return (
    <div className="bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 py-12 lg:py-16 max-w-6xl">
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <span className="text-brand-orange-contrast font-bold uppercase tracking-[0.12em] text-sm mb-4 block">Marken</span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-dark leading-tight tracking-tight mb-6">
            Autoankauf nach Marke
          </h1>
          <p className="text-lg text-slate-600 font-medium leading-relaxed">
            Wählen Sie Ihre Automarke und erfahren Sie, worauf es beim Verkauf ankommt.
          </p>
        </div>

        <nav aria-label="Markenseiten" className="max-w-4xl mx-auto">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {ORDERED_BRAND_LINKS.map((brand) => (
              <li key={brand.href}>
                <Link
                  href={brand.href}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base font-bold text-slate-700 shadow-sm transition-all hover:border-brand-orange hover:text-brand-orange-contrast hover:-translate-y-0.5"
                >
                  {brand.label}
                  <span className="text-brand-orange transition-transform group-hover:translate-x-0.5">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ValuationBand layout="inline" />

        <section className="max-w-4xl mx-auto mt-12">
          <h2 className="text-xl lg:text-2xl font-black text-brand-dark mb-3">Ankauf nach Fahrzeugtyp und Situation</h2>
          <p className="text-slate-600 font-medium leading-relaxed mb-5">
            Unabhängig von der Marke: Diese Seiten erklären den Verkauf für besondere Fahrzeuge und typische Verkaufssituationen.
          </p>
          <nav aria-label="Ankauf nach Fahrzeugtyp und Situation">
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_LANDINGS.map((service) => (
                <li key={service.landing.canonicalPath}>
                  <Link
                    href={service.landing.canonicalPath}
                    className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 text-base font-bold text-slate-700 shadow-sm transition-all hover:border-brand-orange hover:text-brand-orange-contrast hover:-translate-y-0.5"
                  >
                    {service.hubLabel}
                    <span className="text-brand-orange transition-transform group-hover:translate-x-0.5">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <div className="max-w-4xl mx-auto mt-10 rounded-3xl border border-orange-200 bg-orange-50/70 p-6 lg:p-8">
          <h2 className="text-xl font-black text-brand-dark mb-3">Sie suchen eine modellgenaue Seite?</h2>
          <p className="text-slate-700 font-medium mb-4">
            Neben Markenseiten finden Sie auch spezifische Ankaufseiten für stark nachgefragte Modelle mit detaillierten Problem- und Timinghinweisen.
          </p>
          <Link
            href="/modelle"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-orange text-white px-5 py-2.5 font-bold hover:bg-orange-600 transition-colors"
          >
            Zu den Modellseiten
          </Link>
        </div>
      </div>
    </div>
  );
}
