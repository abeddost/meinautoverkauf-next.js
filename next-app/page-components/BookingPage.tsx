'use client';

import React, { useEffect, useState } from 'react';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import BookingStep from '@/components/BookingStep';
import Footer from '@/components/Footer';
import type { CarDetails, ValuationResult } from '@/types';

const BookingPage: React.FC = () => {
  const router = useRouter();

  // Hydration-safe mount gate
  const [mounted, setMounted] = useState(false);
  const [carDetails, setCarDetails] = useState<CarDetails | undefined>(undefined);
  const [valuation, setValuation] = useState<ValuationResult | undefined>(undefined);
  const [estimationId, setEstimationId] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const raw = sessionStorage.getItem('booking_data');
      if (raw) {
        const parsed = JSON.parse(raw) as {
          carDetails?: CarDetails;
          valuation?: ValuationResult;
          estimationId?: string | null;
        };
        setCarDetails(parsed.carDetails);
        setValuation(parsed.valuation);
        setEstimationId(parsed.estimationId ?? null);
      }
    } catch {
      // ignore
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    if (!carDetails || !valuation) {
      router.replace('/');
    }
  }, [mounted, carDetails, valuation, router]);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#f7f5f0] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-brand-orange border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!carDetails || !valuation) {
    return null;
  }

  return (
    <div className="astra funnel min-h-screen text-brand-dark flex flex-col">
      <Header />
      <main className="valuation-page">
        <div className="valuation-panel booking-panel">
          <BookingStep
            estimationId={estimationId}
            onComplete={() => {
              // A completed booking cannot be submitted again via browser history.
              sessionStorage.removeItem('booking_data');
              sessionStorage.removeItem('valuation_result');
              sessionStorage.removeItem('valuation_form_data');
              router.replace('/vielen-dank');
            }}
            onBack={() => router.replace('/bewertung-ergebnis')}
          />
        </div>
      </main>
      <Footer showBrandLinks={false} />
    </div>
  );
};

export default BookingPage;
