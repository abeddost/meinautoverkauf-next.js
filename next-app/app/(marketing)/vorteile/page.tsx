import type { Metadata } from 'next';
import VorteilePageContent from '@/page-components/VorteilePage';
import { BenefitsIntro } from '@/components/MarketingIntros';

export const metadata: Metadata = {
  title: 'Ihre Vorteile – Warum Meinautoverkauf.de?',
  description:
    'Entdecken Sie die Vorteile: Faire KI-Bewertung, keine versteckten Kosten, schnelle Auszahlung und ein persönlicher Ansprechpartner beim Autoankauf.',
  alternates: { canonical: '/vorteile' },
};

export default function VorteileRoute() {
  return (
    <>
      <BenefitsIntro />
      <VorteilePageContent />
    </>
  );
}
