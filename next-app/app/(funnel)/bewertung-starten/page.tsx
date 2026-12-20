import type { Metadata } from 'next';
import Header from '@/components/Header';
import RouteHero from '@/components/RouteHero';

export const metadata: Metadata = {
  title: 'Auto bewerten – Fahrzeugdaten eingeben',
  description: 'Geben Sie die Daten Ihres Autos ein und erhalten Sie eine kostenlose, unverbindliche Preisspanne.',
  alternates: { canonical: '/auto-bewerten' },
  robots: { index: false, follow: true },
};

export default function BewertungStartenRoute() {
  return (
    <div className="astra min-h-screen text-brand-dark flex flex-col bg-[#f7f5f0]">
      <Header />
      <main id="inhalt" className="flex-1">
        <RouteHero
          variant="form"
          headline="Auto bewerten"
          headlineTag="h1"
          subheadline=""
          accent="bewerten"
        />
      </main>
    </div>
  );
}
