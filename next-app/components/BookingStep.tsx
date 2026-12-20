'use client';

import React, { useState } from 'react';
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
    name: 'HF E-Autos – Wiesbaden',
    address: 'Boelckestraße 58A, 55252 Wiesbaden',
  },
] as const;

const timeSlots = Array.from({ length: 17 }, (_, index) => {
  const totalMinutes = 10 * 60 + index * 30;
  const hours = String(Math.floor(totalMinutes / 60)).padStart(2, '0');
  const minutes = String(totalMinutes % 60).padStart(2, '0');
  return `${hours}:${minutes}`;
});

const BookingStep: React.FC<BookingStepProps> = ({ estimationId, onComplete, onBack }) => {
  const [dropOffLocation, setDropOffLocation] = useState<(typeof dropOffLocations)[number]['id'] | null>(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingLoading, setBookingLoading] = useState(false);
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  const isSubmitDisabled = !dropOffLocation || !date || !time || bookingLoading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitDisabled) return;
    setBookingError(null);

    if (!estimationId) {
      setBookingError('Ihre Bewertung wurde noch nicht gespeichert. Bitte gehen Sie zurück zur Bewertung und versuchen Sie es erneut.');
      return;
    }

    setBookingLoading(true);
    try {
      const { data, error, status } = await bookAppointment({
        estimationId,
        preferredDate: date,
        preferredTime: time,
        deliveryType: 'bring_car',
        bringLocation: dropOffLocation!,
      });
      if (error || !data?.appointmentId || data.estimationId !== estimationId || data.status !== 'appointment_booked') {
        setBookingError(
          status === 429
            ? 'Zu viele Anfragen. Bitte kurz warten und erneut versuchen.'
            : (error?.error ?? 'Buchung fehlgeschlagen. Bitte erneut versuchen.')
        );
        return;
      }
      onComplete();
    } catch {
      setBookingError('Die Buchung konnte nicht bestätigt werden. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es erneut.');
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={onBack}
        className="text-slate-500 mb-3 hover:text-brand-orange transition-colors flex items-center gap-2 font-bold group text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40 rounded-lg"
      >
        <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
        Zurück zur Bewertung
      </button>

      <div className="funnel-panel">
        <div className="mb-6">
          <h1>Termin zur Fahrzeugprüfung</h1>
          <p className="text-slate-600 mt-3">Wählen Sie den Standort und Ihren Wunschtermin.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          {bookingError && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900 font-semibold">
              {bookingError}
            </div>
          )}

          <fieldset className="space-y-2.5">
            <legend className="block text-[15px] font-semibold text-brand-dark ml-0.5">
              Filiale auswählen
            </legend>
            <div className="grid grid-cols-1 gap-2">
              {dropOffLocations.map((location) => (
                <button
                  key={location.id}
                  type="button"
                  onClick={() => setDropOffLocation(location.id)}
                  className={`p-3 rounded-xl border text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange/40 ${
                    dropOffLocation === location.id
                      ? 'border-brand-orange bg-orange-50'
                      : 'border-slate-200 hover:border-brand-orange/50 bg-white'
                  }`}
                  aria-pressed={dropOffLocation === location.id}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-sm sm:text-base font-black text-brand-dark leading-tight">{location.name}</div>
                      <div className="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5 leading-relaxed">{location.address}</div>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${dropOffLocation === location.id ? 'border-brand-orange bg-brand-orange text-white' : 'border-slate-300 text-transparent'}`}>
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  </div>
                </button>
              ))}
            </div>

          </fieldset>

          <fieldset className="border-t border-slate-200 pt-4">
            <legend className="sr-only">
              Termin
            </legend>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-2">
                <label htmlFor="booking-date" className="block text-[15px] font-semibold">Wunschdatum</label>
                <input
                  required
                  id="booking-date" type="date"
                  value={date}
                  min={minDate}
                  onChange={(e) => setDate(e.target.value)}
                  className="astra-field"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="booking-time" className="block text-[15px] font-semibold">Uhrzeit</label>
                <select id="booking-time"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="astra-field"
                >
                  <option value="">Bitte Zeit auswählen</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot} Uhr</option>
                  ))}
                </select>
              </div>
            </div>
          </fieldset>

          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm text-slate-600 max-w-md text-center sm:text-left font-medium">
              Nach Ihrer Buchung melden wir uns kurz telefonisch zur finalen Bestätigung.
            </div>
            <button
              type="submit"
              disabled={isSubmitDisabled}
              className="astra-button shrink-0"
            >
              {bookingLoading ? 'Wird gebucht…' : 'Termin verbindlich buchen'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingStep;
