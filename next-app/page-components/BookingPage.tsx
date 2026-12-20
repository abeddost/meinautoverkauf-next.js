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
      <main className="flex-grow py-3 sm:py-6 lg:py-5 px-4 sm:px-5 lg:px-6">
        <div className="container mx-auto px-0 sm:px-2 py-3 sm:py-6 lg:py-7">
          <BookingStep
            estimationId={estimationId}
            onComplete={() => router.replace('/vielen-dank')}
            onBack={() => {
              if (typeof window !== 'undefined') {
                sessionStorage.setItem(
                  'valuation_result',
                  JSON.stringify({ carDetails, valuation, estimationId }),
                );
              }
              router.replace('/bewertung-ergebnis');
            }}
          />
        </div>
      </main>
      <Footer showBrandLinks={false} />
    </div>
  );
};

export default BookingPage;
