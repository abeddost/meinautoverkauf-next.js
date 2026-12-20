import Image from 'next/image';
import Link from 'next/link';
import RouteHero from './RouteHero';
import FAQSection from './FAQSection';
import ComparisonMobile from './home/ComparisonMobile';
import { Arrow } from './Arrow';

const steps = [
  [
    'Online bewerten',
    'Geben Sie Marke, Modell, Kilometerstand und Zustand an. Sie erhalten kostenlos eine unverbindliche Preisspanne.',
  ],
  [
    'Termin zur Prüfung buchen',
    'Wählen Sie einen Termin in Bodenheim, Rüsselsheim oder Wiesbaden. Im Rhein-Main-Gebiet ist nach Absprache auch eine Abholung möglich.',
  ],
  [
    'Angebot vor Ort prüfen',
    'Wir prüfen Ihr Fahrzeug gemeinsam mit Ihnen und nennen Ihnen den verbindlichen Kaufpreis. Sie entscheiden, ob Sie verkaufen.',
  ],
  [
    'Kaufvertrag und Auszahlung',
    'Wenn Sie das Angebot annehmen, erhalten Sie eine Kopie des Kaufvertrags und Ihr Geld per Überweisung oder bar. Wir melden Ihr Auto kostenlos ab.',
  ],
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

export default function HomePage() {
  return (
    <div className="astra-home">
      <RouteHero
        headline="Auto verkaufen ohne Inserat."
        headlineTag="h1"
        subheadline="Kostenlose Bewertung vom Autohaus HF in Bodenheim."
        accent="home"
      />
      <section id="evaluate" className="astra-wrap home-process">
        <div>
          <h2>So läuft der Verkauf ab</h2>
          <p>Sie entscheiden erst nach der Prüfung vor Ort, ob Sie Ihr Auto verkaufen.</p>
        </div>
        <div>
          {steps.map(([title, description], index) => (
            <details key={title} name="verkaufsablauf" open={index === 0}>
              <summary>{title}</summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="warum" className="home-feature">
        <Image
          src="/hero/rhein.webp"
          width={1942}
          height={809}
          sizes="(max-width: 860px) 100vw, 55vw"
          alt="Mercedes-Kombi am Rhein"
        />
        <div>
          <h2>Ihr Autohaus in Bodenheim</h2>
          <p>
            Bei Autohaus HF haben Sie vom ersten Gespräch bis zur Übergabe einen persönlichen Ansprechpartner. Sie
            erreichen uns am Kümmerling 41a in Bodenheim.
          </p>
          <p>
            Wir kaufen Autos in ganz Deutschland. Rund um <Link href="/autoankauf-mainz">Mainz</Link>,{' '}
            <Link href="/autoankauf-wiesbaden">Wiesbaden</Link> und{' '}
            <Link href="/autoankauf-frankfurt">Frankfurt</Link> kommen wir nach Absprache auch zu Ihnen.
          </p>
          <Link className="text-link" href="/auto-verkaufen">
            Mehr zum Verkauf <Arrow />
          </Link>
        </div>
      </section>

      <section id="vorteile" className="astra-wrap home-compare">
        <h2>Wo lohnt sich der Verkauf?</h2>
        <p>
          Privat erzielen Sie oft den höchsten Preis. Vergleichen Sie, wie viel Zeit Sie dafür brauchen und wer
          sich um die Abwicklung kümmert.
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

      <section className="home-more">
        <div className="astra-wrap">
          <div id="ki">
            <h2>Was bestimmt den Wert?</h2>
            <p>
              Unsere KI vergleicht Ihre Angaben mit aktuellen Marktdaten. Ausstattung, Laufleistung und Zustand
              beeinflussen die Preisspanne.
            </p>
            <Link href="/auto-bewerten" className="text-link">
              So entsteht die Bewertung <Arrow />
            </Link>
          </div>
          <div id="motorschaden">
            <h2>Auch mit Schäden?</h2>
            <p>
              Wir kaufen auch Autos mit Motorschaden, Unfallwagen und Fahrzeuge ohne TÜV. Beschreiben Sie bekannte
              Mängel im Formular und ergänzen Sie bei Bedarf Fotos.
            </p>
            <Link href="/defektes-auto-verkaufen" className="text-link">
              Defektes Auto verkaufen <Arrow />
            </Link>
          </div>
        </div>
      </section>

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
