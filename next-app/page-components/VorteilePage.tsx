import React from 'react';
import Link from 'next/link';
import FAQSection from '@/components/FAQSection';
import { VORTEILE_FAQS } from '@/lib/faqContent';

const VorteilePage: React.FC = () => {
  return (
    <div className="page-content">
      <div className="astra-wrap py-12 max-w-5xl">
        <section id="vorteile-content" className="max-w-4xl mx-auto">
          <h2 className="text-3xl tracking-tight font-semibold">Was passiert beim Termin?</h2>
          <p className="mt-4 font-medium text-slate-700">Planen Sie für die Fahrzeugprüfung etwa 45 bis 60 Minuten ein. Wir sehen uns den Zustand und die Unterlagen gemeinsam mit Ihnen an. Dann erhalten Sie ein konkretes Angebot.</p>
          <p className="mt-4 font-medium text-slate-700">Wenn Sie verkaufen möchten, bereiten wir den Kaufvertrag vor. Sie erhalten eine Kopie für Ihre Unterlagen und wir kümmern uns um die Abmeldung.</p>
        </section>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <section className="prose prose-lg max-w-none text-slate-700 space-y-8">
            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">KI-gestützte faire Preisermittlung</h2>
            <p className="font-medium leading-relaxed">
              Beim <strong>Auto Ankauf</strong> ist der Preis entscheidend. Wir setzen auf modernste künstliche Intelligenz, die kontinuierlich tausende Transaktionen analysiert. Mit unserer <Link href="/auto-bewerten" className="text-brand-orange-contrast font-bold hover:underline">kostenlosen Bewertung</Link> erhalten Sie in 2 Minuten einen fairen Preis. Unsere Algorithmen bewerten nicht nur den aktuellen Zustand Ihres Fahrzeugs, sondern auch Marktdynamik, regionale Nachfrage und saisonale Trends. Das Ergebnis: Sie erhalten einen fairen, marktgerechten Preis – oft höher als bei lokalen Händlern, die nur ihr eigenes Inventar im Blick haben.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-brand-dark mt-8 mb-4">Transparente Bewertung ohne versteckte Kosten</h3>
            <p className="font-medium leading-relaxed">
              <strong>Autoankauf ohne versteckte Kosten</strong> ist für uns selbstverständlich. Der Preis, den wir Ihnen nennen, ist der Preis, den Sie erhalten – ohne Abzüge, ohne Gebühren, ohne Überraschungen. Andere Anbieter ziehen nachträglich "Bearbeitungsgebühren" oder "Logistikkosten" ab. Nicht bei uns.
            </p>

            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">Autoankauf mit Abholung im Rhein-Main-Gebiet</h2>
            <p className="font-medium leading-relaxed">
              Sie möchten Ihr <strong>Gebrauchtwagen verkaufen</strong>, aber haben keine Zeit für lange Fahrten? Unser <strong>Autoankauf mit Abholung</strong> macht es im Rhein-Main-Gebiet möglich: Nach Absprache kommen wir zu Ihnen nach Hause, prüfen das Fahrzeug vor Ort, unterzeichnen den Vertrag und nehmen das Auto direkt mit. Innerhalb unseres Einzugsgebiets ist dieser Service vollkommen kostenlos – keine Kilometer-Pauschalen, keine versteckten Gebühren.
            </p>

            <h3 className="text-lg md:text-xl font-bold text-brand-dark mt-8 mb-4">Online-Bewertung deutschlandweit, Übergabe an drei Standorten</h3>
            <p className="font-medium leading-relaxed">
              Egal ob Sie in München, Berlin, Hamburg, <Link href="/autoankauf-frankfurt" className="text-brand-orange-contrast font-bold hover:underline">Frankfurt</Link>, <Link href="/autoankauf-wiesbaden" className="text-brand-orange-contrast font-bold hover:underline">Wiesbaden</Link>, <Link href="/autoankauf-mainz" className="text-brand-orange-contrast font-bold hover:underline">Mainz</Link>, Köln, Stuttgart oder einer kleineren Stadt wohnen – die Online-Bewertung können Sie überall nutzen. Die Übergabe findet an einem unserer Standorte in Bodenheim, Rüsselsheim oder Wiesbaden statt; eine Abholung bieten wir nach Absprache im Rhein-Main-Gebiet an.
            </p>

            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">Sofortige Auszahlung – Auto verkaufen sofort Geld</h2>
            <p className="font-medium leading-relaxed">
              Beim Privatverkauf warten Sie oft Tage oder Wochen auf das Geld. Bei uns nicht. <strong>Auto verkaufen sofort Geld</strong> bedeutet: Sobald der Vertrag unterzeichnet ist, erfolgt die Überweisung auf Ihr Konto – oft noch am selben Tag. Keine Schecks, keine verzögerten Zahlungen, keine "das Geld ist unterwegs"-Ausreden. Sie erhalten Ihr Geld sofort und sicher per Banküberweisung.
            </p>

            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">Papierkram-Service – Auto verkaufen ohne Papierkram</h2>
            <p className="font-medium leading-relaxed">
              <strong>Auto verkaufen ohne Papierkram</strong> klingt zu schön, um wahr zu sein? Nicht bei uns. Wir übernehmen die gesamte Bürokratie für Sie:
            </p>
            <ul className="list-disc pl-6 space-y-3 font-medium">
              <li><strong>Abmeldung bei der Zulassungsstelle:</strong> Wir kümmern uns um alle Formalitäten.</li>
              <li><strong>Kaufvertrag vorbereitet:</strong> Sie müssen nur noch unterschreiben.</li>
              <li><strong>Finanzierung ablösen:</strong> Wenn Ihr Auto noch finanziert ist, kommunizieren wir direkt mit Ihrer Bank.</li>
              <li><strong>Versicherung informieren:</strong> Wir geben Ihnen alle nötigen Unterlagen für Ihre Versicherung.</li>
              <li><strong>Exportpapiere:</strong> Falls Ihr Auto exportiert wird, erstellen wir alle notwendigen Dokumente.</li>
            </ul>

            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">Finanzierungsservice – Restkredit? Kein Problem!</h2>
            <p className="font-medium leading-relaxed">
              Viele Autobesitzer glauben, sie können ihr Fahrzeug nicht verkaufen, solange noch ein Kredit läuft. Das stimmt nicht! Wir bieten einen vollständigen Finanzierungsservice:
            </p>
            <ul className="list-disc pl-6 space-y-3 font-medium">
              <li>Wir kontaktieren Ihre finanzierende Bank direkt</li>
              <li>Wir begleichen die Restschuld aus dem Kaufpreis</li>
              <li>Sie erhalten den Differenzbetrag ausgezahlt</li>
              <li>Kein zusätzlicher Aufwand für Sie</li>
            </ul>
            <p className="font-medium leading-relaxed mt-4">
              Dieser Service ist selbstverständlich kostenlos und erspart Ihnen viel Zeit und Kommunikation mit der Bank.
            </p>

            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">Flexible Terminplanung nach Ihrem Zeitplan</h2>
            <p className="font-medium leading-relaxed">
              Wir wissen, dass Ihr Alltag vollgepackt ist. Deshalb bieten wir maximale Flexibilität bei der Terminplanung. Sie bestimmen, wann und wo wir Ihr Fahrzeug prüfen und abholen:
            </p>
            <ul className="list-disc pl-6 space-y-3 font-medium">
              <li><strong>Abendtermine:</strong> Auch nach Feierabend verfügbar</li>
              <li><strong>Wochenendservice:</strong> Samstags und oft auch sonntags</li>
              <li><strong>Kurzfristige Termine:</strong> Oft innerhalb von 24 Stunden</li>
              <li><strong>Flexible Stornierung:</strong> Termin ändern oder absagen ohne Gebühren</li>
            </ul>

            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mt-16 mb-6">Kundenerlebnis: Was Sie von uns erwarten können</h2>
            <p className="font-medium leading-relaxed">
              Unser Ziel ist, dass der Verkauf Ihres <strong>Gebrauchtwagens</strong> sich fair, transparent und gut organisiert anfühlt. Deshalb legen wir den Fokus auf:
            </p>
            <ul className="list-disc pl-6 space-y-3 font-medium">
              <li><strong>Ehrliche Kommunikation:</strong> Keine falschen Versprechungen oder Lockangebote</li>
              <li><strong>Professionelles Team:</strong> Freundliche, kompetente Mitarbeiter</li>
              <li><strong>Schnelle Reaktionszeiten:</strong> Ihre Anfragen werden zeitnah beantwortet</li>
              <li><strong>Faire Behandlung:</strong> Jeder Kunde ist uns wichtig</li>
            </ul>
          </section>

          {/* Key Benefits Grid */}
          <div className="mt-20 mb-20">
            <h2 className="text-xl lg:text-2xl font-black text-brand-dark text-center mb-12">Alle Vorteile auf einen Blick</h2>
            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {[
                { 
                  num: "01",
                  title: "Marktgerechte Preisermittlung", 
                  desc: "KI-gestützte Bewertung basierend auf aktuellen Marktdaten und echten Verkaufspreisen." 
                },
                { 
                  num: "02",
                  title: "Kostenlose Abholung in Rhein-Main", 
                  desc: "Im Rhein-Main-Gebiet kommen wir nach Absprache zu Ihnen – ohne zusätzliche Kosten." 
                },
                { 
                  num: "03",
                  title: "Sofort-Überweisung", 
                  desc: "Auszahlung per Echtzeit-Banküberweisung direkt nach Vertragsunterzeichnung." 
                },
                { 
                  num: "04",
                  title: "Komplette Papierarbeit", 
                  desc: "Wir übernehmen Abmeldung, Verträge und alle Formalitäten für Sie." 
                },
                { 
                  num: "05",
                  title: "Keine Haftung", 
                  desc: "Verkaufen Sie 'wie gesehen' – ohne spätere Reklamationen oder Gewährleistung." 
                },
                { 
                  num: "06",
                  title: "Finanzierungsablösung", 
                  desc: "Wir lösen Ihren bestehenden Autokredit direkt bei der Bank ab." 
                },
                { 
                  num: "07",
                  title: "Flexible Termine", 
                  desc: "Abend- und Wochenendtermine nach Ihrem Zeitplan verfügbar." 
                },
                { 
                  num: "08",
                  title: "Keine versteckten Kosten", 
                  desc: "Transparente Preisgestaltung ohne Gebühren, Pauschalen oder Abzüge." 
                },
                { 
                  num: "09",
                  title: "Auch defekte Autos", 
                  desc: "Wir kaufen Fahrzeuge in jedem Zustand – auch mit Motorschaden oder Unfallschaden." 
                }
              ].map((benefit, i) => (
                <div key={i} className="py-5 grid sm:grid-cols-3 gap-2 sm:gap-6">
                  <h3 className="font-semibold text-brand-dark text-lg">{benefit.title}</h3>
                  <p className="text-slate-600 sm:col-span-2">{benefit.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-[3.5rem] p-16 text-center text-white relative overflow-hidden my-20 border border-slate-700/60 shadow-2xl">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-brand-orange/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <h2 className="text-xl lg:text-2xl font-black mb-6">Überzeugen Sie sich selbst von unserem Autoankauf</h2>
              <p className="text-slate-100 mb-12 max-w-2xl mx-auto font-semibold text-lg">
                Viele Kunden nutzen unseren Service, um ihren <strong>Gebrauchtwagen zu verkaufen</strong>. Starten Sie jetzt Ihre kostenlose Bewertung – unverbindlich und in nur 2 Minuten.
              </p>
              <Link href="/auto-bewerten" className="astra-button">
                Jetzt kostenlos Auto bewerten
              </Link>
            </div>
          </div>
        </div>

          <FAQSection
            title="Häufig gestellte Fragen zu unseren Vorteilen"
            sectionId="faq-vorteile"
            className="mt-24"
            faqs={VORTEILE_FAQS}
          />

        <div className="max-w-4xl mx-auto">
          {/* Conclusion */}
          <section className="mt-16 bg-gradient-to-br from-slate-50 to-white rounded-3xl p-10 border border-slate-100">
            <h2 className="text-xl lg:text-2xl font-black text-brand-dark mb-6 text-center">Fazit: Autoankauf mit maximalen Vorteilen</h2>
            <p className="text-slate-700 font-medium leading-relaxed mb-4">
              Wenn Sie Ihr <strong>Auto verkaufen</strong> möchten, bietet Ihnen Meinautoverkauf.de den besten Service auf dem Markt. <strong>Wir kaufen dein Auto</strong> schnell, sicher und zum fairen Preis – mit allen Vorteilen, die Sie sich wünschen können.
            </p>
            <p className="text-slate-700 font-medium leading-relaxed mb-4">
              Ob <strong>Auto verkaufen schnell</strong>, <strong>Auto verkaufen ohne Risiko</strong>, <strong>Autoankauf mit Abholung</strong>, <strong>Auto verkaufen sofort Geld</strong>, <strong>Auto verkaufen ohne Papierkram</strong> oder <strong>Autoankauf ohne versteckte Kosten</strong> – wir erfüllen all diese Anforderungen und noch mehr.
            </p>
            <p className="text-slate-700 font-medium leading-relaxed mb-6">
              Starten Sie jetzt Ihre <Link href="/auto-bewerten" className="text-brand-orange-contrast font-bold hover:underline">kostenlose Bewertung</Link> und überzeugen Sie sich selbst von unseren Vorteilen. Erfahren Sie mehr über den <Link href="/auto-verkaufen" className="text-brand-orange-contrast font-bold hover:underline">Verkaufsprozess</Link> oder nutzen Sie unseren <Link href="/ratgeber" className="text-brand-orange-contrast font-bold hover:underline">Verkaufs-Ratgeber</Link> für Tipps.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default VorteilePage;
