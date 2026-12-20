'use client';

import { useState } from 'react';
import ValuationForm from './ValuationForm';
import { useValuationRouting } from './useValuationRouting';

/**
 * The valuation form (brand box first, then the five steps) for pages
 * without the photo hero. "band" is a full-width section; "inline" sits
 * inside the page's own content column.
 */
export default function ValuationBand({
  layout = 'band',
  align = 'center',
}: {
  layout?: 'band' | 'inline';
  align?: 'center' | 'start';
}) {
  const [active, setActive] = useState(false);
  const { handleValuationSubmit, handleValuationComplete } = useValuationRouting();
  const form = (
    <ValuationForm
      onValuationComplete={handleValuationComplete}
      onValuationSubmit={handleValuationSubmit}
      active={active}
      setActive={setActive}
    />
  );

  if (layout === 'inline') {
    return (
      <div className="valuation-inline" data-align={align} data-active={active}>
        {form}
      </div>
    );
  }
  return (
    <section className="valuation-band" aria-label="Fahrzeug bewerten" data-active={active}>
      <div className="astra-wrap valuation-band-inner" data-align={align}>
        {form}
      </div>
    </section>
  );
}
