#!/usr/bin/env node
// Builds public/og-image.webp, the preview picture shown when a page is shared
// and that Google may use as an image. Run with: npm run og:image
import fs from "fs/promises";
import path from "path";
import sharp from "sharp";

const WIDTH = 1200;
const HEIGHT = 630;
const OUTPUT_RELATIVE_PATH = "public/og-image.webp";
// TODO(owner): the courtyard photo is AI-generated. Replace it with a real photo when available.
const PHOTO_RELATIVE_PATH = "public/hero/courtyard.webp";
const LOGO_RELATIVE_PATH = "public/logo.webp";

// The photo has a plain wall on the left; a light wash keeps the text readable there.
const buildWashSvg = () => `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="wash" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#f6efe6" stop-opacity="0.92"/>
      <stop offset="28%" stop-color="#f6efe6" stop-opacity="0.72"/>
      <stop offset="40%" stop-color="#f6efe6" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#wash)"/>
</svg>
`;

const buildTextSvg = () => `
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <style>
    .headline { font: 800 58px "Helvetica Neue", "Arial", sans-serif; fill: #0f172a; }
    .subline { font: 500 27px "Helvetica Neue", "Arial", sans-serif; fill: #334155; }
    .brand { font: 700 20px "Helvetica Neue", "Arial", sans-serif; fill: #b53e00; letter-spacing: 0.08em; }
  </style>
  <text class="headline" x="64" y="214">Auto online</text>
  <text class="headline" x="64" y="282">verkaufen –</text>
  <text class="headline" x="64" y="350">ohne Inserat</text>
  <text class="subline" x="64" y="418">Kostenlos online bewerten,</text>
  <text class="subline" x="64" y="456">Abmeldung inklusive.</text>
  <text class="brand" x="64" y="566">MEINAUTOVERKAUF.DE</text>
</svg>
`;

async function main() {
  const root = process.cwd();
  const outputPath = path.join(root, OUTPUT_RELATIVE_PATH);

  const [photoBuffer, logoBuffer] = await Promise.all([
    sharp(path.join(root, PHOTO_RELATIVE_PATH))
      .resize({ height: HEIGHT })
      .extract({ left: 60, top: 0, width: WIDTH, height: HEIGHT })
      .toBuffer(),
    sharp(path.join(root, LOGO_RELATIVE_PATH))
      .resize({ width: 260, fit: "contain", withoutEnlargement: true })
      .png()
      .toBuffer(),
  ]);

  const image = await sharp(photoBuffer)
    .composite([
      { input: Buffer.from(buildWashSvg()) },
      { input: logoBuffer, left: 60, top: 64 },
      { input: Buffer.from(buildTextSvg()) },
    ])
    .webp({ quality: 82, effort: 6 })
    .toBuffer();

  await fs.writeFile(outputPath, image);

  const metadata = await sharp(image).metadata();
  const sizeKb = (image.length / 1024).toFixed(1);
  console.log(`Generated ${OUTPUT_RELATIVE_PATH} (${metadata.width}x${metadata.height}, ${sizeKb} KB)`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
