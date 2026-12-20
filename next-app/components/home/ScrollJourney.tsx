'use client';

import { useEffect, useRef } from 'react';
import { Arrow } from '../Arrow';

const steps = [
  [
    'Fahrzeugdaten eingeben',
    'Wählen Sie Marke und Modell aus. Ergänzen Sie Erstzulassung, Kilometerstand und Zustand. Fotos sind optional.',
  ],
  [
    'Preisspanne sehen',
    'Sie erhalten direkt eine kostenlose, unverbindliche Einschätzung. So wissen Sie schon vor dem Termin, mit welchem Preis Sie rechnen können.',
  ],
  [
    'Termin auswählen',
    'Buchen Sie online einen Termin zur Prüfung. Im Rhein-Main-Gebiet holen wir Ihr Auto nach Absprache auch bei Ihnen ab.',
  ],
  [
    'Angebot prüfen und verkaufen',
    'Nach der gemeinsamen Prüfung nennen wir Ihnen den verbindlichen Preis. Nehmen Sie das Angebot an, unterschreiben Sie den Kaufvertrag und erhalten Ihr Geld.',
  ],
];

// Each cubic has a linear y coordinate. The car follows the same curve as the lane markings.
const bends = [158, 91, 169, 102];
const segment = 270;
const route = bends.slice(1).reduce((path, x, i) => {
  const y = segment * i;
  return path + ` C${bends[i]} ${y + segment / 3} ${x} ${y + (segment * 2) / 3} ${x} ${y + segment}`;
}, `M${bends[0]} 0`);

function Road() {
  return (
    <div className="drive-road" aria-hidden="true">
      <svg viewBox="0 0 260 810" preserveAspectRatio="none" width="100%" height="100%">
        <defs>
          <path id="drive-path" d={route} fill="none" />
          <pattern id="grit" width="13" height="19" patternUnits="userSpaceOnUse">
            <rect width="13" height="19" fill="#343a43" />
            <path d="M1 4h1m5 7h1m3-8h1m-8 13h1" stroke="#fff" opacity=".09" />
            <path d="M5 5h1m4 10h1M1 9h1" stroke="#000" opacity=".22" />
          </pattern>
          <radialGradient id="canopy" cx=".28" cy=".2" r=".8">
            <stop stopColor="#d0d5a6" />
            <stop offset=".62" stopColor="#889661" />
            <stop offset="1" stopColor="#546245" />
          </radialGradient>
          <g id="tree">
            <circle cx="7" cy="10" r="20" fill="#3c4531" opacity=".13" />
            <path
              d="M-20 1Q-23-8-16-11Q-16-19-7-19Q-1-24 6-19Q16-20 18-11Q24-6 20 2Q23 10 15 14Q13 23 3 20Q-5 25-12 18Q-22 16-19 9Q-25 5-20 1"
              fill="url(#canopy)"
            />
            <path
              d="M-15-6Q-15-14-6-14L-9-10Q-6-14 3-13L-3-7L5-9L-3-3L-9-6L-16 0Z"
              fill="#fff"
              opacity=".18"
            />
          </g>
        </defs>
        <use href="#drive-path" stroke="#edece7" strokeWidth="120" />
        <use href="#drive-path" stroke="#c3c4c0" strokeWidth="110" />
        <use href="#drive-path" stroke="#262b31" strokeWidth="105" />
        <use href="#drive-path" stroke="#e1ded4" strokeWidth="94" />
        <use href="#drive-path" stroke="url(#grit)" strokeWidth="90" />
        <use href="#drive-path" stroke="#f8f6e8" strokeWidth="2.6" strokeDasharray="18 19" />
        <g className="drive-trees">
          <use href="#tree" transform="translate(52 104) scale(.8)" />
          <use href="#tree" transform="translate(34 73) scale(.99)" />
          <use href="#tree" transform="translate(186 228) scale(1.05)" />
          <use href="#tree" transform="translate(207 262) scale(.86)" />
          <use href="#tree" transform="translate(178 270) scale(.56)" />
          <use href="#tree" transform="translate(48 439) scale(1.1)" />
          <use href="#tree" transform="translate(70 476) scale(.75)" />
          <use href="#tree" transform="translate(232 686) scale(.75)" />
          <use href="#tree" transform="translate(207 723) scale(1.1)" />
        </g>
      </svg>
      <span className="drive-car" />
    </div>
  );
}

export default function ScrollJourney() {
  const journey = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = journey.current;
    if (!el) return;
    const road = el.querySelector<HTMLElement>('.drive-road')!;
    const car = el.querySelector<HTMLElement>('.drive-car')!;
    const stops = Array.from(el.querySelectorAll('li'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let visible = false;

    function update() {
      frame = 0;
      const { top, width, height } = road.getBoundingClientRect();
      if (!height) return;
      const start = stops[0].offsetTop + 28;
      const finish = stops[stops.length - 1].offsetTop + 38;
      const y = reduced.matches ? start : Math.min(finish, Math.max(start, innerHeight * 0.53 - top));
      const progress = (y / height) * (bends.length - 1);
      const n = Math.floor(progress);
      const t = progress - n;
      const dx = bends[n + 1] - bends[n];
      const x = bends[n] + dx * t * t * (3 - 2 * t);
      const slope = (6 * dx * t * (1 - t) * (bends.length - 1) * width) / (260 * height);
      car.style.transform = `translate(${((x - 23) * width) / 260}px, ${y}px) translate(-50%, -50%) rotate(${-Math.atan(slope)}rad)`;
      stops.forEach((step) =>
        step.toggleAttribute('data-reached', reduced.matches || y + 6 >= step.offsetTop)
      );
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    function onScroll() {
      if (visible && !reduced.matches) schedule();
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
    });
    observer.observe(road);
    const resize = new ResizeObserver(schedule);
    resize.observe(road);
    window.addEventListener('scroll', onScroll, { passive: true });
    reduced.addEventListener('change', schedule);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return (
    <section id="evaluate" className="astra-wrap drive">
      <div className="drive-intro">
        <h2>So läuft der Verkauf ab</h2>
        <p>Vier Schritte bis zum Verkauf. Die ersten drei erledigen Sie bequem online.</p>
        <a className="text-link" href="#bewerten">
          Fahrzeug bewerten <Arrow />
        </a>
      </div>
      <div className="drive-stages" ref={journey}>
        <Road />
        <ol>
          {steps.map(([title, copy], i) => (
            <li key={title}>
              <span aria-hidden="true">{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
