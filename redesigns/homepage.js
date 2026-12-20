const design = Number(document.body.dataset.design)
const {assets, brandData, mileageRanges} = catalog
const $ = selector => document.querySelector(selector)
const icons = {
  phone: 'M6 3H3c-1 0-1 2-1 3 1 8 8 15 16 16 2 0 3 0 3-2v-3l-5-2-2 2c-3-1-6-4-7-7l2-2-2-5Z',
  menu: 'M3 8h18M3 16h18',
  close: 'M5 5l14 14M19 5 5 19',
  arrow: 'M3 12h17m-7-7 7 7-7 7',
  up: 'M5 19 19 5M6 5h13v13',
  down: 'M6 9l6 6 6-6',
  tick:'M4 13l5 5L20 6',
  pin:'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1114 0M14.5 10a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0',
  shield:'M12 2c3 2 6 3 9 3 0 9-2 14-9 17C5 19 3 14 3 5q5 0 9-3M8 12l3 3 5-6',
  car:'M3 10l2-6h14l2 6M2 9l2 1h16l2-1M4 10l-2 3v6h3v-2h14v2h3v-6l-2-3M5 13l3 1m11-1-3 1',
  file:'M14 2H5v20h14V7l-5-5v6h5M8 12h7m-7 4h5',
  coin:'M22 12a10 10 0 1 1-20 0 10 10 0 0120 0M16 7c-8-4-8 14 0 10M8 11h6m-6 3h6',
  plus:'M4 12h16M12 4v16',
  calendar:'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-14 5 3 3 6-6',
  check:'M22 12a10 10 0 1 1-20 0 10 10 0 0120 0M7 12l3 3 7-7',
}
const icon = key => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[key]}"/></svg>`
const photo = key => `<img alt="" class="photo ${key}" src="${assets[key]}">`
const phone = `<a class="phone" aria-label="0178 2415897 anrufen" href="tel:+491782415897">${icon('phone')}<span>0178 2415897</span></a>`
const wordmark = `<a class="logo" href="#start" aria-label="Meinautoverkauf.de">
  <svg aria-hidden="true" viewBox="0 0 48 32"><path fill="currentColor" d="M0 29 11 3h9l2 13L35 3h12L36 29h-9l6-14-13 14h-4l-2-14-6 14z"/></svg>meinautoverkauf<span>.de</span></a>`
const navigation = `<nav id="links"><a href="#ablauf">So funktioniert’s</a><a href="#kontakt">Über uns</a><a href="#faq">Häufige Fragen</a></nav>`
const header = `<header id="start"><div class="wrap bar">${wordmark}${navigation}${phone}
  <button id="menu" aria-label="Menü" aria-expanded="false" aria-controls="links">${icon('menu')}</button></div></header>`
const benefits = [
  ['coin','Kostenlose Bewertung','Online eine Preisspanne erhalten.'],
  ['shield','Ohne Verpflichtung','Sie entscheiden, ob Sie verkaufen.'],
  ['file','Kostenlose Abmeldung','Wir erledigen den Papierkram.']
]
const strip = `<ul class="wrap benefits">${benefits.map(([symbol,name,detail]) =>
  `<li>${icon(symbol)}<div><strong>${name}</strong><small>${detail}</small></div></li>`).join('')}</ul>`
