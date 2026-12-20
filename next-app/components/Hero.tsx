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
  /** Buttons under the subheadline; the first is the main one. */
  actions?: HeroAction[];
}

export type HeroAction = { label: string; href?: string; opensBrandPicker?: boolean };

export default function Hero({
  onValuationComplete,
  onValuationSubmit,
  headline,
  subheadline,
  accent,
  headlineTag: Title = 'h1',
  actions,
}: HeroProps) {
  const [active, setActive] = useState(false);
  const [brandPickerRequest, setBrandPickerRequest] = useState(0);
  return (
    <section className="courtyard" data-active={active} data-page={accent}>
      <div className="astra-wrap courtyard-inner">
        <div className={active ? 'sr-only' : 'pitch'}>
          <Title>{headline}</Title>
          <p>{subheadline}</p>
          {actions?.length ? (
            <div className="pitch-actions">
              {actions.map(({ label, href, opensBrandPicker }, i) => {
                const className = i === 0 ? 'astra-button' : 'astra-button secondary';
                const content = (
                  <>
                    {label}
                    {i === 0 && <Arrow />}
                  </>
                );
                return opensBrandPicker || !href ? (
                  <button
                    key={label}
                    type="button"
                    className={className}
                    aria-haspopup="dialog"
                    onClick={() => setBrandPickerRequest((n) => n + 1)}
                  >
                    {content}
                  </button>
                ) : (
                  <Link key={label} href={href} className={className}>
                    {content}
                  </Link>
                );
              })}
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
          brandPickerRequest={brandPickerRequest}
        />
      </div>
    </section>
  );
}
