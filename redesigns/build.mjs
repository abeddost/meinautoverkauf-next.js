// Bundle the preview as a single offline file. No Next.js server or client keys needed.
import { readFileSync, writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'

process.chdir(fileURLToPath(new URL('.', import.meta.url)))
const require = createRequire(new URL('../next-app/package.json', import.meta.url))
const ts = require('typescript')
const read = path => readFileSync(path, 'utf8')
const moduleText = ts.transpileModule(read('../next-app/lib/valuationOptionsData.ts'), {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 }
}).outputText
const { VALUATION_OPTIONS_DATA: { brandData, mileageRanges } } =
  await import('data:text/javascript;base64,' + Buffer.from(moduleText).toString('base64'))

function embed(path, mime = 'image/webp') {
  return 'data:' + mime + ';base64,' + readFileSync(path).toString('base64')
}

const assets = Object.fromEntries(['studio', 'nacht', 'main', 'rhein'].map(key =>
  [key, embed('assets/' + key + '.webp')]))
assets.bmw = embed('../next-app/public/bmw.webp')
assets.keys = embed('../next-app/public/journey/kaufvertrag-auszahlung-960.webp')
const styles = read('homepage.css').replace('SWITZER_URL',
  embed('../next-app/app/fonts/Switzer-Variable.woff2', 'font/woff2'))
const script = 'const catalog = ' + JSON.stringify({ brandData, mileageRanges, assets }) + ';\n' + read('homepage.js')
const page = '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Meinautoverkauf.de</title><style>' + styles + '</style><body><script>' + script + '</script></body></html>'
writeFileSync('index.html', read('gallery.html').replace('PREVIEW_SOURCE', () =>
  JSON.stringify(page).replaceAll('<', '\\u003c')))