const intro = `<p>Erhalten Sie online eine unverbindliche Preisspanne. Den verbindlichen Preis nennen wir nach der Prüfung vor Ort.</p>`
const startButton = `<button class="action launch">Auto bewerten ${icon('arrow')}</button>`
const quote = '<form class="quote" id="quote"></form>'
const heroes = {
  1: () => `<section class="sun"><div class="scene">${photo('studio')}
    <div class="wrap"><h1>Auto verkaufen<br>ohne Inserat.</h1>
    <p>Finden Sie kostenlos heraus, was Ihr Auto wert ist. Direkt vom Autohaus HF aus Bodenheim.</p>
    </div></div><div class="wrap">${quote}</div></section>${strip}`,
  2: () => `<section class="nightHero">
    <div class="showroom">${photo('nacht')}<h1>Was ist Ihr<br>Auto wert?</h1></div>
    <div class="console">${quote}</div></section>
    <div class="wrap note">${icon('pin')}<span>Fahrzeugprüfung in</span> Bodenheim · Rüsselsheim · Wiesbaden</div>`,
  3: () => `<section class="sketch"><div class="wrap">
    <h1>Wir kaufen<br>Ihr Auto.</h1>
    <p>Aus dem Rhein-Main-Gebiet, für ganz Deutschland. Was fahren Sie?</p>
    ${photo('main')}${quote}
    <small>${icon('check')} Kostenlos und unverbindlich</small></div></section>
    <div class="local"><div class="wrap">${icon('pin')}<span>Vor Ort in</span> Bodenheim <i></i> Rüsselsheim <i></i> Wiesbaden</div></div>`,
  4: () => `<section class="config"><div class="wrap">
    <div class="display"><h1>Ihr Auto<br>online bewerten</h1><p>Kostenlos eine Preisspanne erhalten und selbst entscheiden, ob Sie verkaufen.</p>
    <div class="gauge">
    <svg aria-hidden="true" viewBox="0 0 500 250">
      <path d="M12 249a238 238 0 0 1 476 0" stroke-width="1.3"/>
      <path d="M22 249a228 228 0 0 1 456 0" stroke-width="10" stroke-dasharray="1.6 8.35"/>
      <path d="M12 249A238 238 0 0 1 369 43" stroke="#2862f4" stroke-width="3"/>
      <circle cx="369" cy="43" r="7" stroke="white" fill="#2055ed"/>
    </svg>${photo('bmw')}</div></div>
    ${quote}</div></section>${strip}`,
  5: () => `<section class="feature wrap"><div><h1>Auto verkaufen<br>in Rhein-Main.</h1>
    <div><p>Vom ersten Richtwert bis zur Übergabe begleitet Sie das Autohaus HF aus Bodenheim. Die Online-Bewertung ist kostenlos.</p>${startButton}</div></div>
    <figure>${photo('rhein')}<figcaption><span>${icon('pin')} Rhein-Main</span><a href="#kontakt">Unsere Standorte ${icon('up')}</a></figcaption></figure></section>`
}
const steps = [
  ['Online bewerten', 'Geben Sie unter anderem Marke, Modell, Kilometerstand und Zustand an. Sie sehen online eine unverbindliche Preisspanne.'],
  ['Termin wählen', 'Wählen Sie einen Termin zur Fahrzeugprüfung in Bodenheim, Rüsselsheim oder Wiesbaden. Im Rhein-Main-Gebiet ist nach Absprache eine Abholung möglich.'],
  ['Fahrzeug prüfen lassen', 'Wir schauen uns Ihr Auto an und nennen den verbindlichen Preis. Je nach Zustand kann er unter der Online-Schätzung liegen. Sie entscheiden dann, ob Sie verkaufen.'],
  ['Vertrag und Auszahlung', 'Wenn Sie einverstanden sind, unterschreiben wir den Kaufvertrag. Sie erhalten Ihr Geld bar oder per Überweisung. Wir melden Ihr Auto kostenlos ab.']
]
const questions = [
  ['Ist die Online-Bewertung verbindlich?', 'Nein. Die Preisspanne dient zur Orientierung. Erst nach der Fahrzeugprüfung nennen wir den verbindlichen Ankaufspreis.'],
  ['Kaufen Sie auch Autos mit Schäden?', 'Ja, auch Unfallfahrzeuge, Autos mit Motorschaden und Fahrzeuge ohne gültige Hauptuntersuchung kommen infrage. Geben Sie bekannte Schäden bei der Bewertung an.'],
  ['Können Sie mein Auto abholen?', 'Im Rhein-Main-Gebiet vereinbaren wir auf Wunsch eine Abholung. Rufen Sie uns an, um den Ort und den Termin abzustimmen.'],
  ['Wie bekomme ich mein Geld?', 'Nach dem Vertragsabschluss zahlen wir bar oder per Banküberweisung. Die Abmeldung übernehmen wir kostenlos.']
]
const accordion = (items, firstOpen=false) => items.map(([name,detail],i) =>
  `<details ${firstOpen && !i ? 'open' : ''}><summary>${name}${icon('plus')}</summary><p>${detail}</p></details>`).join('')
