import Image from 'next/image';
import type { ReactNode } from 'react';

export function CourtyardPhoto() {
  return (
    <div className="courtyard-scene">
      <Image
        className="courtyard-car"
        src="/hero/courtyard.webp"
        alt=""
        width={1774}
        height={887}
        sizes="(max-width: 860px) 155vw, 100vw"
        quality={86}
        priority
      />
    </div>
  );
}

export function CourtyardPage({ children, booking = false }: { children: ReactNode; booking?: boolean }) {
  return (
    <main className="courtyard courtyard-flow" data-page={booking ? 'booking' : 'result'}>
      <div className="astra-wrap courtyard-inner">
        <CourtyardPhoto />
        <div className="courtyard-panel">{children}</div>
      </div>
    </main>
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
