'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CITY_COORDINATES } from '@/lib/cityGeo';
import { CITY_PAGES } from '@/lib/cityPages';
import { Arrow } from '../Arrow';

const cities = CITY_PAGES.map(({ label, path }) => {
  const slug = path.replace('/autoankauf-', '');
  const { lat, lng } = CITY_COORDINATES[slug];
  return { slug, path, name: label.replace('Autoankauf ', ''), x: (lng - 5) * 36, y: (55.5 - lat) * 56 };
}).sort((a, b) => a.name.localeCompare(b.name, 'de'));

const featured = ['hamburg', 'kassel', 'frankfurt', 'stuttgart', 'koeln'];

export default function CityMap() {
  const [slug, setSlug] = useState('frankfurt');
  const current = cities.find((city) => city.slug === slug)!;
  // At the minimum map width 65 units leave room for a 44px touch target.
  // Reserve the selected city's space first, then fill the remaining gaps.
  const markers = [current];
  for (const id of featured) {
    const city = cities.find((c) => c.slug === id);
    if (city && markers.every((other) => Math.abs(other.y - city.y) > 65)) markers.push(city);
  }
  markers.sort((a, b) => a.y - b.y);
  return (
    <section className="astra-wrap editorial-split city-section" id="standorte">
      <div>
        <h2>Autoankauf in ganz Deutschland</h2>
        <p>
          Wir bewerten Ihr Auto bundesweit online. Im Rhein-Main-Gebiet ist nach Absprache auch eine Abholung
          möglich, etwa in <Link href="/autoankauf-mainz">Mainz</Link>,{' '}
          <Link href="/autoankauf-wiesbaden">Wiesbaden</Link> oder{' '}
          <Link href="/autoankauf-frankfurt">Frankfurt</Link>.
        </p>
      </div>
      <div className="city-map" role="group" aria-label="Städte auf der Deutschlandkarte">
        {markers.map((city) => (
          <button
            type="button"
            key={city.slug}
            aria-pressed={city === current}
            style={{ left: city.x / 4 + '%', top: city.y / 5 + '%' }}
            onClick={() => setSlug(city.slug)}
          >
            <span>{city.name}</span>
          </button>
        ))}
      </div>
      <div className="city-picker">
        <label htmlFor="buy-city">Stadt auswählen</label>
        <select id="buy-city" value={slug} onChange={(e) => setSlug(e.target.value)}>
          {cities.map((city) => (
            <option value={city.slug} key={city.slug}>
              {city.name}
            </option>
          ))}
        </select>
        <Link className="astra-button" href={current.path} prefetch={false} aria-live="polite">
          Autoankauf in {current.name} <Arrow />
        </Link>
        <Link className="text-link" href="/standorte">
          Alle Städte ansehen <Arrow />
        </Link>
      </div>
    </section>
  );
}