const processSection = `<section class="wrap block flow" id="ablauf">
  <div><h2>${design===5?'Vom Richtwert bis zur Übergabe':'So läuft der Verkauf ab'}</h2>
  ${design===3 ? photo('keys') : intro}</div>
  <div class="steps">${design===1 || design===4 ? steps.map(([name,detail],i) =>
    `<article>${icon(['car','calendar','shield','file'][i])}<h3>${name}</h3><p>${detail}</p></article>`).join('') : accordion(steps,true)}</div></section>`
const contact = `<section id="kontakt"><div class="wrap block">
  <div><h2>Ihr Kontakt vor Ort</h2><p>Meinautoverkauf.de gehört zum Autohaus HF in Bodenheim bei Mainz. Inhaber ist Idris Sarwari.</p></div>
  <address><strong>Autohaus HF</strong><br>Am Kümmerling 41a<br>55294 Bodenheim<br>${phone}<a href="mailto:info@meinautoverkauf.de">info@meinautoverkauf.de</a></address>
  <div><h3>Termine zur Prüfung</h3>${['Bodenheim','Rüsselsheim','Wiesbaden'].map(t => `<span>${icon('pin')}${t}</span>`).join('')}</div>
  </div></section>`
const faq = `<section id="faq" class="wrap block"><div><h2>Häufige Fragen</h2>${startButton}</div><div>${accordion(questions)}</div></section>`
const footer = `<footer class="wrap">${wordmark}<a href="https://www.meinautoverkauf.de/impressum" target="_blank" rel="noopener">Impressum</a>
  <a href="https://www.meinautoverkauf.de/datenschutz" target="_blank" rel="noopener">Datenschutz</a></footer>`
document.body.innerHTML = header + '<main>' + heroes[design]() +
  (design===5 ? contact+processSection : processSection+contact) + faq + '</main>' + footer +
  `<dialog aria-labelledby="modalHeading"><button class="close" aria-label="Schließen">${icon('close')}</button><div class="modalBody"></div></dialog>`

function toggleMenu(show) {
  $('#menu').setAttribute('aria-expanded',show)
  $('#links').classList.toggle('open',show)
  $('#menu').innerHTML = icon(show?'close':'menu')
}
$('#menu').onclick = () => toggleMenu(!$('#links').classList.contains('open'))
document.querySelectorAll('a[href^="#"]').forEach(link => link.onclick = e => {
  e.preventDefault()
  toggleMenu(false)
  $(link.getAttribute('href')).scrollIntoView()
})
document.addEventListener('keydown', e => { if(e.key==='Escape') toggleMenu(false) })

