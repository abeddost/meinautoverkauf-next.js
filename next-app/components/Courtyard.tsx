import { getImageProps } from 'next/image';
import type { ReactNode } from 'react';

/**
 * Desktop: mirrored photos (number plate kept the right way round), car on the left, form on the right.
 * Phones: the original grey Mercedes on every page, as a strip between headline and form.
 * TODO(owner): all hero photos are AI-generated; replace with real photos of the yard.
 */
export function CourtyardPhoto({ home }: { home: boolean }) {
  const common = { alt: '', sizes: '(max-width: 860px) 155vw, 100vw', quality: 86, priority: true };
  const { props: desktop } = getImageProps({
    ...common,
    src: home ? '/hero/porsche-mirrored.webp' : '/hero/courtyard-black-mercedes-mirrored.webp',
    width: 1448,
    height: 1086,
  });
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({
    ...common,
    src: '/hero/courtyard.webp',
    width: 1774,
    height: 887,
  });
  return (
    <div className="courtyard-scene">
      <picture>
        <source media="(max-width: 860px)" srcSet={mobileSrcSet} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt="" comes from getImageProps */}
        <img {...desktop} className="courtyard-car" />
      </picture>
    </div>
  );
}

export function TrustNote({ children }: { children: ReactNode }) {
  return (
    <div className="trust-note">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2 21 5V11Q21 17 12 22Q3 17 3 11V5ZM8 12 11 15 16 9" />
      </svg>
      {children}
    </div>
  );
}
