/**
 * Turns the raw AI price into the estimate and price corridor shown to the customer.
 *
 * Order: low-mileage deduction -> Wunschpreis rule -> corridor.
 * Everything here is plain arithmetic, so it adds no latency to the valuation.
 */
import { applyWunschpreisRule, type PricedValuation } from '@/lib/wunschpreis';

/** From this age on a car is valued as a classic, where low mileage is normal. */
export const CLASSIC_AGE_YEARS = 30;

/** Cars older than this carry more resale risk and get the higher dealer margin. */
const HIGHER_MARGIN_ABOVE_AGE_YEARS = 12;
const STANDARD_MARGIN = '23-30%';
const HIGHER_MARGIN = '30-35%';

/** Cars older than this are checked for mileage that is implausibly low for their age. */
const LOW_MILEAGE_CHECK_ABOVE_AGE_YEARS = 10;
/** Below this yearly average the mileage counts as implausibly low. */
const LOW_MILEAGE_KM_PER_YEAR = 5000;
/** Deducted from the AI price when the mileage is implausibly low for the age. */
const LOW_MILEAGE_DEDUCTION = 0.2;

/** Corridor width on each side of the estimate. */
const STANDARD_SPREAD = 0.15;
const LOW_MILEAGE_SPREAD = 0.25;

export function vehicleAgeYears(year: unknown, now: Date = new Date()): number | null {
  const parsed = typeof year === 'number' ? year : parseInt(String(year ?? ''), 10);
  const currentYear = now.getFullYear();
  if (!Number.isInteger(parsed) || parsed < 1900 || parsed > currentYear) return null;
  return currentYear - parsed;
}

/** Margin range the AI deducts from the market value, as text for the prompt. */
export function dealerMarginRange(ageYears: number | null): string {
  return ageYears !== null && ageYears > HIGHER_MARGIN_ABOVE_AGE_YEARS ? HIGHER_MARGIN : STANDARD_MARGIN;
}

/** Mileage arrives as a 10.000 km bucket label like '40.000–50.000'; the middle of the bucket is used. */
export function mileageKm(mileage: unknown): number | null {
  if (typeof mileage === 'number') return Number.isFinite(mileage) && mileage >= 0 ? mileage : null;
  if (typeof mileage !== 'string') return null;
  const bounds = mileage.replace(/\./g, '').match(/\d+/g)?.map(Number) ?? [];
  if (bounds.length === 0) return null;
  return bounds.length >= 2 ? (bounds[0] + bounds[1]) / 2 : bounds[0];
}

export function hasLowMileageForAge(ageYears: number | null, mileage: unknown): boolean {
  const km = mileageKm(mileage);
  if (ageYears === null || km === null) return false;
  if (ageYears <= LOW_MILEAGE_CHECK_ABOVE_AGE_YEARS || ageYears >= CLASSIC_AGE_YEARS) return false;
  return km / ageYears < LOW_MILEAGE_KM_PER_YEAR;
}

export function finalizeValuation(
  aiPrice: number,
  car: { year: unknown; mileage: unknown; desiredPrice: unknown },
  now: Date = new Date(),
): PricedValuation {
  const lowMileage = hasLowMileageForAge(vehicleAgeYears(car.year, now), car.mileage);
  const price = Math.round(lowMileage ? aiPrice * (1 - LOW_MILEAGE_DEDUCTION) : aiPrice);
  const spread = lowMileage ? LOW_MILEAGE_SPREAD : STANDARD_SPREAD;

  return applyWunschpreisRule(
    {
      estimatedPrice: price,
      priceRange: {
        min: Math.round(price * (1 - spread)),
        max: Math.round(price * (1 + spread)),
      },
    },
    car.desiredPrice,
    lowMileage ? LOW_MILEAGE_SPREAD : undefined,
  );
}
