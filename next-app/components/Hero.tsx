'use client';

import Image from 'next/image';
import { useState } from 'react';
import ValuationForm from './ValuationForm';
import type { CarDetails, ValuationResult } from '@/types';

interface HeroProps {
  onValuationComplete: (details: CarDetails, result: ValuationResult) => void;
  onValuationSubmit?: (formData: CarDetails) => void;
  headline: string;
  subheadline: string;
  accent: 'home' | 'bewerten' | 'verkaufen' | 'vorteile' | 'ratgeber';
  headlineTag?: 'h1' | 'h2';
  points?: string[];
}

export default function Hero({
  onValuationComplete,
  onValuationSubmit,
  headline,
  subheadline,
  accent,
  headlineTag: Title = 'h1',
  points,
}: HeroProps) {
  const [active, setActive] = useState(false);
  return (
    <section className="courtyard" data-active={active} data-page={accent}>
      <div className="astra-wrap courtyard-inner">
        <div className={active ? 'sr-only' : 'pitch'}>
          <Title>{headline}</Title>
          {points?.length ? (
            <ul className="pitch-points">
              {points.map((point) => (
                <li key={point}>
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4.5 10.5l3.5 3.5 7.5-8" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          ) : (
            <p>{subheadline}</p>
          )}
        </div>
        <Image
          className="courtyard-car"
          src="/hero/courtyard.webp"
          alt=""
          width={1774}
          height={887}
          sizes="(max-width: 860px) 128vw, 100vw"
          quality={86}
          priority
        />
        <ValuationForm
          onValuationComplete={onValuationComplete}
          onValuationSubmit={onValuationSubmit}
          active={active}
          setActive={setActive}
        />
      </div>
    </section>
  );
}
