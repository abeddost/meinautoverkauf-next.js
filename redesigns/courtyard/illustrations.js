// The skyline and its lights share the same 3:1 artboard.
const skyline=$('.sky')
const twilight=$('.daylight')
skyline.setAttribute('preserveAspectRatio',compact.matches?'xMaxYMid slice':'xMidYMid slice')
compact.addEventListener('change',e=>skyline.setAttribute('preserveAspectRatio',e.matches?'xMaxYMid slice':'xMidYMid slice'))
let lights='<path fill="#fff5c3" d="M491 22a14 14 0 1 0 14 19 18 18 0 0 1-14-19"/>'
for(let n=0;n<68;n++){
  const x=275+Math.random()*374,y=8+Math.random()*46
  if(x>520&&y>20||x>592||x<310)continue
  lights+='<circle fill="#fff8d8" cx="'+x+'" cy="'+y+'" r="'+(.28+Math.random()*.7)+'"/>'
}
for(let [x,y,cols,rows] of [[462,96,3,7],[472,89,2,6],[490,89,3,6],[508,77,2,8],[517,60,2,11],[540,72,2,9],[553,55,2,9],[566,64,3,8],[585,57,2,9],[595,72,3,6],[618,74,3,5]]){
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    if(Math.random()<.54)continue
    lights+='<rect fill="#ffce88" x="'+(x+i*2.7)+'" y="'+(y+j*3)+'" width="1.25" height="1.7"/>'
  }
}
skyline.innerHTML=lights
twilight.onclick=()=>{
  const night=$('.region').classList.toggle('night')
  twilight.setAttribute('aria-pressed',night)
  twilight.setAttribute('aria-label',night?'Tageslicht einschalten':'Abendstimmung einschalten')
  twilight.innerHTML=night?'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></svg>':'<svg viewBox="0 0 24 24"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/></svg>'
}

// The reader can wipe the soap away with a finger, a mouse, or the button.
const wash=$('.wash'), soap=$('.wash canvas'), clean=soap.getContext('2d')
const washButton=$('.wash button')
let last=null
function wipe(e){
  const r=soap.getBoundingClientRect()
  const x=(e.clientX-r.left)*soap.width/r.width, y=(e.clientY-r.top)*soap.height/r.height
  clean.globalCompositeOperation='destination-out'
  clean.beginPath()
  clean.moveTo(last?.x??x,last?.y??y)
  clean.lineTo(x+.1,y+.1)
  clean.lineWidth=118
  clean.lineCap='round'
  clean.strokeStyle='#000'
  clean.stroke()
  last={x,y}
}
soap.onpointerdown=wipe
soap.onpointermove=wipe
soap.onpointerleave=soap.onpointerup=()=>{last=null}
washButton.onclick=()=>{
  const active=wash.classList.toggle('foam')
  clean.clearRect(0,0,1000,500)
  last=null
  washButton.textContent=active?'Alles abwischen':'Schaum auftragen'
  if(!active)return
  clean.globalCompositeOperation='source-over'
  for(let n=0;n<580;n++){
    const x=Math.random()*1000,y=120+Math.cos(x/146)*35+(Math.random()-.45)*160
    const radius=4+Math.random()**2*46
    clean.fillStyle=n%3?'#fffef2db':'#dceefaab'
    clean.strokeStyle='#56718c99'
    clean.lineWidth=1.5
    clean.beginPath()
    clean.arc(x,y,radius,0,2*Math.PI)
    clean.fill()
    clean.stroke()
    clean.strokeStyle='white'
    clean.lineWidth=3
    clean.beginPath()
    clean.arc(x,y,radius*.7,3.55,4.7)
    clean.stroke()
  }
  for(let n=0;n<80;n++){
    clean.fillStyle='#fffc'
    clean.beginPath()
    clean.arc(Math.random()*1000,Math.random()*440,Math.random()*12,0,2*Math.PI)
    clean.fill()
  }
}

