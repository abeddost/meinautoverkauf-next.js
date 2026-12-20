'use client';

import React, { useRef, useState } from 'react';
import { Arrow } from './Arrow';
import { bookAppointment } from '@/lib/supabaseFunctions';

interface BookingStepProps {
  estimationId: string | null;
  onComplete: () => void;
  onBack: () => void;
}

const dropOffLocations = [
  {
    id: 'bodenheim',
    name: 'Bodenheim',
    address: 'Am Kümmerling 41a, 55294 Bodenheim',
  },
  {
    id: 'ruesselsheim',
    name: 'Rüsselsheim',
    address: 'Wormser Str. 8b, 65428 Rüsselsheim am Main',
  },
  {
    id: 'wiesbaden',
    name: 'Wiesbaden',
    address: 'Boelckestraße 58A, 55252 Wiesbaden',
  },
] as const;

const timeSlots = Array.from({ length: 17 }, (_, index) => {
  const totalMinutes = 10 * 60 + index * 30;
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const minutes = String(totalMinutes % 60).padStart(2, '0');
  return `${hours}:${minutes}`;
});

const commonTimes = ['10:00', '10:30', '11:30', '14:00', '15:30', '16:00'];
const monthLabel = new Intl.DateTimeFormat('de-DE', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const dayLabel = new Intl.DateTimeFormat('de-DE', { weekday: 'short', timeZone: 'UTC' });
const fullDate = new Intl.DateTimeFormat('de-DE', { dateStyle: 'full', timeZone: 'UTC' });

// Treat appointments as calendar dates in Germany, including for visitors in other time zones.
function addDays(date: string, count: number) {
  const next = new Date(date + 'T00:00:00Z');
  next.setUTCDate(next.getUTCDate() + count);
  return next.toISOString().slice(0, 10);
}

function earliestDate() {
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());
  return addDays(today, 1);
}

