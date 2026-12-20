import React from 'react';
import { HOME_FAQS, type FAQItem } from '@/lib/faqContent';

interface FAQSectionProps {
  title?: string;
  faqs?: FAQItem[];
  sectionId?: string;
  className?: string;
}

/*
 * One plain list instead of a grid of cards: question rows divided by hairlines, the
 * title and a contact line beside them when there is room (container query in
 * globals.css, so it also works inside narrower article columns).
 */
const FAQSection: React.FC<FAQSectionProps> = ({ title, faqs, sectionId, className }) => {
  const resolvedFaqs = faqs ?? HOME_FAQS;
  const resolvedTitle = title ?? 'Häufig gestellte Fragen';
  const resolvedSectionId = sectionId ?? 'faq';
  const headingId = `${resolvedSectionId}-titel`;

  return (
    <section
      id={resolvedSectionId}
      aria-labelledby={headingId}
      className={`faq py-20 bg-gray-50 ${className ?? ''}`.trim()}
    >
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="faq-grid">
          <div className="faq-intro">
            <h2 id={headingId} className="text-2xl md:text-3xl font-black text-brand-dark text-balance">
              {resolvedTitle}
            </h2>
            <p className="mt-4 max-w-sm text-slate-600 font-medium leading-relaxed">
              Ihre Frage ist nicht dabei? Rufen Sie uns an oder schreiben Sie uns.
            </p>
            <p className="mt-3 text-sm font-bold leading-relaxed">
              <a href="tel:+491782415897" className="tnum inline-flex min-h-[44px] items-center text-base text-brand-dark hover:text-brand-orange-contrast">
                0178 2415897
              </a>
              <br />
              <a href="mailto:info@meinautoverkauf.de" className="inline-flex min-h-[32px] items-center text-slate-600 hover:text-brand-orange-contrast">
                info@meinautoverkauf.de
              </a>
            </p>
          </div>

          <div className="border-t border-slate-300">
            {resolvedFaqs.map((faq, i) => (
              <details key={i} className="faq-item group border-b border-slate-200">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left">
                  <span className="text-base md:text-lg font-black leading-snug text-brand-dark transition-colors group-hover:text-brand-orange-contrast">
                    {faq.q}
                  </span>
                  <svg
                    className="mt-1 h-5 w-5 flex-none text-slate-400 transition-transform duration-200 group-open:rotate-180 group-open:text-brand-orange-contrast"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <div className="-mt-1 pb-6 pr-10 max-w-[68ch] text-slate-600 leading-relaxed font-medium">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
