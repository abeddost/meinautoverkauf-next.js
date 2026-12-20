import type { Metadata } from 'next';
import AutoBewertenWrapper from '@/components/AutoBewertenWrapper';
import ValuationBand from '@/components/ValuationBand';

export const metadata: Metadata = {
  title: 'Auto bewerten – Kostenlose KI-Sofortbewertung',
  description:
    'Auto online bewerten und sofort einen fairen Ankaufspreis erhalten. Unsere KI analysiert aktuelle Marktdaten – kostenlos, unverbindlich und in 2 Minuten.',
  alternates: { canonical: '/auto-bewerten' },
};

export default function AutoBewertenRoute() {
  return (
    <>
      <ValuationBand />
      <AutoBewertenWrapper />
    </>
  );
}
