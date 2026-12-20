import { readFileSync,writeFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const ts = createRequire(new URL('../../next-app/package.json',import.meta.url))('typescript')
const read = p => readFileSync(p,'utf8')
const embed = (p,type='image/webp') => 'data:'+type+';base64,'+readFileSync(p).toString('base64')
const options = ts.transpileModule(read('../../next-app/lib/valuationOptionsData.ts'),{
  compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}
}).outputText
const { VALUATION_OPTIONS_DATA:{brandData,mileageRanges} }=await import('data:text/javascript;base64,'+Buffer.from(options).toString('base64'))
const css = read('../brand/homepage.css').replace('SWITZER_URL', embed('../../next-app/app/fonts/Switzer-Variable.woff2','font/woff2'))+read('courtyard.css')
const markup = read('homepage.html')
  .replaceAll('@logo',embed('../../next-app/public/logo.webp'))
  .replace('@hero',embed('../brand/assets/courtyard.webp'))
  .replace(/@art\/(\w+)/g,(_,name)=>embed('art/'+name+'.webp'))
const scripts = ['form.js','journey.js','illustrations.js'].map(file=>read(file)).join('\n;\n')
writeFileSync('index.html',`<!doctype html><html lang="de"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Meinautoverkauf.de · Courtyard</title>
<style>${css}</style></head><body data-design="2">${markup}
<script>const catalog = ${JSON.stringify({brandData,mileageRanges})};
${scripts}</script></body></html>`)
