# Design notes (redesign, December 2026)

The site keeps its original look: navy `#0f172a`, orange `#ff7a1a`, white and slate
sections, bold headings. What changed, and why:

## Kept from the original
Header, form card and steps, Versprechen, Warum, Motorschaden, Transparenz, KI and
Zufriedenheit sections, content pages. Copy is unchanged except the homepage H1
("Auto verkaufen ohne Inserat") and the step texts of the journey.

## New
- **Font:** Switzer (Fontshare, ITF Free Font License), self-hosted in `app/fonts/`.
  The licence allows self-hosting; check it before the repository is made public.
- **Hero** (`components/Hero.tsx`, used on every page with `RouteHero`): full-width photo
  with a navy gradient, white headline, the form as a solid white card. Phones get a short
  photo band so the form starts high on the first screen. Pages with this hero
  (`data-hero-photo`) get a transparent header with the white logo until the visitor
  scrolls (`globals.css`, `body:has([data-hero-photo])`).
- **Hero photo:** `public/hero/weinberg-*` (AVIF and WebP, 828/1280/1920 px), generated
  with Higgsfield: an unbadged car on a vineyard road in Rheinhessen at dusk. It is not a
  photo of our yard or of a car we bought. Replace it with a real photo when there is one
  (keep the file names; the car should sit left of centre in the lower third).
- **So funktioniert der Autoankauf bei uns** (`components/home/ScrollJourney.tsx`):
  a road with four stops; a small car drives down as the visitor scrolls and passed stops
  turn orange. Each step says where it happens (online / vor Ort). Reduced motion: all
  stops lit, no movement.
- **Vergleich** (homepage `#vorteile`): a table on tablet and desktop; on phones
  `components/home/ComparisonMobile.tsx` compares Meinautoverkauf.de with one alternative
  at a time (switch: Privat inserieren / Händler vor Ort).
- **FAQ** (`components/FAQSection.tsx`, about 55 pages): one list with hairlines instead
  of a grid of cards; title and contact line beside it when there is room (container
  query, so it also fits narrow article columns).
- **Footer:** company and address on the left, then Service, Standorte, Marken, one row
  for © / Impressum / Datenschutz / Cookie-Einstellungen. Original navy styling.

## Accessibility fixes
Form labels linked to their fields, autofill hints (name, e-mail, phone, PLZ), numeric
keypad for PLZ and price, `aria-pressed` on the condition buttons, skip link
"Zum Inhalt springen", visible focus outline, darker orange (`brand-orange-contrast`)
for orange text on white, dark text on the orange header button.

## Avoid
Glow blobs, glass cards, gradient text, numbered 01/02/03 cards, icons in tinted squares,
invented numbers, reviews or ratings.
