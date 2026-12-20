'use client';

/*
 * ScrollJourney: a vertical road with four stops. While the visitor scrolls, a small
 * car drives down the road; every stop it passes lights up.
 * One rAF-throttled scroll listener writes p (0…1) to --p; CSS does the drawing.
 * With prefers-reduced-motion everything is lit and still.
 */
import { useEffect, useRef, type ReactNode } from 'react';

/** where: a short label for where the step happens (for example "Online" or "Vor Ort"). */
export type JourneyStep = { title: string; text: ReactNode; where: string };

function CarTop() {
  return (
    <svg viewBox="0 0 34 64" aria-hidden="true">
      {/* body, pointing down */}
      <rect x="2" y="2" width="30" height="60" rx="11" fill="#0f172a" stroke="#fff" strokeWidth="1.5" />
      {/* rear and front windscreen */}
      <rect x="6" y="11" width="22" height="9" rx="3" fill="#475569" />
      <rect x="6" y="40" width="22" height="10" rx="3" fill="#475569" />
      {/* roof */}
      <rect x="7" y="21" width="20" height="18" rx="3" fill="#ff7a1a" />
      {/* headlights */}
      <rect x="6" y="57" width="6" height="3" rx="1.5" fill="#fff7ed" />
      <rect x="22" y="57" width="6" height="3" rx="1.5" fill="#fff7ed" />
    </svg>
  );
}

export default function ScrollJourney({ steps }: { steps: JourneyStep[] }) {
  const road = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = road.current;
    if (!el) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    const update = () => {
      raf = 0;
      const car = el.querySelector<HTMLElement>('.journey-vehicle');
      if (!car) return;
      const r = el.getBoundingClientRect();
      const raw = (window.innerHeight * 0.62 - r.top) / r.height;
      const p = still.matches ? 1 : Math.min(1, Math.max(0, raw));
      el.style.setProperty('--p', p.toFixed(4));
      const front = p * (el.clientHeight - car.offsetHeight) + car.offsetHeight * 0.8;
      el.querySelectorAll<HTMLElement>('[data-stop]').forEach((step) => {
        const dot = step.querySelector<HTMLElement>('.journey-stop');
        if (!dot) return;
        const s = dot.getBoundingClientRect();
        const reached = front >= s.top + s.height / 2 - r.top;
        step.toggleAttribute('data-reached', reached);
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    raf = requestAnimationFrame(update);
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    still.addEventListener?.('change', on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
      still.removeEventListener?.('change', on);
    };
  }, []);

  return (
    <div className="journey">
      <div ref={road} className="journey-road">
        <div className="journey-track" aria-hidden="true" />
        <div className="journey-vehicle" aria-hidden="true">
          <CarTop />
        </div>
        <ol className="journey-steps">
          {steps.map((s, i) => (
            <li key={s.title} className="journey-step" data-stop>
              <span className="journey-stop tnum" aria-hidden="true">
                {i + 1}
              </span>
              <p className="journey-where text-xs font-bold uppercase tracking-wider text-slate-500">{s.where}</p>
              <h3 className="mt-1 text-lg lg:text-xl font-black text-brand-dark">
                <span className="sr-only">Schritt {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 max-w-[46ch] font-medium leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
