import React from 'react';
import { CarDetails, ValuationResult } from '@/types';
import { Arrow } from './Arrow';
import { TrustNote } from './Courtyard';

interface ValuationResultsProps {
  valuation: ValuationResult;
  carDetails: CarDetails;
  onNext: () => void;
  isSubmitting?: boolean;
  canBook?: boolean;
}

const euros = new Intl.NumberFormat('de-DE', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
});

export default function ValuationResults({
  valuation,
  carDetails,
  onNext,
  isSubmitting,
  canBook = true,
}: ValuationResultsProps) {
  const {
    estimatedPrice,
    priceRange: { min, max },
  } = valuation;
  const position = max > min ? Math.max(0, Math.min(1, (estimatedPrice - min) / (max - min))) : 0.5;

  return (
    <section className="price-result">
      <div className="assessment-done">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="10" fill="#daefe4" />
          <path d="m5 10 3 3 7-7" stroke="currentColor" strokeWidth="2" />
        </svg>
        Bewertung abgeschlossen
      </div>
      <h1>Ihr Fahrzeugwert</h1>
      <p className="assessed-car">
        {carDetails.brand} {carDetails.model} {carDetails.variant} · {carDetails.year}
      </p>
      <div className="result-columns">
        <div className="price-box tnum">
          Geschätzter Wert
          <strong>{euros.format(estimatedPrice)}</strong>
          Unverbindliche Preisspanne
          <div className="price-track" aria-hidden="true">
            <span style={{ left: `${position * 100}%` }} />
          </div>
          <div className="price-limits">
            <span>{euros.format(min)}</span>
            <span>{euros.format(max)}</span>
          </div>
        </div>
        <div>
          <h2>Wie geht es weiter?</h2>
          <p>
            Wir prüfen Ihr Auto vor Ort und nennen Ihnen den verbindlichen Kaufpreis. Sie entscheiden dann, ob
            Sie verkaufen.
          </p>
          <button
            type="button"
            onClick={onNext}
            disabled={isSubmitting || !canBook}
            aria-busy={isSubmitting}
            className="astra-button"
          >
            Termin zur Prüfung wählen <Arrow />
          </button>
          <TrustNote>Keine Verkaufsverpflichtung</TrustNote>
        </div>
      </div>
    </section>
  );
}
