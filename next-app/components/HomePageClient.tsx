'use client';

import React, { Suspense, lazy } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Hero from '@/components/Hero';
import ScrollJourney, { type JourneyStep } from '@/components/home/ScrollJourney';
import ComparisonMobile from '@/components/home/ComparisonMobile';
import type { CarDetails, ValuationResult } from '@/types';
import { savePartialLead } from '@/lib/supabaseFunctions';
import { consumePendingPhotoPromise } from '@/lib/pendingPhotoUpload';
import { setPendingPartialSavePromise } from '@/lib/pendingPartialSave';

const FAQSection = lazy(() => import('@/components/FAQSection'));

/* The real process, worded as the result page and booking flow word it (commit 0acf3b9). */
const JOURNEY_STEPS: JourneyStep[] = [
  {
    title: 'Fahrzeugdaten eingeben',
    text: 'Marke, Modell, Erstzulassung, Laufleistung und Zustand. Das dauert ein paar Minuten und ist kostenlos.',
    where: 'Online',
  },
  {
    title: 'Unverbindliche Preisspanne sehen',
    text: 'Direkt danach sehen Sie, in welchem Bereich der Preis für Ihr Auto liegt. Diese Preisspanne ist unverbindlich.',
    where: 'Online, direkt im Anschluss',
  },
  {
    title: 'Termin zur Prüfung buchen',
    text: 'Sie wählen online einen Termin in Bodenheim, Rüsselsheim oder Wiesbaden. Im Rhein-Main-Gebiet holen wir das Auto nach Absprache auch bei Ihnen ab.',
    where: 'Online',
  },
  {
    title: 'Prüfung, Kaufvertrag und Auszahlung',
    // TODO(owner): confirm the payout time ("innerhalb weniger Stunden" in the FAQ) before adding it here.
    text: 'Wir prüfen das Auto vor Ort und nennen Ihnen den verbindlichen Preis. Sind Sie einverstanden, unterschreiben Sie den Kaufvertrag und bekommen das Geld per Banküberweisung oder bar. Die Abmeldung übernehmen wir kostenlos.',
    where: 'Vor Ort',
  },
];

/* Honest comparison. Every claim in the Meinautoverkauf column is taken from the existing site copy. */
const COMPARISON_COLUMNS = ['Privat inserieren', 'Händler vor Ort', 'Meinautoverkauf.de'] as const;
const COMPARISON_ROWS: { label: string; values: [string, string, string] }[] = [
  {
    label: 'Aufwand',
    values: [
      'Fotos, Inserat, Anrufe, Besichtigungen und Probefahrten',
      'Mehrere Händler anfahren und Angebote vergleichen',
      'Fahrzeugdaten online eingeben und einen Termin buchen',
    ],
  },
  {
    label: 'Zeit bis zum Verkauf',
    values: ['Oft Wochen, je nach Nachfrage', 'Ein bis mehrere Termine', 'Ein Termin zur Prüfung'],
  },
  {
    label: 'Preis',
    values: [
      'Meist der höchste, wenn Sie Zeit haben und verhandeln',
      'Händler rechnen Aufbereitung, Standzeit und Marge ein',
      'Unverbindliche Preisspanne vorab, verbindlicher Preis nach der Prüfung',
    ],
  },
  {
    label: 'Risiko',
    values: [
      'Gefälschte Überweisungen, ungedeckte Schecks, Streit über Mängel',
      'Gering',
      'Gering. Sie verkaufen wie gesehen, ohne spätere Gewährleistung',
    ],
  },
  {
    label: 'Auszahlung',
    values: ['Je nach Käufer', 'Je nach Händler', 'Banküberweisung oder bar'],
  },
  {
    label: 'Abmeldung',
    values: ['Machen Sie oder der Käufer', 'Je nach Händler', 'Übernehmen wir kostenlos'],
  },
];

const VERSPRECHEN = [
  { title: 'Rechtssichere Abwicklung', desc: 'Alle Verträge entsprechen den aktuellen rechtlichen Anforderungen. Sie erhalten eine Kopie des Kaufvertrags für Ihre Unterlagen.' },
  { title: 'Kostenlose Abmeldung', desc: 'Die Abmeldung des Fahrzeugs bei der Zulassungsstelle übernehmen wir kostenfrei. Sie müssen sich um nichts kümmern.' },
  { title: 'Sichere Auszahlung', desc: 'Ihr Geld wird per Banküberweisung oder Bar transferiert – keine unsicheren Zahlungsmethoden.' },
];

