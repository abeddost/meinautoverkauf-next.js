'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import ValuationForm from './ValuationForm';
import { Arrow } from './Arrow';
import type { CarDetails, ValuationResult } from '@/types';

interface HeroProps {
  onValuationComplete: (details: CarDetails, result: ValuationResult) => void;
  onValuationSubmit?: (formData: CarDetails) => void;
  headline: string;
  subheadline: string;
  accent: 'home' | 'bewerten' | 'verkaufen' | 'vorteile' | 'ratgeber';
  headlineTag?: 'h1' | 'h2';
  actions?: { label: string; href: string }[];
  /** 'form' renders only the valuation form, without photo or headline block. */
  variant?: 'hero' | 'form';
}

export default function Hero({
  onValuationComplete,
  onValuationSubmit,
  headline,
  subheadline,
  accent,
  headlineTag: Title = 'h1',
  actions,
  variant = 'hero',
}: HeroProps) {
  const [active, setActive] = useState(false);
  if (variant === 'form') {
    return (
      <section className="form-only" data-active={active}>
        <div className="astra-wrap form-only-inner">
          <Title className="sr-only">{headline}</Title>
          <ValuationForm
            onValuationComplete={onValuationComplete}
            onValuationSubmit={onValuationSubmit}
            active={active}
            setActive={setActive}
            openBrandPicker
          />
        </div>
      </section>
    );
  }
  return (
    <section className="courtyard" data-active={active} data-page={accent}>
      <div className="astra-wrap courtyard-inner">
        <div className={active ? 'sr-only' : 'pitch'}>
          <Title>{headline}</Title>
          <p>{subheadline}</p>
          {actions?.length ? (
            <div className="pitch-actions">
              {actions.map(({ label, href }, i) => (
                <Link key={href} href={href} className={i === 0 ? 'astra-button' : 'astra-button secondary'}>
                  {label}
                  {i === 0 && <Arrow />}
                </Link>
              ))}
            </div>
          ) : null}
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
