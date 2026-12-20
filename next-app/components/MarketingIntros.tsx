import Image from 'next/image';
import Link from 'next/link';
import { Arrow } from './Arrow';

const steps = [
  ['Online bewerten', 'Sie geben Ihre Fahrzeugdaten ein und sehen eine erste Preisspanne.'],
  ['Vor Ort prüfen lassen', 'Wir prüfen Ihr Fahrzeug gemeinsam mit Ihnen beim Autohaus HF.'],
  ['Angebot prüfen', 'Sie entscheiden, ob Sie verkaufen. Wir übernehmen die Abmeldung.'],
];

const tasks = [
  ['Inserat', 'Sie selbst', 'Entfällt'],
  ['Besichtigung', 'Sie selbst', 'Wir vor Ort'],
  ['Kaufvertrag', 'Sie selbst', 'Wir'],
  ['Abmeldung', 'Nach Absprache', 'Wir'],
];

function Introduction({ benefits = false }: { benefits?: boolean }) {
  return (
    <div className={benefits ? 'intro-photo evening' : 'intro-photo'}>
      <div className="astra-wrap">
        <h1>{benefits ? 'Verkaufen ohne Besichtigungstour.' : 'Ihr Auto verkaufen in Bodenheim.'}</h1>
        <p>
          {benefits
            ? 'Ein Termin bei uns ersetzt die Treffen mit einzelnen Interessenten.'
            : 'Online den Wert einschätzen, vor Ort prüfen lassen und in Ruhe über unser Angebot entscheiden.'}
        </p>
        <Link className="astra-button" href="/auto-bewerten">
          Auto bewerten <Arrow />
        </Link>
      </div>
      <Image
        alt=""
        src={benefits ? '/hero/abend.webp' : '/hero/rhein.webp'}
        width={benefits ? 1672 : 1942}
        height={benefits ? 941 : 809}
        sizes="(max-width: 860px) 100vw, 60vw"
        quality={86}
        priority
      />
    </div>
  );
}

export function SellIntro() {
  return (
    <section className="page-intro">
      <Introduction />
      <div className="astra-wrap intro-below">
        <h2>Vom ersten Klick zum Verkauf</h2>
        <ol className="topic-links">
          {steps.map(([title, copy], i) => (
            <li key={title}>
              <span aria-hidden="true">0{i + 1}</span>
              <div>
                <h3>{title}</h3>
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
      <Introduction benefits />
      <div className="astra-wrap intro-below">
        <h2 id="comparison">Wer kümmert sich darum?</h2>
        <table aria-labelledby="comparison">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Aufgabe</span>
              </th>
              <th scope="col">Privatverkauf</th>
              <th scope="col">Autohaus HF</th>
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
