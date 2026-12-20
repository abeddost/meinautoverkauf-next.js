import type { Metadata } from 'next';
import RatgeberContent from '@/page-components/Ratgeber';
import { GuideIntro } from '@/components/MarketingIntros';

export const metadata: Metadata = {
  title: 'Ratgeber: Gebrauchtwagen verkaufen – Alles was Sie wissen müssen',
  description:
    'Unser Ratgeber erklärt Schritt für Schritt, wie Sie Ihr Auto sicher, rechtssicher und zum besten Preis verkaufen.',
  alternates: { canonical: '/ratgeber' },
};

export default function RatgeberRoute() {
  return (
    <>
      <GuideIntro />
      <RatgeberContent />
    </>
  );
}
