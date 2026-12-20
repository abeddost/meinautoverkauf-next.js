import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from './Arrow';
import ValuationBand from './ValuationBand';

const steps = [
  ['Online bewerten', 'Sie geben Ihre Fahrzeugdaten ein und sehen eine erste Preisspanne.'],
  [
    'Fahrzeug prüfen lassen',
    'Wir prüfen Ihr Auto vor Ort gemeinsam mit Ihnen und nennen Ihnen den verbindlichen Kaufpreis.',
  ],
  ['Angebot prüfen', 'Sie entscheiden, ob Sie verkaufen. Bei einem Verkauf melden wir Ihr Auto kostenlos ab.'],
];

const tasks = [
  ['Inserat', 'Sie selbst', 'Entfällt'],
  ['Besichtigung', 'Sie selbst', 'Wir vor Ort'],
  ['Kaufvertrag', 'Sie selbst', 'Wir'],
  ['Abmeldung', 'Nach Absprache', 'Wir'],
];

export function SellIntro() {
  return (
    <section className="page-intro sell-intro">
      <div className="astra-wrap">
        <div>
          <h1>Auto verkaufen in ganz Deutschland.</h1>
          <p>Erfahren Sie kostenlos, was Ihr Auto wert ist. Ob Sie verkaufen, entscheiden Sie nach der Prüfung vor Ort.</p>
          <ValuationBand layout="inline" align="start" />
        </div>
        <ol aria-label="Ablauf des Verkaufs">
          {steps.map(([title, copy], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h2>{title}</h2>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function BenefitsIntro() {
  return (
    <section className="page-intro">
      <div className="intro-photo">
        <div className="astra-wrap">
          <h1>Verkaufen ohne Besichtigungstour.</h1>
          <p>Ein Termin bei uns ersetzt die Treffen mit einzelnen Interessenten.</p>
          <Link className="astra-button" href="/auto-bewerten">
            Auto bewerten <Arrow />
          </Link>
        </div>
        <Image
          alt=""
          src="/hero/abend.webp"
          width={1672}
          height={941}
          sizes="(max-width: 860px) 100vw, 60vw"
          quality={86}
          priority
        />
      </div>
      <div className="astra-wrap intro-below">
        <h2 id="comparison">Wer kümmert sich darum?</h2>
        <table aria-labelledby="comparison">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Aufgabe</span>
              </th>
              <th scope="col">Privatverkauf</th>
              <th scope="col">Bei uns</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map(([task, privateSale, dealer]) => (
              <tr key={task}>
                <th scope="row">{task}</th>
                <td>{privateSale}</td>
                <td>{dealer}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const guides = [
  ['autoankauf-trotz-finanzierung', 'Verkaufen trotz Finanzierung'],
  ['autoabmeldung-nach-verkauf', 'Abmeldung und Übergabe'],
  ['autoankauf-ohne-tuev', 'Auto verkaufen ohne TÜV'],
];

export function GuideIntro() {
  return (
    <section className="page-intro astra-wrap intro-below guide-intro">
      <h1>Ratgeber</h1>
      <p>Tipps und Checklisten für Ihren Autoverkauf.</p>
      <ValuationBand layout="inline" align="start" />
      <Link href="/ratgeber/unterlagen-autoverkauf-checkliste" className="guide-feature">
        <Image
          src="/hero/courtyard.webp"
          alt=""
          width={1774}
          height={887}
          sizes="(max-width: 860px) 128vw, 100vw"
          quality={86}
          priority
        />
        <div>
          <span>Checkliste</span>
          <h2>Welche Unterlagen brauche ich für den Autoverkauf?</h2>
          <span className="text-link">
            Zur Checkliste <Arrow />
          </span>
        </div>
      </Link>
      <h2>Weitere Themen</h2>
      <div className="topic-links">
        {guides.map(([slug, title]) => (
          <Link key={slug} href={`/ratgeber/${slug}`}>
            {title}
            <Arrow />
          </Link>
        ))}
      </div>
    </section>
  );
}