const MOTORSCHADEN_TYPES = [
  'Autos mit Motorschaden',
  'Unfallfahrzeuge',
  'Fahrzeuge ohne TÜV',
  'Exportfahrzeuge',
  'Oldtimer und Liebhaberfahrzeuge',
  'Hochwertige Gebrauchtwagen aller Marken',
];

export default function HomePageClient() {
  const router = useRouter();

  const handleValuationSubmit = (formData: CarDetails) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('valuation_form_data', JSON.stringify(formData));
    }

    // Fire-and-forget partial lead ("Unvollständig") before navigation — mirrors App.tsx behaviour.
    // consumePendingPartialSavePromise() in AnalyzingPage will await this promise for the estimationId.
    const partialPromise = consumePendingPhotoPromise().then((photos) =>
      savePartialLead({
        customer: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone,
        },
        car: {
          brand: formData.brand,
          model: formData.model,
          variant: formData.variant,
          year: formData.year,
          mileage: formData.mileage,
          power: formData.power,
          fuelType: formData.fuelType,
          transmission: formData.transmission,
          bodyType: formData.bodyType,
          condition: formData.condition,
          postalCode: formData.postalCode,
          desiredPrice: formData.desiredPrice || undefined,
          vin: formData.vin,
          doors: formData.doors,
          color: formData.color,
          tuv: formData.tuv,
          vorbesitzer: formData.vorbesitzer,
          letzteInspektion: formData.letzteInspektion,
        },
        photos: photos ?? [],
      })
        .then((r) => r.data?.estimationId ?? null)
        .catch(() => null),
    );
    setPendingPartialSavePromise(partialPromise);

    router.push('/bewertung-laeuft');
  };

  const handleValuationComplete = (details: CarDetails, result: ValuationResult) => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem(
        'valuation_result',
        JSON.stringify({ carDetails: details, valuation: result }),
      );
    }
    router.push('/bewertung-ergebnis');
  };

  return (
    <div>
      <Hero
        onValuationComplete={handleValuationComplete}
        onValuationSubmit={handleValuationSubmit}
        headline="Auto verkaufen ohne Inserat"
        subheadline="Autoankauf in Deutschland – Wir kaufen Ihr Auto zum fairen Preis"
        accent="home"
      />

      {/* So funktioniert der Ankauf: scroll journey */}
      <section id="evaluate" className="relative py-20 lg:py-28 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-32">
                <h2 className="text-2xl md:text-3xl font-black text-brand-dark mb-5">So funktioniert der Autoankauf bei uns</h2>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Auto online verkaufen in Deutschland, ohne Inserat: Von der ersten Anfrage bis zum Geld auf Ihrem Konto sind es
                  vier Schritte. Nur einer davon findet vor Ort statt.
                </p>
                <a
                  href="#bewerten"
                  className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-brand-orange px-6 text-sm font-bold text-brand-dark shadow-lg shadow-orange-200/60 transition hover:brightness-105"
                >
                  Fahrzeugdaten eingeben
                </a>
              </div>
            </div>
            <div className="lg:col-span-7">
              <ScrollJourney steps={JOURNEY_STEPS} />
            </div>
          </div>
        </div>
      </section>

      {/* Vergleich */}
      <section id="vorteile" className="defer-render relative py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
            <h2 className="text-2xl md:text-3xl font-black text-brand-dark lg:col-span-7">
              Auto verkaufen online:{' '}
              <Link href="/vorteile" className="text-brand-orange-contrast hover:underline">
                Die Vorteile
              </Link>{' '}
              auf einen Blick
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed lg:col-span-5">
              Ehrlich gesagt: Wer Zeit hat und Besichtigungen mit Fremden nicht scheut, bekommt privat meist den höchsten Preis.
              Wir sind für alle, die das nicht wollen.
            </p>
          </div>

          {/* Tablet and desktop: one table */}
          <div className="mt-10 hidden md:block overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_40px_-28px_rgba(15,23,42,0.35)]">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Vergleich: Privat inserieren, Händler vor Ort, Meinautoverkauf.de</caption>
              <thead>
                <tr className="border-b border-slate-200">
                  <th scope="col" className="w-[16%] py-5 pl-6 pr-4">
                    <span className="sr-only">Kriterium</span>
                  </th>
                  {COMPARISON_COLUMNS.map((col, i) => (
                    <th
                      key={col}
                      scope="col"
                      className={`w-[28%] py-5 px-5 text-base font-black ${i === 2 ? 'bg-orange-50 text-brand-orange-contrast' : 'text-brand-dark'}`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row, ri) => (
                  <tr key={row.label} className={`align-top ${ri < COMPARISON_ROWS.length - 1 ? 'border-b border-slate-100' : ''}`}>
                    <th scope="row" className="py-4 pl-6 pr-4 text-sm font-bold text-brand-dark">
                      {row.label}
                    </th>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={`py-4 px-5 text-[15px] leading-relaxed ${i === 2 ? 'bg-orange-50 font-semibold text-brand-dark' : 'font-medium text-slate-600'}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Phones: compare one alternative at a time */}
          <div className="mt-8">
            <ComparisonMobile columns={COMPARISON_COLUMNS} rows={COMPARISON_ROWS} />
          </div>

          <p className="mt-10 max-w-3xl text-slate-600 font-medium leading-relaxed">
            Ein weiterer großer Vorteil ist die Sicherheit. Beim Privatverkauf besteht immer das Risiko, an Betrüger zu geraten.
            Gefälschte Überweisungsbestätigungen, ungedeckte Schecks oder sogar Diebstahl sind leider keine Seltenheit. Bei uns
            erhalten Sie Ihr Geld per sicherer Banküberweisung, und die gesamte Transaktion wird rechtssicher dokumentiert.
          </p>
        </div>
      </section>

      {/* Versprechen */}
      <section id="versprechen" className="defer-render relative py-20 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-orange-300/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-64 h-64 border-4 border-orange-200/40 rounded-full" />
          <div className="absolute top-1/2 left-1/3 w-48 h-48 bg-blue-200/30 rounded-full blur-2xl" />
          <div className="absolute top-10 right-1/3 w-32 h-32 border-2 border-slate-300/50 rounded-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-5">
              Sicher, schnell und seriös: Das Versprechen von Meinautoverkauf.de
            </h2>
            <p className="text-slate-600 font-medium leading-relaxed">
              Seriösität ist im Autoankauf-Geschäft leider keine Selbstverständlichkeit. Bei Meinautoverkauf.de legen wir größten
              Wert auf einen sauberen und transparenten Geschäftsablauf.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VERSPRECHEN.map((item, index) => (
              <div key={index} className="bg-white rounded-[2rem] border border-slate-100 p-6 shadow-sm">
                <div className="text-brand-orange-contrast font-black text-lg mb-2">{item.title}</div>
                <p className="text-slate-600 font-medium leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warum Meinautoverkauf */}
      <section id="warum" className="defer-render relative py-20 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-orange-200/50 to-transparent rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-96 h-96 border-4 border-slate-300/60 rounded-full" />
          <div className="absolute top-1/3 right-20 w-40 h-40 bg-blue-200/40 rounded-full blur-xl" />
          <div className="absolute bottom-1/4 left-10 w-56 h-56 border-2 border-orange-200/40 rounded-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 flex items-center justify-end pr-2 sm:pr-6 lg:pr-10 pointer-events-none">
              <img
                src="/elements/autoankauf-neu-gedacht.webp"
                alt=""
                width={460}
                height={307}
                className="w-full max-w-[460px] opacity-[0.16]"
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <div className="relative z-10 text-left">
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-6 text-center">
                Autoankauf neu gedacht: Warum Meinautoverkauf.de die beste Wahl ist
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Der Autoverkauf kann eine nervenaufreibende Angelegenheit sein. Unzählige Anrufe von unseriösen Interessenten,
                zeitraubende Besichtigungen und zähe Preisverhandlungen gehören beim Privatverkauf leider oft dazu. Genau hier setzen wir an.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Unser Autoankauf-Service kombiniert modernste Technologie mit langjähriger Branchenerfahrung, um Ihnen den bestmöglichen
                Service zu bieten. Bei uns können Sie Ihr Auto verkaufen online, ohne das Haus verlassen zu müssen.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Unsere künstliche Intelligenz analysiert in Echtzeit Tausende von Transaktionsdaten und ermittelt so einen marktgerechten
                Preis für Ihr Fahrzeug. Diese KI-gestützte Bewertung berücksichtigt nicht nur Marke, Modell und Kilometerstand, sondern
                auch regionale Markttrends und saisonale Schwankungen.
              </p>
              <div className="mt-6 rounded-2xl bg-white/80 border border-slate-100 p-5 shadow-sm">
                <p className="text-slate-600 leading-relaxed font-semibold">
                  Ihr Auto in guten Händen: Wir kaufen Fahrzeuge in ganz Deutschland – von München über Berlin bis Hamburg, von{' '}
                  <Link href="/autoankauf-frankfurt" className="text-brand-orange-contrast font-bold hover:underline">Frankfurt</Link> über{' '}
                  <Link href="/autoankauf-wiesbaden" className="text-brand-orange-contrast font-bold hover:underline">Wiesbaden</Link> und{' '}
                  <Link href="/autoankauf-mainz" className="text-brand-orange-contrast font-bold hover:underline">Mainz</Link> bis Köln und darüber hinaus. Unser Service ist überall verfügbar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Motorschaden / Export */}
      <section id="motorschaden" className="defer-render relative py-20 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-gradient-to-br from-slate-200/70 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 border-4 border-orange-300/40 rounded-full" />
          <div className="absolute top-1/3 right-10 w-56 h-56 bg-orange-200/40 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-1/3 w-40 h-40 border-2 border-blue-200/50 rounded-full" />
          <div className="absolute top-20 left-20 w-28 h-28 bg-slate-300/40 rounded-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 flex items-center justify-start pl-2 sm:pl-6 lg:pl-10 pointer-events-none">
              <img
                src="/elements/auto-verkaufen-mit-motorschaden.webp"
                alt=""
                width={460}
                height={307}
                className="w-full max-w-[460px] opacity-[0.4]"
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <div className="relative z-10 text-left">
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-6 text-center">
                Autoverkauf auch bei Motorschaden oder für Export möglich
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Nicht jedes Fahrzeug ist in einem perfekten Zustand. Vielleicht hat Ihr Auto einen Motorschaden, einen Unfallschaden
                oder ist einfach schon sehr alt. Kein Problem – wir kaufen auch solche Fahrzeuge an.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Während Privatpersonen bei einem Motorschaden oft abwinken, sehen wir den Wert, der in jedem Fahrzeug steckt. Selbst
                Autos, die nicht mehr fahrtüchtig sind, haben noch einen Restwert, sei es für Ersatzteile oder für den Export.
              </p>
              <div className="rounded-2xl bg-white/80 border border-slate-100 p-5 shadow-sm">
                <div className="font-bold text-brand-dark mb-3">Wir kaufen jeden PKW:</div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600 font-medium">
                  {MOTORSCHADEN_TYPES.map((item, index) => (
                    <li key={index} className="flex gap-2 items-start">
                      <span className="mt-1 h-4 w-4 rounded-full bg-orange-100 text-brand-orange-contrast flex items-center justify-center text-[10px] font-black">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-slate-600 leading-relaxed font-medium mt-4">
                Besonders interessant ist unser Service für Besitzer von Fahrzeugen, die sich für den Export eignen. Ältere
                Mercedes-Modelle, robuste Geländewagen oder beliebte Kleinwagen finden auf ausländischen Märkten oft dankbare Abnehmer.
              </p>
              <div className="mt-4 text-slate-600 font-semibold">
                💡 Tipp: Auch wenn Ihr Auto nicht mehr fährt – kontaktieren Sie uns trotzdem. Sie werden überrascht sein, was es noch wert ist!
              </div>
              <a
                href="#bewerten"
                className="inline-flex items-center gap-2 mt-5 text-sm font-bold text-white bg-gradient-to-r from-[#ff9a3c] to-[#ff7a1a] px-5 py-2.5 rounded-full shadow-lg shadow-orange-200/60 hover:brightness-105 transition"
              >
                Jetzt Fahrzeugwert prüfen – kostenlos & unverbindlich
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Transparenz */}
      <section id="transparenz" className="defer-render relative py-20 bg-slate-50 border-b border-slate-100 overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-blue-200/50 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-20 w-80 h-80 border-4 border-slate-300/50 rounded-full" />
          <div className="absolute top-1/2 right-1/3 w-48 h-48 bg-orange-200/30 rounded-full blur-2xl" />
          <div className="absolute bottom-1/3 right-10 w-32 h-32 border-2 border-blue-200/40 rounded-full" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-6">
            Gebrauchtwagen verkaufen: Transparenz steht an erster Stelle
          </h2>
          <p className="text-slate-600 leading-relaxed font-medium mb-4">
            Transparenz ist das Fundament unseres Geschäftsmodells. Wenn Sie Ihren Gebrauchtwagen verkaufen möchten, haben Sie ein
            Recht darauf zu wissen, wie der angebotene Preis zustande kommt. Deshalb legen wir alle Bewertungskriterien offen.
          </p>
          <p className="text-slate-600 leading-relaxed font-medium mb-4">
            Sie erfahren genau, welchen Einfluss Faktoren wie die Laufleistung, das Alter des Fahrzeugs, die Ausstattung und der
            Zustand auf den Ankaufspreis haben.
          </p>
          <p className="text-slate-600 leading-relaxed font-medium mb-4">
            Anders als beim Privatverkauf müssen Sie sich bei uns keine Sorgen über rechtliche Fallstricke machen. Wir übernehmen die
            vollständige Haftung und Sie verkaufen das Fahrzeug wie gesehen. Das bedeutet: keine späteren Reklamationen, keine
            Diskussionen über versteckte Mängel und keine juristischen Auseinandersetzungen.
          </p>
          <div className="mt-6 rounded-2xl bg-white/80 border border-slate-100 p-5 shadow-sm">
            <p className="text-slate-600 leading-relaxed font-semibold">
              Sobald der Kaufvertrag unterschrieben ist, sind Sie aus dem Schneider.
            </p>
          </div>
        </div>
      </section>

      {/* KI-Bewertung */}
      <section id="ki" className="defer-render relative py-20 bg-white border-b border-slate-100 overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-gradient-to-br from-orange-200/60 via-blue-200/40 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 border-4 border-orange-300/40 rounded-full" />
          <div className="absolute top-1/2 right-10 w-64 h-64 bg-slate-200/70 rounded-full blur-2xl" />
          <div className="absolute top-20 left-1/3 w-48 h-48 border-2 border-blue-200/50 rounded-full" />
          <div className="absolute bottom-20 left-20 w-36 h-36 bg-orange-300/30 rounded-full" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 flex items-center justify-end pr-2 sm:pr-6 lg:pr-10 pointer-events-none">
              <img
                src="/elements/car-valuation.webp"
                alt=""
                width={460}
                height={307}
                className="w-full max-w-[460px] opacity-[0.16]"
                loading="lazy"
                decoding="async"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </div>
            <div className="relative z-10 text-left">
              <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-6 text-center">
                Faire Bewertung durch künstliche Intelligenz
              </h2>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Unser größter Trumpf ist die KI-gestützte Bewertung. Während traditionelle Händler oft aus dem Bauch heraus entscheiden
                oder veraltete Preislisten verwenden, setzen wir auf Datenanalyse.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium mb-4">
                Unsere Algorithmen werten kontinuierlich Verkaufsdaten von allen großen Gebrauchtwagenportalen,
                Auktionsplattformen und Händlernetzwerken aus. Das Ergebnis ist eine Preiseinschätzung, die den aktuellen Marktwert
                präzise widerspiegelt.
              </p>
              <p className="text-slate-600 leading-relaxed font-medium mb-6">
                Sie erhalten keinen Fantasiepreis, der sich später als unrealistisch herausstellt, sondern ein solides Angebot, das auf
                echten Verkaufszahlen basiert. Diese Transparenz schafft Vertrauen und sorgt dafür, dass beide Seiten zufrieden sind.
              </p>
              <a
                href="#bewerten"
                className="inline-flex items-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-[#ff9a3c] to-[#ff7a1a] px-5 py-2.5 rounded-full shadow-lg shadow-orange-200/60 hover:brightness-105 transition"
              >
                JETZT AUTO BEWERTEN – Kostenlos & unverbindlich in 2 Minuten
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ: after all prose sections, before Zufriedenheit */}
      <Suspense fallback={null}>
        <FAQSection className="defer-render border-b border-slate-100" />
      </Suspense>

      {/* Zufriedenheit */}
      <section id="zufriedenheit" className="defer-render relative py-20 bg-white overflow-hidden">
        <div className="hidden md:block absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[450px] h-[450px] bg-gradient-to-br from-orange-200/50 to-transparent rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 border-4 border-orange-300/40 rounded-full" />
          <div className="absolute top-1/3 left-10 w-60 h-60 bg-blue-200/40 rounded-full blur-2xl" />
          <div className="absolute bottom-1/4 right-1/3 w-44 h-44 border-2 border-slate-300/50 rounded-full" />
          <div className="absolute top-20 right-20 w-32 h-32 bg-orange-300/30 rounded-full" />
        </div>
        <div className="container mx-auto px-4 max-w-4xl relative z-10">
          <h2 className="text-xl md:text-2xl font-black text-brand-dark mb-6">Ihre Zufriedenheit ist unser Maßstab</h2>
          <p className="text-slate-600 leading-relaxed font-medium mb-4">
            Am Ende des Tages zählt nur eines: Ihre Zufriedenheit. Wir möchten, dass Sie den Verkauf Ihres Autos als positives
            Erlebnis in Erinnerung behalten. Deshalb legen wir Wert auf eine freundliche und kompetente Beratung, faire Preise und
            eine schnelle Abwicklung.
          </p>
          <p className="text-slate-600 leading-relaxed font-medium mb-4">
            Viele unserer Kunden kommen über Empfehlungen zu uns oder verkaufen bei ihrem nächsten Fahrzeugwechsel wieder an uns.
            Das ist für uns der beste Beweis dafür, dass wir unsere Arbeit gut machen.
          </p>
          <p className="text-slate-600 leading-relaxed font-medium mb-6">
            Auto verkaufen muss nicht kompliziert sein – mit Meinautoverkauf.de wird er zum Kinderspiel.
          </p>
          <p className="text-slate-600 leading-relaxed font-medium mb-4">
            Wenn Sie Ihr Auto verkaufen möchten, zögern Sie nicht länger. Nutzen Sie unser kostenloses Online-Bewertungstool und
            erfahren Sie in wenigen Minuten, was Ihr Fahrzeug wert ist. Unverbindlich, schnell und präzise. Der erste Schritt zu
            Ihrem stressfreien Autoverkauf ist nur einen Klick entfernt.
          </p>
          <p className="text-slate-600 leading-relaxed font-medium mb-6">
            Egal ob Sie Ihren{' '}
            <Link href="/auto-verkaufen" className="text-brand-orange-contrast font-bold hover:underline">
              Gebrauchtwagen verkaufen
            </Link>
            , ein Fahrzeug mit Motorschaden loswerden oder einen PKW für den Export anbieten möchten – wir sind Ihr zuverlässiger
            Partner für den Autoankauf in ganz Deutschland. Mehr über unsere{' '}
            <Link href="/vorteile" className="text-brand-orange-contrast font-bold hover:underline">
              Vorteile
            </Link>{' '}
            und den{' '}
            <Link href="/ratgeber" className="text-brand-orange-contrast font-bold hover:underline">
              Verkaufs-Ratgeber
            </Link>
            .
          </p>
          <a
            href="#bewerten"
            className="inline-flex items-center gap-2 text-sm font-bold text-white bg-gradient-to-r from-[#ff9a3c] to-[#ff7a1a] px-5 py-2.5 rounded-full shadow-lg shadow-orange-200/60 hover:brightness-105 transition"
          >
            Jetzt Auto verkaufen – Stressfrei und fair!
          </a>
        </div>
      </section>
    </div>
  );
}