// Use the site's makes and models. The demo ends at the vehicle summary.
const car = {}
const makes = Object.keys(brandData).sort((a,b) => a.localeCompare(b,'de'))
const years = Array.from({length:new Date().getFullYear()-1929},(_,i) => new Date().getFullYear()-i)
const fields = {
  make:['Marke','Marke wählen',()=>makes],
  model:['Modell','Modell wählen',()=>brandData[car.make] || []],
  year:['Erstzulassung','Jahr wählen',()=>years],
  km:['Kilometerstand','Laufleistung wählen',()=>mileageRanges.map(item=>item.label+' km')]
}
function field(key) {
  const [title, placeholder, options] = fields[key]
  const short = {year: 'Jahr', km: 'km wählen', model: 'Modell'}
  return `<label class="field ${key}"><span>${key==='make' && design===4 ? 'Alle Marken' : title}</span>
    <select name="${key}" required ${key==='model' && !car.make?'disabled':''}>
    <option value="">${short[key] && innerWidth < 390 ? short[key] : placeholder}</option>${options().map(val =>
      `<option ${String(val)===car[key]?'selected':''}>${val}</option>`).join('')}</select>${icon('down')}</label>`
}
function update(event) {
  const el = event.target
  car[el.name] = el.value
  if (el.name === 'make') {
    delete car.model
    const model = el.form.querySelector('.model')
    if(model) model.outerHTML = field('model')
    document.querySelectorAll('[data-make]').forEach(btn =>
      btn.setAttribute('aria-pressed', btn.dataset.make===car.make))
  }
}
function next(text) {
  return `<button class="action" type="submit">${text} ${icon('arrow')}</button>`
}
const logos = {
  VW:'<circle r="17"/><path d="M-7-15 0-1 7-15M-15-7-7 10 0-2 7 10 15-7"/>',
  BMW:'<circle r="18"/><circle r="12"/><path fill="currentColor" stroke="none" d="M0 0v-12A12 12 0 0 0-12 0h24A12 12 0 0 1 0 12Z"/><text x="0" y="-13" text-anchor="middle" stroke="none" fill="currentColor" font-size="5" font-weight="800">B M W</text>',
  'Mercedes-Benz':'<circle r="17"/><path fill="currentColor" stroke="none" d="M0-17 2 0 15 8 0 3-15 8-2 0Z"/>',
  Audi: [-18,-6,6,18].map(x=>`<circle cx="${x}" r="8"/>`).join('')
}
function brandPicker() {
  return `<div class="logos">${Object.entries(logos).map(([name,svg]) =>
    `<button type="button" data-make="${name}" aria-pressed="false"><svg viewBox="-28 -21 56 42" aria-hidden="true">${svg}</svg>${name==='Mercedes-Benz'?'Mercedes':name}</button>`).join('')}</div>`
}
if ($('#quote')) {
  const form = $('#quote')
  const layouts = {
    1: ()=>field('make')+field('model')+field('year')+next('Auto bewerten'),
    2: ()=>`<div class="progress"><span>Fahrzeugdaten</span> <span>Schritt 1 von 2</span></div>
      <h2>Ihr Fahrzeug</h2>${field('make')+field('model')+field('year')+field('km')+next('Weiter')}
      <small>${icon('shield')} Kostenlose und unverbindliche Bewertung</small>`,
    3: ()=>field('make')+next('Los geht’s'),
    4: ()=>`<h2>Welche Marke fahren Sie?</h2>${brandPicker()+field('make')+next('Weiter')}<small>${icon('shield')} Ohne Verpflichtung zum Verkauf</small>`
  }
  form.innerHTML = layouts[design]()
  form.onchange = update
  form.onsubmit = event => {
    event.preventDefault()
    openDialog(design===2)
  }
  document.querySelectorAll('[data-make]').forEach(button => button.onclick = () => {
    form.elements.make.value = button.dataset.make
    form.elements.make.dispatchEvent(new Event('change', {bubbles:true}))
  })
}
const modal = $('dialog')
const body = $('.modalBody')
function openDialog(summary=false) {
  body.innerHTML = summary ?
    `<h2 id="modalHeading">Ihre Angaben</h2><dl>${Object.entries(fields).map(([key,[name]])=>
      `<div><dt>${name}</dt><dd>${car[key]}</dd></div>`).join('')}</dl>
    <p>Diese Designvorschau endet hier. Es wurden keine Daten übermittelt. Für die Preisspanne sind weitere Angaben zu Technik und Zustand nötig.</p>
    <button class="action">Angaben ändern ${icon('arrow')}</button>` :
    `<h2 id="modalHeading">Ihr Fahrzeug</h2><form>${Object.keys(fields).map(field).join('')}${next('Angaben prüfen')}</form>`
  if(summary) $('.modalBody button').onclick = () => openDialog(false)
  else {
    $('.modalBody form').onchange = update
    $('.modalBody form').onsubmit = event => {event.preventDefault(); openDialog(true)}
  }
  if(!modal.open) modal.showModal()
  $('#modalHeading').tabIndex = -1
  $('#modalHeading').focus()
}
modal.onclose = () => {
  document.querySelectorAll('#quote .field').forEach(label =>
    label.outerHTML = field(label.querySelector('select').name))
}
$('.close').onclick = () => modal.close()
document.querySelectorAll('.launch').forEach(btn => btn.onclick = () => openDialog())
