import React from 'react';
import { CarDetails, ValuationResult } from '@/types';

interface ValuationResultsProps {
  valuation: ValuationResult;
  carDetails: CarDetails;
  onNext: () => void;
  onBack: () => void;
  isSubmitting?: boolean;
  canBook?: boolean;
}

const ValuationResults: React.FC<ValuationResultsProps> = ({
  valuation,
  carDetails,
  onNext,
  onBack,
  isSubmitting,
  canBook = true,
}) => {
  const formatPrice = (val: number) =>
    new Intl.NumberFormat('de-DE', {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(val);

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={onBack} className="mb-5 text-sm font-medium hover:underline">
        ← Zurück zur Fahrzeugbewertung
      </button>
      <section className="funnel-panel">
        <p className="font-medium text-slate-600">
          {carDetails.brand} {carDetails.model} · {carDetails.year}
        </p>
        <h1 className="mt-2">Ihre Preiseinschätzung</h1>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:items-center">
          <div className="bg-brand-dark text-white p-6 sm:p-8 rounded-2xl">
            <p className="text-sm">Geschätzter Wert</p>
            <p className="mt-1 mb-6 text-brand-orange text-4xl font-semibold tracking-tight tnum">
              {formatPrice(valuation.estimatedPrice)}
            </p>
            <p className="text-sm text-slate-300">Unverbindliche Preisspanne</p>
            <p className="mt-1 text-xl font-semibold tnum">
              {formatPrice(valuation.priceRange.min)} – {formatPrice(valuation.priceRange.max)}
            </p>
          </div>
          <p className="text-slate-700 leading-relaxed">{valuation.explanation}</p>
        </div>
        <div className="mt-7 pt-6 border-t border-slate-200">
          <h2 className="text-xl font-semibold tracking-tight">So geht es weiter</h2>
          <p className="mt-2 text-slate-600">
            Wir prüfen Ihr Fahrzeug vor Ort und nennen Ihnen den verbindlichen Preis. Wenn Sie verkaufen,
            übernehmen wir die Abmeldung kostenlos.
          </p>
          <button
            onClick={onNext}
            disabled={isSubmitting || !canBook}
            aria-busy={isSubmitting}
            className="astra-button w-full mt-6"
          >
            Termin zur Fahrzeugprüfung buchen
          </button>
        </div>
      </section>
    </div>
  );
};

export default ValuationResults;
