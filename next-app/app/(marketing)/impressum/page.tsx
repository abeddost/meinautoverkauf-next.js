import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Impressum',
  description: 'Impressum von Meinautoverkauf.de – Angaben gemäß § 5 TMG, Kontakt und rechtliche Hinweise.',
  robots: { index: false, follow: false },
};

export default function ImpressumPage() {
  return (
    <div className="legal-page">
      <div className="container mx-auto px-4 py-10 lg:py-16 max-w-4xl">
        <div className="bg-white rounded-2xl p-5 sm:p-8 lg:p-12 shadow-sm border border-slate-100">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-brand-dark mb-8">Impressum</h1>

          <div className="space-y-10 text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-xl lg:text-2xl font-black text-brand-dark">Angaben gemäß § 5 TMG</h2>
              <p>Meinautoverkauf.de</p>
              <p>Autohaus HF – Inhaber: Idris Sarwari</p>
              <p>Am Kuemmerling 41a</p>
              <p>55294 Bodenheim</p>
              <p>Deutschland</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl lg:text-2xl font-black text-brand-dark">Kontakt</h2>
              <p>
                Telefon:{' '}
                <a className="text-brand-orange-contrast font-bold hover:underline" href="tel:+491782415897">
                  0178 2415897
                </a>
              </p>
              <p>
                E-Mail:{' '}
                <a className="text-brand-orange-contrast font-bold hover:underline" href="mailto:info@meinautoverkauf.de">
                  info@meinautoverkauf.de
                </a>
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl lg:text-2xl font-black text-brand-dark">Umsatzsteuer-ID</h2>
              <p>Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:</p>
              <p>DE332778289</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl lg:text-2xl font-black text-brand-dark">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
              </h2>
              <p>Idris Sarwari</p>
              <p>Am Kuemmerling 41a</p>
              <p>55294 Bodenheim</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl lg:text-2xl font-black text-brand-dark">EU-Streitschlichtung</h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                <a
                  className="text-brand-orange-contrast font-bold hover:underline"
                  href="https://ec.europa.eu/consumers/odr/"
                  target="_blank"
                  rel="noreferrer"
                >
                  https://ec.europa.eu/consumers/odr/
                </a>
                .
              </p>
              <p>Unsere E-Mail-Adresse finden Sie oben im Impressum.</p>
            </section>

            <section className="space-y-2">
              <h2 className="text-xl lg:text-2xl font-black text-brand-dark">
                Verbraucherstreitbeilegung / Universalschlichtungsstelle
              </h2>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
                Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
