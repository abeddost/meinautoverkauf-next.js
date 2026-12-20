'use client';

import Image from 'next/image';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import Header from '@/components/Header';
import { useRouter } from 'next/navigation';
import Footer from '@/components/Footer';
import { getCarValuation, getValuationErrorMessage } from '@/geminiService';
import { CarDetails, ValuationResult } from '@/types';
import { consumePendingPartialSavePromise } from '@/lib/pendingPartialSave';

const MAX_PROGRESS_SECONDS = 18;
const VALUATION_REQUEST_ID_STORAGE_KEY = 'valuation_request_id';
// Navigate to result as soon as API returns AND at least this many seconds have elapsed.
// Keeps the animation meaningful for fast responses without forcing an 18s wait.
const MIN_UX_SECONDS = 4;

const STATUS_MESSAGES = [
  'Vergleich mit regionalen Marktpreisen',
  'Auswertung ähnlicher Fahrzeuge',
  'Analyse läuft – fast abgeschlossen',
];

const AnalyzingPage: React.FC = () => {
  const router = useRouter();

  // Hydration-safe mount gate — never read sessionStorage during SSR/first render
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState<CarDetails | undefined>(undefined);

  const [error, setError] = useState<string | null>(null);
  const [valuationResult, setValuationResult] = useState<ValuationResult | null>(null);
  const [partialEstimationId, setPartialEstimationId] = useState<string | null>(null);
  const partialSavedRef = useRef(false);
  const valuationStartRequestIdRef = useRef<string | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const createSafeId = useCallback(
    () =>
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID()
      : `${Date.now()}_${Math.random().toString(16).slice(2)}`,
    [],
  );

  const getOrCreateRequestId = useCallback((): string => {
    const existing = typeof window !== 'undefined'
      ? window.sessionStorage.getItem(VALUATION_REQUEST_ID_STORAGE_KEY)
      : null;

    if (existing?.trim()) return existing.trim();

    const nextId = createSafeId();
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(VALUATION_REQUEST_ID_STORAGE_KEY, nextId);
    }
    return nextId;
  }, [createSafeId]);

  // Mount gate: read sessionStorage only on the client after first paint
  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const raw = sessionStorage.getItem('valuation_form_data');
      setFormData(raw ? (JSON.parse(raw) as CarDetails) : undefined);
    } catch {
      setFormData(undefined);
    }
    setMounted(true);
  }, []);

  // Redirect if no form data after mount
  useEffect(() => {
    if (!mounted) return;
    if (formData) return;
    const timeout = window.setTimeout(() => {
      router.replace('/auto-bewerten');
    }, 1800);
    return () => window.clearTimeout(timeout);
  }, [mounted, formData, router]);

  // Kick off valuation API call once form data is available
  useEffect(() => {
    if (!formData) return;

    const requestId = getOrCreateRequestId();
    if (valuationStartRequestIdRef.current === requestId) return;
    valuationStartRequestIdRef.current = requestId;

    if (!partialSavedRef.current) {
      partialSavedRef.current = true;
      consumePendingPartialSavePromise()
        .then((id) => { if (id) setPartialEstimationId(id); })
        .catch(() => {});
    }

    let cancelled = false;
    getCarValuation(formData, requestId)
      .then((result: ValuationResult) => { if (!cancelled) setValuationResult(result); })
      .catch((err: unknown) => { if (!cancelled) setError(getValuationErrorMessage(err)); });

    return () => { cancelled = true; };
  }, [formData, getOrCreateRequestId]);

  // Progress timer — advances every second while waiting
  useEffect(() => {
    if (error || !formData) return;
    if (elapsedSeconds >= MAX_PROGRESS_SECONDS) return;

    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => Math.min(prev + 1, MAX_PROGRESS_SECONDS));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [elapsedSeconds, error, formData]);

  // Navigate when: API returned AND minimum UX seconds elapsed
  useEffect(() => {
    if (!formData || !valuationResult) return;
    if (elapsedSeconds < MIN_UX_SECONDS) return;

    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'valuation_result',
        JSON.stringify({
          carDetails: formData,
          valuation: valuationResult,
          estimationId: partialEstimationId,
        }),
      );
    }
    router.replace('/bewertung-ergebnis');
  }, [elapsedSeconds, formData, valuationResult, router, partialEstimationId]);

  // Show neutral loader while not yet mounted (matches SSR output exactly)
  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#f7f5f0] flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-4 border-brand-orange border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!formData) {
    return (
      <div className="astra funnel min-h-screen text-brand-dark flex flex-col">
      <Header />
        <main className="flex-grow flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
            <h1 className="text-2xl font-black text-brand-dark mb-3">Bewertung neu starten</h1>
            <p className="text-slate-600 font-medium leading-relaxed mb-6">
              Es wurden keine Fahrzeugdaten gefunden. Sie werden automatisch zur Bewertung weitergeleitet.
            </p>
            <button
              type="button"
              onClick={() => router.replace('/auto-bewerten')}
              className="px-5 py-2.5 rounded-xl bg-brand-orange text-white font-semibold hover:bg-orange-600 transition-colors"
            >
              Jetzt zur Bewertung
            </button>
          </div>
        </main>
        <Footer showBrandLinks={false} />
      </div>
    );
  }

  const progress = Math.min(elapsedSeconds / MAX_PROGRESS_SECONDS, 1);
  const activeStatus =
    progress >= 0.8
      ? 'Letzte Prüfung…'
      : STATUS_MESSAGES[Math.floor(elapsedSeconds / 4) % STATUS_MESSAGES.length];

  return (
    <div className="astra funnel min-h-screen text-brand-dark flex flex-col">
      <Header />
      <main className="flex-grow flex items-center justify-center py-8 lg:py-5 px-4">
        <div className="w-full max-w-3xl lg:max-w-2xl">
          {error ? (
            <div className="bg-white rounded-2xl shadow-lg border border-slate-200 p-8 text-center">
              <p className="text-slate-700 font-medium mb-6">{error}</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  onClick={() => router.replace('/')}
                  className="px-5 py-2.5 rounded-xl border-2 border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-colors"
                >
                  Zur Startseite
                </button>
                <button
                  type="button"
                  onClick={() => { setError(null); router.replace('/'); }}
                  className="px-5 py-2.5 rounded-xl bg-brand-orange text-white font-semibold hover:bg-orange-600 transition-colors"
                >
                  Erneut versuchen
                </button>
              </div>
            </div>
          ) : (
            <div className="funnel-panel text-center" role="status">
              <Image unoptimized src="/elements/car-valuation.webp" width="128" height="128" className="mx-auto mb-4" alt="" />
              <h1>Wir bewerten Ihr Fahrzeug</h1>
              <p className="mt-4 text-slate-600">
                Wir vergleichen Ihren {formData.brand} {formData.model} mit aktuellen Marktdaten aus Ihrer Region.
              </p>
              <div className="mt-8 mb-4 h-1.5 rounded-full bg-slate-100 overflow-hidden">
                <div className="h-full rounded-full bg-brand-orange motion-safe:transition-[width] duration-700"
                  style={{ width: `${progress * 100}%` }} />
              </div>
              <p className="font-semibold">{activeStatus}</p>
              <p className="mt-3 text-sm text-slate-600">Ihre unverbindliche Preisspanne erscheint automatisch.</p>
            </div>
          )}
        </div>
      </main>
      <Footer showBrandLinks={false} />
    </div>
  );
};

export default AnalyzingPage;
