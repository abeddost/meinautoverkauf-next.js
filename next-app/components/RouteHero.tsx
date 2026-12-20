'use client';

import Hero from '@/components/Hero';
import { useValuationRouting } from '@/components/useValuationRouting';

interface RouteHeroProps {
  headline: string;
  subheadline: string;
  accent: 'home' | 'bewerten' | 'verkaufen' | 'vorteile' | 'ratgeber';
  headlineTag?: 'h1' | 'h2';
  /** Small uppercase label above the headline. */
  eyebrow?: string;
}

export default function RouteHero({
  headline,
  subheadline,
  accent,
  headlineTag = 'h2',
  eyebrow,
}: RouteHeroProps) {
  const { handleValuationSubmit, handleValuationComplete } = useValuationRouting();

  return (
    <Hero
      onValuationComplete={handleValuationComplete}
      onValuationSubmit={handleValuationSubmit}
      headline={headline}
      subheadline={subheadline}
      accent={accent}
      headlineTag={headlineTag}
      eyebrow={eyebrow}
    />
  );
}