// A wiper clears the portion of the illustrated windscreen it just swept.
const rainButton=$('.drive button')
const windshield=$('.drive canvas').getContext('2d')
const glass=new Path2D('M130 0H830L817 16Q808 64 852 61L974 60 996 239 840 242 810 257 580 277 Q470 185 260 296L80 324Z')
let drops=[], rainOn=false, driveVisible=false, request=0, lastTime=0, elapsed=0, oldAngle=0
function drop(start){
  return {x:Math.random()*1000,y:Math.random()*(start?330:185),size:1+Math.random()*4,speed:13+Math.random()*32}
}
function weather(time){
  request=0
  if(!rainOn||!driveVisible)return
  const dt=Math.min(.05,(time-lastTime)/1000)
  lastTime=time
  elapsed+=dt
  const angle=reducedMotion.matches?-.48:-2.89+2.72*(1-Math.cos(elapsed*3.1))/2
  const ctx=windshield
  ctx.clearRect(0,0,1000,500)
  ctx.save()
  ctx.clip(glass)
  ctx.fillStyle='#1c344f38'
  ctx.fillRect(0,0,1000,360)
  for(const d of drops){
    d.y+=d.speed*dt
    d.x-=d.speed*.25*dt
    const a=Math.atan2(d.y-316,d.x-380)
    const radius=Math.hypot(d.y-316,d.x-380)
    if(d.y>335||radius<460&&radius>44&&a>=Math.min(angle,oldAngle)&&a<=Math.max(angle,oldAngle)){
      Object.assign(d,drop(false))
    }
    ctx.strokeStyle='#142c4099'
    ctx.lineWidth=1.3
    ctx.fillStyle='#e2f4ff77'
    ctx.beginPath()
    ctx.ellipse(d.x,d.y,d.size,d.size*1.38,.22,0,Math.PI*2)
    ctx.fill()
    ctx.stroke()
    ctx.fillStyle='#fffe'
    ctx.fillRect(d.x-.5,d.y-d.size,2,1.7)
  }
  ctx.translate(380,316)
  ctx.rotate(angle)
  ctx.fillStyle='#142135'
  ctx.fillRect(0,-3,270,7)
  ctx.fillRect(116,-7,332,13)
  ctx.fillStyle='#b9ccce'
  ctx.fillRect(118,-4,327,2)
  ctx.restore()
  oldAngle=angle
  if(!reducedMotion.matches)request=requestAnimationFrame(weather)
}
function updateWeather(){
  cancelAnimationFrame(request)
  if(rainOn && driveVisible)request=requestAnimationFrame(weather)
  if(!rainOn)windshield.clearRect(0,0,1000,500)
}
rainButton.onclick=()=>{
  rainOn=!rainOn
  drops=Array.from({length:360},()=>drop(true))
  oldAngle=-2.89
  elapsed=0
  rainButton.setAttribute('aria-pressed',rainOn)
  rainButton.textContent=rainOn?'Regen ausschalten':'Regen einschalten'
  updateWeather()
}
new IntersectionObserver(([entry])=>{
  driveVisible=entry.isIntersecting
  updateWeather()
}).observe($('.drive'))
reducedMotion.addEventListener('change', updateWeather)
$('.questions fieldset').onchange=()=>{
  $('.questions progress').value=document.querySelectorAll('.questions input:checked').length
}
$('.key-action').onclick=()=>{
  $('#packing').open=true
  $('#packing summary').focus({preventScroll:true})
  $('#packing').scrollIntoView({block:'center',behavior:reducedMotion.matches?'instant':'smooth'})
}
$('#packing').addEventListener('change',()=>{
  const done=$('#packing progress').value===4
  $('.key-action').classList.toggle('done',done)
  $('.key-action span').innerHTML=done?'Alles bereit '+icon('check'):'Checkliste zur Übergabe '+icon('arrow')
})
