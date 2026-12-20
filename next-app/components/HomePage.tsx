import Link from 'next/link';
import RouteHero from './RouteHero';
import FAQSection from './FAQSection';
import ComparisonMobile from './home/ComparisonMobile';
import { Arrow } from './Arrow';
import ScrollJourney from './home/ScrollJourney';
import ValuationGuide from './home/ValuationGuide';
import VehicleArt from './home/VehicleArt';
import CityMap from './home/CityMap';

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

export default function HomePage() {
  return (
    <div className="astra-home">
      <RouteHero
        eyebrow="Autoankauf in Deutschland"
        headline="Auto verkaufen ohne Inserat."
        headlineTag="h1"
        subheadline="Fahrzeugdaten eingeben und in 2 Minuten ein faires Kaufangebot erhalten – 100% kostenlos, unverbindlich & sicher vor Ort."
        accent="home"
      />
      <ScrollJourney />

      <section id="warum" className="home-why">
        <div className="astra-wrap editorial-split">
          <h2>Warum Meinautoverkauf.de?</h2>
          <div>
            <p>
              Wir kaufen Ihr Auto direkt, vom Kleinwagen bis zum Oldtimer. Sie sparen sich das Inserat, Anrufe
              von Interessenten und Probefahrten. Bei Fragen erreichen Sie uns persönlich.
            </p>
            <Link className="text-link" href="/auto-verkaufen">
              Mehr zum Verkauf <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <section id="vorteile" className="astra-wrap home-compare">
        <h2>Wo lohnt sich der Verkauf?</h2>
        <p>
          Privat erzielen Sie oft den höchsten Preis. Vergleichen Sie, wie viel Zeit Sie dafür brauchen und
          wer sich um die Abwicklung kümmert.
        </p>
        {/* Tablet and desktop: one table */}
        <div className="mt-10 hidden md:block overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Vergleich: Privat inserieren, Händler vor Ort, Meinautoverkauf.de
            </caption>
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
                <tr
                  key={row.label}
                  className={`align-top ${ri < COMPARISON_ROWS.length - 1 ? 'border-b border-slate-100' : ''}`}
                >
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

        <Link className="text-link" href="/vorteile">
          Alle Vorteile ansehen <Arrow />
        </Link>
      </section>

      <ValuationGuide>
        <VehicleArt />
      </ValuationGuide>

      <section className="astra-wrap editorial-split home-damage" id="motorschaden">
        <div>
          <h2>Was ist Ihr Auto mit Motorschaden noch wert?</h2>
          <p>
            Auch wenn der Motor streikt, können Karosserie, Getriebe und andere Teile noch wertvoll sein. Für
            ältere Modelle kommt auch ein Verkauf für den Export infrage.
          </p>
          <p>
            Wir kaufen Unfallwagen, <Link href="/ratgeber/autoankauf-ohne-tuev">Autos ohne TÜV</Link> und
            nicht fahrbereite Fahrzeuge. Beschreiben Sie den Defekt im Formular und ergänzen Sie nach
            Möglichkeit Fotos.
          </p>
          <Link className="text-link" href="/defektes-auto-verkaufen">
            Defektes Auto verkaufen <Arrow />
          </Link>
        </div>
        <VehicleArt service />
      </section>

      <section className="home-trust" id="transparenz">
        <div className="astra-wrap editorial-split">
          <div>
            <h2>Vom Angebot bis zur Abmeldung</h2>
            <p>
              Die Online-Bewertung dient Ihrer Orientierung. Vor Ort prüfen wir das Auto gemeinsam, erklären
              Ihnen den Kaufpreis und beantworten Ihre Fragen. Erst dann entscheiden Sie.
            </p>
            <Link className="text-link" href="/ratgeber/unterlagen-autoverkauf-checkliste">
              Welche Unterlagen brauche ich? <Arrow />
            </Link>
          </div>
          <dl id="versprechen">
            <div>
              <dt>Kaufvertrag</dt>
              <dd>
                Wir halten den vereinbarten Preis und den Zustand des Autos schriftlich fest. Sie erhalten
                eine Kopie für Ihre Unterlagen.
              </dd>
            </div>
            <div>
              <dt>Auszahlung</dt>
              <dd>Sie erhalten den Kaufpreis per Banküberweisung oder in bar.</dd>
            </div>
            <div>
              <dt>Abmeldung</dt>
              <dd>
                Wir melden Ihr Fahrzeug kostenlos bei der Zulassungsstelle ab. Den Behördengang können Sie
                sich sparen.
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <CityMap />
      <FAQSection />
      <section id="zufriedenheit" className="astra-wrap home-final">
        <div>
          <h2>Bereit für die Bewertung?</h2>
          <Link href="/ratgeber" className="text-link">
            Zum Verkaufsratgeber <Arrow />
          </Link>
        </div>
        <a href="#bewerten" className="astra-button">
          Auto bewerten <Arrow />
        </a>
      </section>
    </div>
  );
}
