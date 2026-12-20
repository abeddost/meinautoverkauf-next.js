'use client';

import { useState, type ReactNode } from 'react';
import { Arrow } from '../Arrow';

const factors = [
  [
    'Alter und Laufleistung',
    'Wir vergleichen Ihr Auto mit Fahrzeugen desselben Baujahrs. Der Kilometerstand zeigt, wie stark es im Verhältnis zum Alter genutzt wurde.',
    22,
    65,
  ],
  [
    'Modell und Ausstattung',
    'Motor, Getriebe und Extras wie ein Panoramadach unterscheiden selbst ähnliche Modelle. Geben Sie die genaue Variante an, wenn Sie sie kennen.',
    54,
    27,
  ],
  [
    'Zustand und Schäden',
    'Kratzer, Unfallschäden und anstehende Reparaturen beeinflussen den Wert. Fotos helfen uns, den Aufwand besser einzuschätzen.',
    83,
    49,
  ],
] as const;

export default function ValuationGuide({ children }: { children: ReactNode }) {
  const [selected, setSelected] = useState<number | null>(0);
  const toggle = (index: number) => setSelected((active) => (active === index ? null : index));
  return (
    <section className="value-guide" id="ki">
      <div className="astra-wrap editorial-split">
        <div>
          <h2>Was bestimmt den Wert Ihres Autos?</h2>
          <p>
            Unsere KI vergleicht Ihre Angaben mit aktuellen Marktdaten. Wählen Sie einen Punkt am Auto, um
            mehr über die Bewertung zu erfahren.
          </p>
        </div>
        <div className="value-model">
          {children}
          {factors.map(([title, , x, y], i) => (
            <button
              type="button"
              key={title}
              aria-label={title}
              aria-pressed={selected === i}
              aria-controls={'factor-' + i}
              style={{ left: x + '%', top: y + '%' }}
              onClick={() => toggle(i)}
            >
              <span aria-hidden="true">{i + 1}</span>
            </button>
          ))}
        </div>
        <div id="value-factors">
          {factors.map(([title, description], i) => (
            <div key={title}>
              <h3>
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={selected === i}
                  aria-controls={'factor-' + i}
                >
                  <span aria-hidden="true">{i + 1}</span>
                  {title}
                </button>
              </h3>
              <p id={'factor-' + i} hidden={selected !== i}>
                {description}
              </p>
            </div>
          ))}
          <a className="text-link" href="#bewerten">
            Jetzt kostenlos bewerten <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
