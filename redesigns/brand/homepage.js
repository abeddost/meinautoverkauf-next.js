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
const wordmark = `<a class="logo" href="#start"><img alt="Meinautoverkauf.de" src="${assets.logo}" width="497" height="96"></a>`
const navigation = `<nav id="links"><a href="#ablauf">So funktioniert’s</a><a href="#kontakt">Über uns</a><a href="#faq">Häufige Fragen</a></nav>`
const header = `<header id="start"><div class="wrap bar">${wordmark}${navigation}${phone}
  <button id="menu" aria-label="Menü" aria-expanded="false" aria-controls="links">${icon('menu')}</button></div></header>`
const startButton = `<button class="action launch">Auto bewerten ${icon('arrow')}</button>`
const quote = '<form class="quote" id="quote"></form>'

const heroes = {
  1: `<section class="classic"><div class="wrap duo">
    <div class="pitch"><h1>Ihr Auto<br>online bewerten</h1>
    <p>Was ist Ihr Auto wert? Erhalten Sie kostenlos eine unverbindliche Preisspanne.</p>
    <div class="gauge">
    <svg aria-hidden="true" viewBox="0 0 500 250">
      <path d="M12 249a238 238 0 0 1 476 0" stroke-width="1.3"/>
      <path d="M22 249a228 228 0 0 1 456 0" stroke-width="10" stroke-dasharray="1.6 8.35"/>
      <path d="M12 249A238 238 0 0 1 369 43" stroke="#ff7a1a" stroke-width="3"/>
      <circle cx="369" cy="43" r="7" stroke="white" fill="#ff7a1a"/>
    </svg>${photo('bmw')}</div></div>
${quote}</div></section>`,
  2: `<section class="courtyardHero"><div class="wrap">
    <div class="pitch"><h1>Auto verkaufen<br>ohne Inserat.</h1>
    <p>Kostenlose Bewertung vom Autohaus HF in Bodenheim.</p></div>
    ${photo('courtyard')}${quote}</div></section>`,
  3: `<section class="sun"><div class="scene">
    <div class="wrap"><h1>Was ist Ihr<br>Auto wert?</h1>
    <p>Erst die Preisspanne online sehen, dann in Ruhe entscheiden.</p></div>
    ${photo('studio')}</div><div class="wrap">${quote}</div></section>`,
  4: `<section class="performance"><div class="wrap">
    <div class="pitch"><h1>Ihr Auto.<br>Ihr Verkauf.</h1>
    <p>Starten Sie mit Marke und Modell. Die Bewertung ist kostenlos und unverbindlich.</p></div>
    ${photo('sport')}${quote}</div></section>`,
  5: `<section class="finder"><div class="wrap">
    <div class="pitch"><h1>Welches Auto fahren Sie?</h1>
    <p>Marke oder Modell eingeben und Ihr Auto kostenlos bewerten lassen.</p></div>
    ${photo('lineup')}${quote}</div></section>`
}
const steps = [
  ['Online bewerten', 'Geben Sie Marke, Modell, Kilometerstand und Zustand an. Sie erhalten kostenlos eine unverbindliche Preisspanne.'],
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
  <div><h2>So läuft der Verkauf ab</h2>
  <p>Sie entscheiden erst nach der Prüfung vor Ort, ob Sie Ihr Auto verkaufen.</p></div>
  <div class="steps">${accordion(steps,true)}</div></section>`
const contact = `<section id="kontakt"><div class="wrap block">
  <div><h2>Ihr Kontakt vor Ort</h2><p>Meinautoverkauf.de gehört zum Autohaus HF in Bodenheim bei Mainz. Inhaber ist Idris Sarwari.</p></div>
  <address><strong>Autohaus HF</strong><br>Am Kümmerling 41a<br>55294 Bodenheim<br>${phone}<a href="mailto:info@meinautoverkauf.de">info@meinautoverkauf.de</a></address>
  <div><h3>Termine zur Prüfung</h3>${['Bodenheim','Rüsselsheim','Wiesbaden'].map(t => `<span>${icon('pin')}${t}</span>`).join('')}</div>
  </div></section>`
const faq = `<section id="faq" class="wrap block"><div><h2>Häufige Fragen</h2>${startButton}</div><div>${accordion(questions)}</div></section>`
const footer = `<footer class="wrap">${wordmark}<a href="https://www.meinautoverkauf.de/impressum" target="_blank" rel="noopener">Impressum</a>
  <a href="https://www.meinautoverkauf.de/datenschutz" target="_blank" rel="noopener">Datenschutz</a></footer>`
document.body.innerHTML = header + '<main>' + heroes[design] + renderAlternatives(icon) + processSection + contact + faq + '</main>' + footer

initSections()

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
const logos = {
  VW:'<circle r="17"/><path d="M-7-15 0-1 7-15M-15-7-7 10 0-2 7 10 15-7"/>',
  BMW:'<circle r="18"/><circle r="12"/><path fill="currentColor" stroke="none" d="M0 0v-12A12 12 0 0 0-12 0h24A12 12 0 0 1 0 12Z"/><text x="0" y="-13" text-anchor="middle" stroke="none" fill="currentColor" font-size="5" font-weight="800">B M W</text>',
  'Mercedes-Benz':'<circle r="17"/><path fill="currentColor" stroke="none" d="M0-17 2 0 15 8 0 3-15 8-2 0Z"/>',
  Audi: [-18,-6,6,18].map(x=>`<circle cx="${x}" r="8"/>`).join('')
}
logos.Opel = '<circle r="16"/><path d="M-23-4H4L1 0H14L23 4H-4L-1 0H-14Z" fill="currentColor"/>'
logos.Renault = '<path d="M0-19 12 0 0 19-12 0ZM-3-14 6 0-3 14M3 14-6 0 3-14"/>'
icons.search = 'M17.5 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0ZM15.5 15.5 22 22'
icons.back = 'M21 12H4m7-7-7 7 7 7'
icons.pencil = 'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4'

const form = $('#quote')
form.setAttribute('aria-label','Fahrzeug bewerten')
const modelSearch = design === 5
const hint = `<small>${icon('shield')} Kostenlos und unverbindlich</small>`
const title = text => `<h2 tabindex="-1">${text}</h2>`
const next = text => `<button class="action">${text} ${icon('arrow')}</button>`
const back = (key, text) => `<button type="button" class="back" data-go="${key}">${icon('back')}${text}</button>`
const fields = {
  make:['Marke','Marke auswählen',()=>makes],
  model:['Modell','Modell auswählen',()=>brandData[car.make] || []],
  year:['Erstzulassung','Jahr auswählen',()=>years],
  km:['Kilometerstand','Laufleistung auswählen',()=>mileageRanges.map(item=>item.label+' km')]
}
function field(key) {
  const [name,placeholder,values] = fields[key]
  return `<label class="field ${key}"><span>${name}</span>
    <select required name="${key}" ${key==='model' && !car.make?'disabled':''}>
    <option value="">${placeholder}</option>
    ${values().map(v=>`<option ${car[key]===String(v)?'selected':''}>${v}</option>`).join('')}
    </select>${icon('down')}</label>`
}
function tiles(count=4){
  return `<div class="tiles">${Object.keys(logos).slice(0,count).map(make=>
    `<button type="button" class="tile" data-make="${make}" aria-label="${make}" aria-pressed="${car.make===make}">
      <svg viewBox="-28 -21 56 42" aria-hidden="true">${logos[make]}</svg>
      ${make==='Mercedes-Benz'?'Mercedes':make}</button>`).join('')}</div>`
}
function search(){
  const placeholder = modelSearch ? 'Marke oder Modell suchen' : 'Marke suchen'
  return `<div class="lookup">${icon('search')}
    <input type="text" name="query" role="combobox" aria-label="${placeholder}" autocomplete="off"
      aria-autocomplete="list" aria-expanded="false" aria-controls="matches" placeholder="${placeholder}"
      value="${car.make||''}">
    <div role="listbox" id="matches" hidden></div></div>`
}
function more(){
  return `<button type="button" class="more" data-go="brands">Alle Marken ${icon('arrow')}</button>`
}
const start = {
  1:()=>title('Welche Marke fahren Sie?')+tiles()+'<div class="or">oder</div>'+search()+next('Weiter')+hint,
  2:()=>title('Marke auswählen')+tiles()+more(),
  3:()=>`<div class="prompt">${title('Ihre Automarke')}${hint}</div>`+tiles(6)+more(),
  4:()=>field('make')+field('model')+next('Weiter zur Bewertung'),
  5:()=>`<div class="findBar">${search()}${next('Auto bewerten')}</div>${tiles()}`
}
const pages = {
  start:()=>start[design](),
  brands:()=>back('start','Zurück')+title('Alle Marken')+search()+next('Weiter'),
  details:()=>back('start',car.make+' ändern')+title('Fahrzeugdaten')+
    `<div class="fields">${(design===4 ? ['year','km'] : ['model','year','km']).map(field).join('')}</div>`+next('Angaben prüfen'),
  review:()=>back('details','Angaben ändern')+title('Ihr Fahrzeug')+
    `<dl>${Object.keys(fields).map(key=>`<div><dt>${fields[key][0]}</dt><dd>${car[key]}</dd></div>`).join('')}</dl>
    <p>Hier endet die Vorschau. Ihre Daten bleiben auf diesem Gerät. Für eine Preisspanne benötigen wir noch Angaben zu Technik und Zustand.</p>
    <button type="button" class="reset" data-go="reset">Anderes Auto bewerten ${icon('arrow')}</button>`
}

function setMake(value){
  if(car.make!==value){
    delete car.model
    car.make = value
  }
  form.querySelectorAll('[data-make]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.make===value))
}
function showPage(key,focus=true){
  if(key==='reset'){
    for(const k of Object.keys(car)) delete car[k]
    key='start'
  }
  form.dataset.page = key
  form.innerHTML = pages[key]()
  if(form.elements.query) setupSearch()
  if(!focus)return
  const target = form.querySelector('h2') || form.querySelector('input,select,button')
  target.focus({preventScroll:true})
  const rect = form.getBoundingClientRect()
  if(rect.bottom>innerHeight-16 || rect.top<12) form.scrollIntoView({block:'center'})
  if(key==='brands'){form.elements.query.focus({preventScroll:true});form.elements.query.click()}
}

const choices = makes.flatMap(make=>[
  {label:make,make},
  ...(modelSearch?brandData[make].map(model=>({label:make+' '+model,make,model})):[])
])
const normalize = text => text.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/volkswagen/g,'vw')
function setupSearch(){
  const input = form.elements.query
  const list = $('#matches')
  let results = [], active = -1
  function close(){
    list.hidden=true
    input.setAttribute('aria-expanded','false')
    input.removeAttribute('aria-activedescendant')
    active=-1
  }
  function find(){
    const term = normalize(input.value)
    const matches = term ? choices.filter(v=>normalize(v.label).includes(term)) : choices.filter(v=>!v.model)
    const rank = v=>normalize(v.label)===term || normalize(v.model||v.make)===term ? 0 :
      normalize(v.model||v.make).startsWith(term) ? 1 : 2
    return matches.sort((a,b)=>rank(a)-rank(b))
  }
  function open(){
    active=-1
    input.removeAttribute('aria-activedescendant')
    results=find()
    list.innerHTML=results.map((v,i)=>`<div id="match-${i}" role="option" aria-selected="false" data-index="${i}">${v.label}</div>`).join('') ||
      '<div role="option" aria-disabled="true">Kein Treffer. Bitte prüfen Sie die Eingabe.</div>'
    list.hidden=false
    input.setAttribute('aria-expanded','true')
    list.scrollTop=0
    const box=input.getBoundingClientRect()
    list.classList.toggle('above',innerHeight-box.bottom<200 && box.top>innerHeight-box.bottom)
  }
  function pick(item){
    if(!item){open();input.focus();return}
    close()
    setMake(item.make)
    if(item.model) car.model=item.model
    input.value=item.make
    showPage('details')
  }
  input.onfocus=()=>input.select()
  input.onclick=open
  input.oninput=()=>{setMake('');open()}
  input.onblur=close
  list.onmousedown=e=>e.preventDefault()
  list.onclick=e=>{if(e.target.dataset.index!=null)pick(results[e.target.dataset.index])}
  input.onkeydown=e=>{
    if(e.key==='Escape'){close();return}
    if(!['ArrowDown','ArrowUp'].includes(e.key))return
    e.preventDefault()
    if(list.hidden)open()
    if(!results.length)return
    if(active>=0)list.children[active].setAttribute('aria-selected','false')
    active = (active+(e.key==='ArrowDown'?1:active<0?0:-1)+results.length)%results.length
    const row=list.children[active]
    row.setAttribute('aria-selected','true')
    input.setAttribute('aria-activedescendant',row.id)
    row.scrollIntoView({block:'nearest'})
  }
  input.confirm=()=>{
    if(active>=0)return pick(results[active])
    const matches=find()
    const exact=matches.find(item=>normalize(item.label)===normalize(input.value))
    if(exact || matches.length===1)return pick(exact||matches[0])
    if(normalize(input.value) && matches.length && !list.hidden)return pick(matches[0])
    open()
    input.focus()
  }
}
form.onchange = event=>{
  const {name,value}=event.target
  if(name==='make'){
    setMake(value)
    $('.model').outerHTML=field('model')
  }else if(name in fields)car[name]=value
}
form.onclick = event=>{
  const button = event.target.closest('button')
  if(!button)return
  if(button.dataset.go) showPage(button.dataset.go)
  if(button.dataset.make){
    setMake(button.dataset.make)
    if(design===1)form.elements.query.value=car.make
    else showPage('details')
  }
}
form.onsubmit = event=>{
  event.preventDefault()
  if(form.elements.query)return form.elements.query.confirm()
  showPage(form.dataset.page==='details'?'review':'details')
}
$('.launch').onclick = ()=>{form.scrollIntoView({block:'center'});form.querySelector('h2,select,input,button').focus({preventScroll:true})}
showPage('start',false)
