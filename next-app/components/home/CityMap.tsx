'use client';

import Link from 'next/link';
import { useState } from 'react';
import { CITY_PAGES } from '@/lib/cityPages';
import { Arrow } from '../Arrow';

const cities = CITY_PAGES.map(({ label, path }) => ({
  slug: path.replace('/autoankauf-', ''),
  path,
  name: label.replace('Autoankauf ', ''),
})).sort((a, b) => a.name.localeCompare(b.name, 'de'));

export default function CityMap() {
  const [slug, setSlug] = useState('frankfurt');
  const current = cities.find((city) => city.slug === slug)!;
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
        <Link className="city-all" href="/standorte">
          Alle Städte ansehen
        </Link>
      </div>
    </section>
  );
}
