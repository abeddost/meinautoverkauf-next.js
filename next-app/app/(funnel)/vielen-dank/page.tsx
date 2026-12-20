import type { Metadata } from 'next';
import ConfirmationPage from '@/page-components/ConfirmationPage';

export const metadata: Metadata = {
  title: 'Vielen Dank!',
  description: 'Ihr Termin zur Fahrzeugprüfung ist gespeichert.',
  robots: { index: false, follow: false },
};

export default function VielenDankRoute() {
  return <ConfirmationPage />;
}
