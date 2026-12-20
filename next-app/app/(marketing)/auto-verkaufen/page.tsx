import type { Metadata } from 'next';
import AutoVerkaufenContent from '@/page-components/AutoVerkaufen';
import { SellIntro } from '@/components/MarketingIntros';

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
      <SellIntro />
      <AutoVerkaufenContent />
    </>
  );
}
