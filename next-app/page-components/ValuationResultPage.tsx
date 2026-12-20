'use client';

import React, { useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import ValuationResults from '@/components/ValuationResults';
import { CarDetails, ValuationResult } from '@/types';
import { submitEstimation } from '@/lib/supabaseFunctions';
import { consumePendingPhotoPromise } from '@/lib/pendingPhotoUpload';
import Footer from '@/components/Footer';
import { applyWunschpreisRule } from '@/lib/wunschpreis';

const ValuationResultPage: React.FC = () => {
  const router = useRouter();

  // Hydration-safe mount gate
  const [mounted, setMounted] = useState(false);
  const [carDetails, setCarDetails] = useState<CarDetails | undefined>(undefined);
  const [rawValuation, setRawValuation] = useState<ValuationResult | undefined>(undefined);
  const [estimationId, setEstimationId] = useState<string | null>(null);

  const valuation =
    rawValuation && carDetails ? applyWunschpreisRule(rawValuation, carDetails.desiredPrice) : rawValuation;

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(true);
  const submittedRef = useRef(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const raw = sessionStorage.getItem('valuation_result');
      if (raw) {
        const parsed = JSON.parse(raw) as {
          carDetails?: CarDetails;
          valuation?: ValuationResult;
          estimationId?: string;
          saved?: boolean;
        };
        setCarDetails(parsed.carDetails);
        setRawValuation(parsed.valuation);
        setEstimationId(parsed.estimationId ?? null);
        // Returning from appointment selection must not submit or email the lead twice.
        if (parsed.saved && parsed.estimationId) {
          submittedRef.current = true;
          setSubmitting(false);
        }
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

  useEffect(() => {
    if (!carDetails || !valuation || submittedRef.current) return;
    submittedRef.current = true;
    setSubmitting(true);
    setSubmitError(null);

    // If estimationId was passed from AnalyzingPage (partial save), photos were
    // already consumed there — pass an empty array so we don't double-upload.
    const photoPromise = estimationId
      ? Promise.resolve([] as { storagePath: string }[])
      : consumePendingPhotoPromise();

    photoPromise
      .then((pendingPhotoPaths) => {
        const body = {
          customer: {
            firstName: carDetails.firstName,
            lastName: carDetails.lastName,
            email: carDetails.email,
            phone: carDetails.phone,
          },
          car: {
            brand: carDetails.brand,
            model: carDetails.model,
            variant: carDetails.variant || carDetails.model || undefined,
            year: carDetails.year,
            mileage: carDetails.mileage,
            fuelType: carDetails.fuelType,
            transmission: carDetails.transmission,
            power: carDetails.power,
            bodyType: carDetails.bodyType,
            condition: carDetails.condition,
            desiredPrice: carDetails.desiredPrice || undefined,
            vin: carDetails.vin,
            doors: carDetails.doors,
            postalCode: carDetails.postalCode,
            color: carDetails.color,
            knownDamages: carDetails.knownDamages || undefined,
            tuv: carDetails.tuv,
            vorbesitzer: carDetails.vorbesitzer,
            letzteInspektion: carDetails.letzteInspektion,
          },
          valuation: {
            estimatedPrice: valuation.estimatedPrice,
            priceRange: valuation.priceRange,
            explanation: valuation.explanation,
            marketTrend: valuation.marketTrend,
            sources: valuation.sources,
          },
          photos: pendingPhotoPaths,
          // If we already saved a partial lead, update it instead of inserting
          ...(estimationId ? { estimationId } : {}),
        };

        return submitEstimation(body);
      })
      .then(({ data, error, status }) => {
        if (data?.estimationId) {
          setEstimationId(data.estimationId);
          sessionStorage.setItem(
            'valuation_result',
            JSON.stringify({ carDetails, valuation, estimationId: data.estimationId, saved: true })
          );
        } else {
          setSubmitError(
            status === 429
              ? 'Zu viele Anfragen. Bitte kurz warten und Seite neu laden.'
              : (error?.error ??
                  'Speichern fehlgeschlagen. Bitte laden Sie die Seite neu, um einen Termin zu buchen.')
          );
        }
      })
      .catch(() =>
        setSubmitError('Speichern fehlgeschlagen. Bitte laden Sie die Seite neu, um einen Termin zu buchen.')
      )
      .finally(() => setSubmitting(false));
  }, [carDetails, valuation, estimationId]);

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
        <div className="valuation-panel result-panel">
          {submitError && (
            <div
              role="alert"
              className="mb-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 font-semibold"
            >
              {submitError}
            </div>
          )}
          <ValuationResults
            valuation={valuation}
            carDetails={carDetails}
            onNext={() => {
              if (typeof window !== 'undefined') {
                sessionStorage.setItem(
                  'booking_data',
                  JSON.stringify({ carDetails, valuation, estimationId })
                );
              }
              router.push('/termin-buchen');
            }}
            canBook={Boolean(estimationId) && !submitError}
            isSubmitting={submitting}
          />
          <details className="price-notes">
            <summary>Details zur Bewertung</summary>
            {valuation.explanation && <p>{valuation.explanation}</p>}
            <button type="button" className="result-back" onClick={() => router.replace('/auto-bewerten')}>
              Neues Fahrzeug bewerten
            </button>
          </details>
        </div>
      </main>
      <Footer showBrandLinks={false} />
    </div>
  );
};

export default ValuationResultPage;
