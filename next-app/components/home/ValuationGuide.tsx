/* What moves the price, as a plain list. Copy unchanged from the earlier interactive version. */
const factors = [
  [
    'Alter und Laufleistung',
    'Wir vergleichen Ihr Auto mit Fahrzeugen desselben Baujahrs. Der Kilometerstand zeigt, wie stark es im Verhältnis zum Alter genutzt wurde.',
  ],
  [
    'Modell und Ausstattung',
    'Motor, Getriebe und Extras wie ein Panoramadach unterscheiden selbst ähnliche Modelle. Geben Sie die genaue Variante an, wenn Sie sie kennen.',
  ],
  [
    'Zustand und Schäden',
    'Kratzer, Unfallschäden und anstehende Reparaturen beeinflussen den Wert. Fotos helfen uns, den Aufwand besser einzuschätzen.',
  ],
] as const;

export default function ValuationGuide() {
  return (
    <section className="value-guide" id="ki">
      <div className="astra-wrap editorial-split">
        <div>
          <h2>Was bestimmt den Wert Ihres Autos?</h2>
          <p>
            Die Online-Bewertung vergleicht Ihre Angaben mit aktuellen Marktdaten. Am meisten zählen diese drei
            Punkte.
          </p>
        </div>
        <dl className="value-factors">
          {factors.map(([title, description]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
