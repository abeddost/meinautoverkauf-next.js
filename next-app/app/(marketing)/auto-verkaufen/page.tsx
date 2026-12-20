import type { Metadata } from 'next';
import AutoVerkaufenContent from '@/page-components/AutoVerkaufen';
import { SellIntro } from '@/components/MarketingIntros';
import RouteHero from '@/components/RouteHero';

export const metadata: Metadata = {
  title: {
    absolute:
      'Gebrauchtwagen in Deutschland sicher online verkaufen | Meinautoverkauf.de',
  },
  description:
    'Auto sicher und stressfrei online verkaufen mit kostenloser Bewertung fairen Preisen schneller Auszahlung und einfacher Abwicklung in ganz Deutschland',
  alternates: { canonical: '/auto-verkaufen' },
};

export default function AutoVerkaufenRoute() {
  return (
    <>
      <RouteHero
        headline="Auto verkaufen in ganz Deutschland."
        subheadline="Erfahren Sie kostenlos, was Ihr Auto wert ist. Ob Sie verkaufen, entscheiden Sie nach der Prüfung vor Ort."
        accent="verkaufen"
        headlineTag="h1"
      />
      <SellIntro />
      <AutoVerkaufenContent />
    </>
  );
}
