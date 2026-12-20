# Astra 6.3

The public site uses Switzer, navy `#0f172a`, orange `#ff7a1a`, white and warm
neutral backgrounds. The self-hosted Switzer licence is in `app/fonts/`.
Shared layout rules live in `app/astra.css`. The admin interface uses its own layout.

## Homepage and content

- `components/Header.tsx` contains the original navigation and a telephone link.
- `components/Hero.tsx` uses the Courtyard photograph from the design mockup.
  Treat the images in `public/hero` as illustrative. They do not document the
  dealership or its inventory. The car sits on the right so that the desktop
  headline and controls remain on a light background.
- `components/HomePage.tsx` assembles the homepage. Page-specific rules live in
  `app/homepage.css`. The interactive sections live in `components/home/`.
- `ScrollJourney` uses the road’s Bézier curves for the car position. Reduced
  motion keeps the car still and all four checkpoints visible.
- `ValuationGuide` and the damage section share the two views in `VehicleArt`.
  Only the valuation form requests a price estimate.
- `CityMap` uses the links in `lib/cityPages.ts` and coordinates in `lib/cityGeo.ts`.
  The local Germany outline in `public/home/germany.svg` is adapted from
  [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/) 1:50m
  country boundaries. The map makes no external requests.
- `components/MarketingIntros.tsx` contains the entrances to Verkaufen, Vorteile
  and Ratgeber. Guide links lead directly to the article.

## Valuation

- `components/VehiclePicker.tsx` handles brand search and the illustrated
  body style dialog. Keys for the car profiles match the body style values
  in `lib/valuationOptionsData.ts`.
- `components/ValuationForm.tsx` holds the five steps, optional details,
  free-text alternatives, local photo previews and validation. The step
  illustrations come from `public/form-elements` and `public/elements`.
  Brand, model and first registration are step one. Selecting a model
  reveals the optional engine field.
- The dedicated valuation form at `/auto-bewerten` uses `ValuationBand`.
  The analysis, result and appointment each have a separate page.
  Result and appointment styles live in `app/valuation.css`.
  The calendar advances five days at a time in German local dates. Keep all
  appointment times accessible through "Alle Uhrzeiten".
- `components/RouteHero.tsx` handles submission on both the homepage and
  valuation landing pages. Keep the existing field values and session keys
  in sync with analysis, results and booking.

## Review

Check the header, brand dialog, illustrated body styles, form validation,
photo removal, back navigation and booking controls at desktop and phone
widths. Use mocked API responses for end-to-end design checks to avoid
creating leads or appointments.
