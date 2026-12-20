'use client';

import { Arrow } from './Arrow';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const marks: Record<string, ReactNode> = {
  VW: (
    <>
      <circle r="17" />
      <path d="M-7-15 0-1 7-15M-15-7-7 10 0-2 7 10 15-7" />
    </>
  ),
  BMW: (
    <>
      <circle r="18" />
      <circle r="12" />
      <path fill="currentColor" stroke="none" d="M0 0v-12A12 12 0 0 0-12 0h24A12 12 0 0 1 0 12Z" />
      <text y="-13" textAnchor="middle" stroke="none" fill="currentColor" fontSize="5" fontWeight="800">
        B M W
      </text>
    </>
  ),
  'Mercedes-Benz': (
    <>
      <circle r="17" />
      <path fill="currentColor" stroke="none" d="M0-17 2 0 15 8 0 3-15 8-2 0Z" />
    </>
  ),
  Audi: [-18, -6, 6, 18].map((x) => <circle key={x} cx={x} r="8" />),
  Opel: (
    <>
      <circle r="16" />
      <path d="M-23-4H4L1 0H14L23 4H-4L-1 0H-14Z" fill="currentColor" />
    </>
  ),
  Renault: <path d="M0-19 12 0 0 19-12 0ZM-3-14 6 0-3 14M3 14-6 0 3-14" />,
};

export function BrandMark({ brand }: { brand: string }) {
  if (!Object.hasOwn(marks, brand)) return null;
  return (
    <svg viewBox="-28 -21 56 42" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
      {marks[brand]}
    </svg>
  );
}

export function QuickBrands({ pick, expanded = false, selected }: {
  pick: (name: string) => void;
  expanded?: boolean;
  selected?: string;
}) {
  return (
    <div className={expanded ? 'quick-brands expanded' : 'quick-brands'}>
      {Object.keys(marks)
        .slice(0, expanded ? 6 : 4)
        .map((brand) => (
          <button type="button" key={brand} aria-pressed={expanded ? undefined : selected === brand} onClick={() => pick(brand)}>
            <BrandMark brand={brand} />
            {brand === 'Mercedes-Benz' ? 'Mercedes' : brand}
          </button>
        ))}
    </div>
  );
}

// Body outline, windows, rear axle and headlight position for the eight body styles.
const profiles: Record<string, [string, string, number, number]> = {
  Limousine: [
    'M6 38 9 27 Q11 23 37 20 L57 7 Q63 4 88 6 Q94 6 114 19 L131 22 135 38Z',
    'M46 20 61 10H76V20Z M81 10H89L106 19 81 20Z',
    110,
    27,
  ],
  Kombi: [
    'M6 38 9 27 Q11 23 37 20 L57 7 Q63 5 120 6 L132 20 135 38Z',
    'M46 20 60 10H76V20Z M81 10H117L124 19 81 20Z',
    110,
    27,
  ],
  'SUV / Geländewagen': [
    'M6 38 9 22 Q12 19 36 17 L52 3 Q58 1 116 2 L132 16 135 38Z',
    'M43 17 55 6H76V17Z M81 6H113L124 17H81Z',
    110,
    22,
  ],
  Kleinwagen: [
    'M9 38 13 28 33 21 Q48 5 60 5 H91 Q98 5 105 18 L111 38Z',
    'M41 20 57 9H68V20Z M73 9H92L98 19 73 20Z',
    89,
    27,
  ],
  Cabrio: ['M6 38 9 28 Q13 22 42 21 L62 8H66L55 20H86L96 14 101 19 129 20 135 38Z', '', 110, 27],
  Coupé: ['M6 38 8 30 Q14 24 48 20 Q73 -1 106 16 L131 22 135 38Z', 'M57 20 Q76 7 96 17 L82 20Z', 110, 27],
  Van: ['M6 38 10 24 28 19 42 3 Q48 0 124 1 L133 15 135 38Z', 'M36 19 47 6H67V19Z M72 6H119L124 18H72Z', 110, 27],
  'Pick-up': ['M6 38 9 22 30 18 43 3H86L90 18H135V38Z', 'M38 17 48 7H62V17Z M67 7H81L83 17Z', 110, 22],
};

export function CarProfile({ name }: { name: string }) {
  const shape = profiles[name];
  if (!shape) return null;
  const [outline, windows, rear, lamp] = shape;
  return (
    <svg aria-hidden="true" viewBox="0 0 140 52">
      <g transform={rear === 89 ? 'translate(10 0)' : undefined}>
        <path fill="#43526a" d={outline} />
        {windows && <path fill="#f3f6fb" d={windows} />}
        <rect x={rear === 89 ? 14 : 9} y={lamp} width="12" height="4" rx="2" fill="#ff7a1a" />
        <rect x={rear + 12} y="23" width="9" height="4" rx="1" fill="#ff7a1a" />
        {[30, rear].map((x) => (
          <g key={x}>
            <circle cx={x} cy="37" r="11" stroke="white" strokeWidth="2" fill="#0f172a" />
            <circle cx={x} cy="37" r="5" fill="#c7cfd9" />
          </g>
        ))}
      </g>
    </svg>
  );
}

interface PickerProps {
  mode: 'brand' | 'body';
  options: string[];
  value: string;
  otherBrand: string;
  pick: (value: string) => void;
  dismiss: () => void;
}

export default function VehiclePicker({ mode, options, value, otherBrand, pick, dismiss }: PickerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(value);
  const brand = mode === 'brand';
  const matches = options.filter((option) => option.toLowerCase().includes(query.trim().toLowerCase()));
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    modal.querySelector('input')?.focus();
    return () => modal.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className="vehicle-picker"
      aria-labelledby="picker-title"
      onCancel={dismiss}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <div>
        <div className="picker-heading">
          <h2 id="picker-title">{brand ? 'Ihre Fahrzeugmarke wählen' : 'Karosserieform'}</h2>
          <button type="button" aria-label="Schließen" onClick={dismiss}>
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <path d="M5 5l14 14M5 19L19 5" />
            </svg>
          </button>
        </div>
        {brand ? (
          <>
            <input
              type="search"
              aria-label="Marke suchen"
              placeholder="Marke suchen"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && matches.length === 1) pick(matches[0]);
              }}
            />
            {!query && <QuickBrands expanded pick={pick} />}
            {query && !matches.length && (
              <p className="mt-4 text-slate-600">Marke nicht gefunden? Geben Sie sie selbst ein.</p>
            )}
            <div className="brand-list">
              {matches.map((name) => (
                <button key={name} type="button" onClick={() => pick(name)}>
                  {name}
                  <Arrow />
                </button>
              ))}
              <button type="button" onClick={() => pick(otherBrand)}>
                Andere Marke
                <Arrow />
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="body-choices">
              {options.map((name) => (
                <button
                  key={name}
                  type="button"
                  aria-pressed={name === selected}
                  onClick={() => setSelected(name)}
                >
                  <CarProfile name={name} />
                  {name}
                </button>
              ))}
            </div>
            <button type="button" className="astra-button" disabled={!selected} onClick={() => pick(selected)}>
              Übernehmen
              <Arrow />
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
