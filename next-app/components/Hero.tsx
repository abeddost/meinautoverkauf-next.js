'use client';

import { CourtyardPhoto } from './Courtyard';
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
  eyebrow?: string;
}

export default function Hero({
  onValuationComplete,
  onValuationSubmit,
  headline,
  subheadline,
  accent,
  headlineTag: Title = 'h1',
  eyebrow,
}: HeroProps) {
  const [active, setActive] = useState(false);
  return (
    <section className="courtyard" data-active={active} data-page={accent}>
      <div className="astra-wrap courtyard-inner">
        <div className="pitch">
          {eyebrow && <p className="pitch-eyebrow">{eyebrow}</p>}
          <Title>{headline}</Title>
          <p>{subheadline}</p>
        </div>
        <CourtyardPhoto home={accent === 'home'} />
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
