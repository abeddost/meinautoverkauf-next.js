const checklist = ['Fahrzeugschein und Fahrzeugbrief','Personalausweis','Alle Fahrzeugschlüssel','Serviceheft und TÜV-Berichte, falls vorhanden']
// Alternate content directly after the hero. All variants share the same valuation form.
function renderAlternatives(icon) {
const skyline = `<svg class="skyline" aria-hidden="true" viewBox="0 0 530 160" fill="none">
  <circle cx="397" cy="73" r="52" fill="#ff7a1a" stroke="none"/>
  <g stroke="#0f172a" stroke-width="1.7" fill="#fff" stroke-linejoin="round">
    <path d="M8 121h24V98h12V78l9-9 10 9v20h7V61l9-8 9 8v41h12V80h19V48l19-9v52h9V57l20-10v44h11V73h16V35l9-9h9l9 9v70h10V67h15V21l8-6 8 6v70h6V51h20v42h13V66l13-23 13 23v28h11v-9h16v13h10V87h12V69l9-19 9 19v31h8v-9h14l8-10 8 10v12h17v-6h10v23h57"/>
    <path fill="none" d="M104 79v-7m22-27v39m26-30v39m49-63v65m13-65v65m-6-69V7m40 17h12m-12 8h12m-12 9h12m-12 8h12m-12 9h12m-12 9h12m-6-51V3m21 49v37m39-46v-9m-6 30h12m-6 0v34m71-48V39m-6 34h12"/>
    <path d="M28 115h45v-8h45V91h14v16h16V97h19v10h21V96h35v10h16V85h10v18h21V92h27v11h44V92h11v13h14v-5h18v7h60v9h49v8H28Z"/>
    <path d="M15 125h502m-478 6h449M89 131v8h14v-8m102 0v8h14v-8m127 0v8h14v-8m-237 12h74m35 4h106m22-3h53m-130 11h34m-144-3h34m-124-8h26"/>
    <path d="M150 123q106-74 212 0m-201 0q95-61 190 0m-131-26v26m-27-15v15m52-31v31m25-31v31m25-24v24m26-14v14" fill="none"/>
    <path d="M407 30q4-3 9 1 4-6 10-5m14 21q4-3 8 1 4-6 10-5" fill="none"/>
  </g>
</svg>`


return `
  <section class="addition local wrap" data-option="local">
    <div><h2>Hier prüfen wir Ihr Auto</h2>
      <p>Wir treffen uns in Bodenheim, Rüsselsheim oder Wiesbaden. Im Rhein-Main-Gebiet holen wir Ihr Auto nach Absprache auch ab.</p>
      <a href="tel:+491782415897">Wegen Abholung anrufen ${icon('arrow')}</a>
    </div>${skyline}
  </section>
  <section class="addition call" data-option="call">
    <div class="wrap"><div><h2>Lieber direkt sprechen?</h2>
      <p>Idris Sarwari · Inhaber des Autohauses HF in Bodenheim</p></div>
      <a href="tel:+491782415897">0178 2415897 ${icon('up')}</a>
    </div>
  </section>
  <section class="addition price wrap" data-option="price">
    <details><summary>Warum sehe ich online nur eine Preisspanne?<span>${icon('plus')}</span></summary>
    <p>Gebrauchsspuren, Reparaturen und die Ausstattung können den Wert verändern. Wir nennen Ihnen den verbindlichen Preis, nachdem wir Ihr Auto vor Ort gesehen haben. Er kann unter der Preisspanne liegen. Sie entscheiden dann, ob Sie verkaufen.</p></details>
  </section>
  <section class="addition list wrap" data-option="list">
    <div><h2>Was muss ich zum Termin mitbringen?</h2>
    <p>Haken Sie ab, was schon bereitliegt.</p>
    <output id="count" aria-live="polite"></output></div>
    <fieldset><legend>Checkliste für die Fahrzeugprüfung</legend>
      ${checklist.map(text=>`<label><input type="checkbox">${text}</label>`).join('')}
    </fieldset>
  </section>`

}

function initSections() {
  const count = $('#count')
  function updateCount(){
    const total = document.querySelectorAll('.list input:checked').length
    count.textContent = total === checklist.length ? 'Alles bereit' : total+' von '+checklist.length+' abgehakt'
  }
  $('.list fieldset').onchange = updateCount
  updateCount()
  // The gallery dispatches this event so changing the comparison preserves any form entries.
  window.addEventListener('section-preview', event => {
    document.body.dataset.section = event.detail
    const visible = $('.addition[data-option="'+event.detail+'"]') || $('#ablauf')
    visible.scrollIntoView({block:'center'})
  })
}
