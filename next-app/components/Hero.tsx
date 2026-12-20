'use client';

import React from 'react';
import ValuationForm from './ValuationForm';
import { CarDetails, ValuationResult } from '@/types';

interface HeroProps {
  onValuationComplete: (details: CarDetails, result: ValuationResult) => void;
  /** If provided, form submits to analyzing page instead of calling API inline. */
  onValuationSubmit?: (formData: CarDetails) => void;
  headline?: string;
  subheadline?: string;
  /** Kept for the RouteHero API; every page now shares the same photo hero. */
  accent?: 'home' | 'bewerten' | 'verkaufen' | 'vorteile' | 'ratgeber';
  headlineTag?: 'h1' | 'h2';
}

// Facts the site already states elsewhere (FAQ, Vorteile). No numbers or ratings.
const FACTS = ['Online-Bewertung kostenlos', 'Abmeldung übernehmen wir', 'Auszahlung per Überweisung oder bar'];

// TODO(owner): the hero photo is AI-generated (Higgsfield, Dec 2026) and shows no real
// vehicle of ours. Replace public/hero/weinberg-* with a real photo of the yard or a
// car bought in Bodenheim when one is available (same file names, same crops).
const HERO_ALT = 'Dunkles Auto auf einem Weinbergweg in Rheinhessen in der Abenddämmerung, im Hintergrund ein Dorf mit Kirchturm';

const Hero: React.FC<HeroProps> = ({ onValuationComplete, onValuationSubmit, headline, subheadline, headlineTag }) => {
  const heroHeadline = headline ?? 'Auto verkaufen online – Einfach, schnell & stressfrei';
  const heroSubheadline = subheadline ?? 'Autoankauf – Wir kaufen Ihr Auto zum fairen Preis';
  const HeadlineTag = headlineTag ?? 'h1';
  const isLongHeadline = heroHeadline.length > 60;

  return (
    <section
      id="bewerten"
      data-hero-photo
      className="relative isolate -mt-16 lg:-mt-20 scroll-mt-16 lg:scroll-mt-20 overflow-hidden bg-[#0b1328] text-white"
    >
      {/* Photo: a short band on phones (so the form starts high), the full section from md up.
          Phones get the wide picture too, cropped to the car: it stays small and low, clear of the headline. */}
      <div className="absolute inset-x-0 top-0 -z-10 h-[min(88vw,380px)] md:h-full">
        <picture>
          <source
            type="image/avif"
            srcSet="/hero/weinberg-828.avif 828w, /hero/weinberg-1280.avif 1280w, /hero/weinberg-1920.avif 1920w"
            sizes="(max-width: 767px) 160vw, 100vw"
          />
          <source
            type="image/webp"
            srcSet="/hero/weinberg-828.webp 828w, /hero/weinberg-1280.webp 1280w, /hero/weinberg-1920.webp 1920w"
            sizes="(max-width: 767px) 160vw, 100vw"
          />
          <img
            src="/hero/weinberg-1280.webp"
            alt={HERO_ALT}
            width={1280}
            height={720}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-[14%_50%] md:object-[38%_70%]"
          />
        </picture>
        {/* Legibility: darker under the header and behind the text, fading into the navy below on phones */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b1328]/70 via-[#0b1328]/10 to-[#0b1328] md:to-[#0b1328]/40" />
        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-[#0b1328]/75 via-[#0b1328]/35 to-transparent" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-16 pt-[5.5rem] md:pt-28 lg:pt-32 pb-10 lg:pb-16 md:min-h-[100svh] md:flex md:items-center">
        <div className="grid w-full grid-cols-1 gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 lg:items-start">
          {/* On phones this block reserves the photo band, so the form starts just above its lower edge */}
          <div className="min-h-[calc(min(88vw,380px)-8rem)] md:min-h-0 lg:col-span-7 lg:row-start-1 lg:pt-6">
            <HeadlineTag
              className={`font-bold tracking-[-0.02em] text-white text-balance ${
                isLongHeadline
                  ? 'max-w-[26ch] text-[26px] leading-[1.15] sm:text-[30px] lg:text-[40px] lg:leading-[1.1]'
                  : 'max-w-[18ch] text-[34px] leading-[1.05] sm:text-[44px] lg:text-[60px] lg:leading-[1.02]'
              }`}
            >
              {heroHeadline}
            </HeadlineTag>
            <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-white/85 sm:text-base lg:mt-5 lg:text-lg">
              {heroSubheadline}
            </p>
          </div>

          <div className="relative z-10 w-full lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <ValuationForm onValuationComplete={onValuationComplete} onValuationSubmit={onValuationSubmit} />
          </div>

          <div className="lg:col-span-7 lg:row-start-2">
            <ul className="flex flex-col gap-2 text-[15px] text-white/90 sm:flex-row sm:flex-wrap sm:gap-x-6 lg:gap-y-2">
              {FACTS.map((fact) => (
                <li key={fact} className="flex items-center gap-2.5">
                  <svg className="h-4 w-4 flex-none text-brand-orange" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
