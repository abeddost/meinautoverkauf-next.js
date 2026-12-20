const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
const compact = matchMedia('(max-width:760px)')
const stages = [...document.querySelectorAll('.route li')]
const panels = [...document.querySelectorAll('.frame')]
const stops = stages.map(step=>{
  const node=document.createElement('span')
  node.className='stop'
  step.append(node)
  return node
})
const route = $('.route'), trail = $('.travelled'), vehicle = $('.vehicle')
const actions = ['Beispiel ansehen','Zeiger bewegen','Tag markieren','Prüfpunkt wählen','Signatur zeigen']
const captions = [
  'Erstzulassung und Modell finden Sie im Fahrzeugschein.',
  'Die Anzeige veranschaulicht die Spanne. Der Preis steht erst nach der Prüfung fest.',
  'Hier zeigen wir nur den Ablauf. Es wurde kein Termin gebucht.',
  '',
  'Zum Kaufvertrag erhalten Sie eine Kopie für Ihre Unterlagen.'
]
const points = [
  'Motor · Wie läuft der Motor? Sind Flüssigkeitsspuren zu sehen?',
  'Reifen · Wie tief ist das Profil? Sind die Reifen gleichmäßig abgefahren?',
  'Karosserie · Gibt es Dellen, Rost oder ausgebesserte Lackstellen?'
]
const targets=[...document.querySelectorAll('.target')]
const info=$('#scene-info')
let index=-1, inspected=-1, positions=[], length=0, pending=false
function inspect(part){
  inspected=part
  info.textContent=points[part]
  targets.forEach((b,i)=>b.setAttribute('aria-pressed',i===part))
}
targets.forEach((b,i)=>b.onclick=()=>inspect(i))
function doAction(){
  if(index===3)return inspect((inspected+1)%points.length)
  const panel=panels[index]
  if(index===4) {
    panel.classList.remove('acted')
    void panel.offsetWidth
    panel.classList.add('acted')
  }else panel.classList.toggle('acted')
  info.textContent=captions[index]
}
function selectScene(i){
  if(index===i)return
  index=i
  stages.forEach((el,k)=>{
    el.classList.toggle('active',k===i)
    el.classList.toggle('passed',k<i)
    el.querySelector('button').setAttribute('aria-current',k===i?'step':'false')
    panels[k].classList.toggle('current',k===i)
    panels[k].inert=k!==i
    panels[k].classList.remove('acted')
  })
  $('#scene-action').textContent=actions[i]
  $('#previous').disabled=i===0
  $('#forward').disabled=i===stages.length-1
  inspected=-1
  targets.forEach(btn=>btn.setAttribute('aria-pressed','false'))
  info.textContent=''
}
function focusLine(){
  if(innerHeight<=550)return innerHeight*.48
  return compact.matches?Math.min(innerHeight*.71,$('.frames').offsetHeight+180):innerHeight*.49
}
// Cubic sections share vertical tangents at each stop. The vehicle follows the
// actual drawn path, including the small rotations as the road bends.
function layoutRoad(){
  const center=$('#road').clientWidth/2
  positions=stages.map((el,i)=>{
    const y=el.offsetTop+el.querySelector('button').offsetTop+el.querySelector('button').offsetHeight/2
    stops[i].style.cssText='left:'+center+'px;top:'+(y-el.offsetTop)+'px'
    return y
  })
  let d='M'+center+' '+positions[0]
  positions.slice(1).forEach((y,i)=>{
    const prev=positions[i], half=(y-prev)/2
    const x=center+(i%2===0?-1:1)*center*.41
    d+=' C'+center+' '+(prev+half*.45)+' '+x+' '+(prev+half*.55)+' '+x+' '+(prev+half)
    d+=' S'+center+' '+(y-half*.45)+' '+center+' '+y
  })
  document.querySelectorAll('#road path').forEach(path=>path.setAttribute('d',d))
  length=trail.getTotalLength()
  trail.style.strokeDasharray=length
  updateRoad()
}
// Map the first desktop stop to the section heading, then gently catch up
// to the viewing line as more of the section enters the viewport.
function travelBounds(){
  const section=$('#ablauf').getBoundingClientRect().top+scrollY
  const roadTop=route.getBoundingClientRect().top+scrollY
  const from=compact.matches?roadTop+positions[0]-focusLine():section
  const to=roadTop+positions.at(-1)-focusLine()
  return {from,to}
}
function updateRoad(){
  pending=false
  const {from,to}=travelBounds()
  const last=positions.length-1
  const local=Math.max(0,Math.min(1,(scrollY-from)/(to-from)))
  const y=positions[0]+(positions[last]-positions[0])*local
  const active=positions.findIndex((v,i)=>i===last || y<(v+positions[i+1])/2)
  selectScene(active)
  const progress=reducedMotion.matches?(positions[active]-positions[0])/(positions[last]-positions[0]):local
  const distance=progress*length
  const at=trail.getPointAtLength(distance)
  const tangent=trail.getPointAtLength(Math.max(0,distance-2))
  const ahead=trail.getPointAtLength(Math.min(length,distance+2))
  const angle=Math.atan2(tangent.x-ahead.x,ahead.y-tangent.y)
  vehicle.style.transform='translate('+at.x+'px,'+at.y+'px) translate(-50%,-50%) rotate('+angle+'rad)'
  trail.style.strokeDashoffset=length-distance
}
function goToStep(i){
  if(!stages[i])return
  const {from,to}=travelBounds()
  const destination=from+(to-from)*(positions[i]-positions[0])/(positions.at(-1)-positions[0])
  window.scrollTo({top:destination,behavior:reducedMotion.matches?'instant':'smooth'})
}
stages.forEach((el,i)=>{
  el.querySelector('button').onclick=()=>goToStep(i)
  panels[i].onclick=e=>{if(i!==3 && i===index)doAction()}
})
$('#previous').onclick=()=>goToStep(index-1)
$('#forward').onclick=()=>goToStep(index+1)
$('#scene-action').onclick=doAction
const roadObserver=new ResizeObserver(layoutRoad)
roadObserver.observe(route)
roadObserver.observe($('.frames'))
layoutRoad()
window.addEventListener('scroll',()=>{
  if(!pending){
    pending=true
    requestAnimationFrame(updateRoad)
  }
},{passive:true})
reducedMotion.addEventListener('change',updateRoad)