const BookingStep: React.FC<BookingStepProps> = ({ estimationId, onComplete, onBack }) => {
  const [dropOffLocation, setDropOffLocation] = useState<(typeof dropOffLocations)[number]['id'] | null>(
    null
  );
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [conflict, setConflict] = useState(false);
  const inFlight = useRef(false);
  const [first, setFirst] = useState(earliestDate);
  const [expanded, setExpanded] = useState(false);
  const location = dropOffLocations.find((item) => item.id === dropOffLocation);
  const days = Array.from({ length: 5 }, (_, i) => addDays(first, i));
  const month = monthLabel.format(new Date(first));
  const lastMonth = monthLabel.format(new Date(days[4]));
  const minDate = earliestDate();

  function goToDay(next: string) {
    setFirst(next < minDate ? minDate : next);
    setDate('');
  }

  const isSubmitDisabled = !dropOffLocation || !date || !time || bookingLoading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitDisabled || inFlight.current) return;
    if (date < earliestDate()) {
      goToDay(earliestDate());
      setBookingError('Bitte wählen Sie einen zukünftigen Termin.');
      return;
    }
    setBookingError(null);

    if (!estimationId) {
      setBookingError(
        'Ihre Bewertung wurde noch nicht gespeichert. Bitte gehen Sie zurück zur Bewertung und versuchen Sie es erneut.'
      );
      return;
    }

    inFlight.current = true;
    setBookingLoading(true);
    let booked = false;
    try {
      const { data, error, status } = await bookAppointment({
        estimationId,
        preferredDate: date,
        preferredTime: time,
        deliveryType: 'bring_car',
        bringLocation: dropOffLocation,
      });
      if (status === 409 && error?.code === 'appointment_already_exists') {
        setConflict(true);
        return;
      }
      if (
        error ||
        !data?.appointmentId ||
        data.estimationId !== estimationId ||
        data.status !== 'appointment_booked'
      ) {
        setBookingError(
          status === 429
            ? 'Zu viele Anfragen. Bitte kurz warten und erneut versuchen.'
            : (error?.error ?? 'Buchung fehlgeschlagen. Bitte erneut versuchen.')
        );
        return;
      }
      booked = true;
    } catch {
      setBookingError(
        'Die Buchung konnte nicht bestätigt werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.'
      );
    } finally {
      if (!booked) {
        inFlight.current = false;
        setBookingLoading(false);
      }
    }
    if (booked) onComplete();
  };

  if (conflict) {
    return (
      <section className="booking-choice" role="status">
        <h1>Termin unverändert</h1>
        <p>Für diese Bewertung ist bereits ein Termin hinterlegt. Die neue Auswahl wurde nicht übernommen.</p>
        <a className="astra-button" href="tel:+491782415897">
          Termin ändern · 0178 2415897
        </a>
        <a className="result-back inline-block" href="/auto-bewerten">
          Anderes Fahrzeug bewerten
        </a>
      </section>
    );
  }

  return (
    <section className="booking-choice">
      <button type="button" className="booking-back" onClick={onBack} disabled={bookingLoading}>
        <Arrow /> Zur Bewertung
      </button>
      <h1>Termin zur Prüfung</h1>
      <form onSubmit={handleSubmit}>
        <fieldset disabled={bookingLoading}>
          <label className="field-label" htmlFor="booking-place">
            Standort
          </label>
          <div className="booking-place">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path d="M12 22Q4 14 4 10A8 8 0 0 1 20 10Q20 14 12 22Z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <select
              className="astra-field dropdown"
              id="booking-place"
              required
              value={dropOffLocation ?? ''}
              onChange={(event) =>
                setDropOffLocation(
                  dropOffLocations.find((item) => item.id === event.target.value)?.id ?? null
                )
              }
            >
              <option value="" disabled>
                Standort auswählen
              </option>
              {dropOffLocations.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>
          <p className="location-note" aria-live="polite">
            {location?.address ?? 'Wählen Sie den Standort für Ihre Fahrzeugprüfung.'}
          </p>
          <div className="date-nav">
            <span aria-live="polite">{month === lastMonth ? month : dayRange(days[0], days[4])}</span>
            <button
              type="button"
              aria-label="Vorherige Tage"
              disabled={first <= minDate}
              onClick={() => goToDay(addDays(first, -5))}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m15 5-7 7 7 7" />
              </svg>
            </button>
            <button type="button" aria-label="Nächste Tage" onClick={() => goToDay(addDays(first, 5))}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="m9 5 7 7-7 7" />
              </svg>
            </button>
          </div>
          <div className="booking-days" role="group" aria-label="Datum auswählen">
            {days.map((day) => (
              <button
                type="button"
                key={day}
                aria-label={fullDate.format(new Date(day))}
                aria-pressed={day === date}
                onClick={() => setDate(day)}
              >
                {dayLabel.format(new Date(day)).replace('.', '')}
                <strong>{Number(day.slice(-2))}</strong>
              </button>
            ))}
          </div>
          <div className="time-nav">
            <span id="time-title">Uhrzeit</span>
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="booking-times"
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? 'Weniger anzeigen' : 'Alle Uhrzeiten'}
            </button>
          </div>
          <div className="booking-times tnum" id="booking-times" role="group" aria-labelledby="time-title">
            {timeSlots
              .filter((slot) => expanded || commonTimes.includes(slot) || time === slot)
              .map((slot) => (
                <button type="button" key={slot} aria-pressed={slot === time} onClick={() => setTime(slot)}>
                  {slot}
                </button>
              ))}
          </div>
        </fieldset>
        {bookingError && (
          <p className="field-error" role="alert">
            {bookingError}
          </p>
        )}
        <button type="submit" className="astra-button" disabled={isSubmitDisabled}>
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="16" rx="2" />
            <path d="M7 2v6m10-6v6M3 10h18M7 15h3m4 0h3" />
          </svg>
          {bookingLoading ? 'Wird gebucht…' : 'Termin verbindlich buchen'}
        </button>
        <p className="booking-note">Wir bestätigen Ihren Termin telefonisch.</p>
      </form>
    </section>
  );
};

function dayRange(first: string, last: string) {
  const short = new Intl.DateTimeFormat('de-DE', { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return short.formatRange(new Date(first), new Date(last));
}

export default BookingStep;
