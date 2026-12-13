'use strict'
const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const icon = (id,cls='') => '<svg aria-hidden="true" class="'+cls+'"><use href="#'+id+'"/></svg>'
const arrow = icon('arrow','ne')
// Add a type to a location only once the client has confirmed it (source: client presentation, "do akceptu-3")
const models = {
  passenger:['Airbus A310','Airbus A318','Airbus A319','Airbus A320','Airbus A321','Airbus A330','Airbus A340','Airbus A350','Boeing 737 Classic','Boeing 737 NG','Boeing 737 MAX','Boeing 747-400','Boeing 757','Boeing 767','Boeing 777','Boeing 787','ATR 42','ATR 72'],
  private:[], cargo:[],
  military:['C-130 Hercules','C-27J Spartan','Antonov AN-26/30']
}
const baseFleet = {
  category:'passenger', service:'Base Maintenance',
  models:['Airbus A318','Airbus A319','Airbus A320','Airbus A321','Boeing 737 Classic','Boeing 737 NG','Boeing 737 MAX'],
  types:['Airbus A318 to A321 (CEO, NEO)','Boeing 737 Classic, NG and MAX']
}
const lineFleet = {
  category:'passenger', service:'Line Maintenance',
  models:models.passenger,
  types:['Airbus A310, A318 to A321, A330, A340, A350','Boeing 737, 747, 757, 767, 777, 787','ATR 42 and 72']
}
const jets = service => ({category:'private', service, models:[], types:['Private and business jets']})
const bases = [baseFleet, jets('Base Maintenance')]
const romaero = {
  category:'military', service:'With ROMAERO (partner)',
  note:'Maintenance, inspections, structural repairs and modifications.',
  models:models.military, types:['C-130 Hercules','C-27J Spartan','Antonov AN-26/30']
}
const lines = [lineFleet, jets('Line Maintenance')]
const station = (code,city,country) => ({code,city,country,line:true,service:'Line Maintenance (HLA)',caps:lines})
const places = [
  {code:'MAD',city:'Madrid',country:'Spain',service:'Base and Line Maintenance',caps:[...bases,...lines],
    info:'2 hangars, 9 narrow-body lines. EASA, FAA, GACA, ISO 9001.'},
  {code:'ILD',city:'Lleida-Alguaire',country:'Spain',service:'Base Maintenance',caps:bases,
    info:'1 hangar for 4 narrow-body or 1 wide-body aircraft. Two more hangars planned.'},
  {code:'BBU',city:'Bucharest',country:'Romania',service:'Base Maintenance',caps:[...bases,romaero],
    info:'1 hangar, 4 narrow-body lines. EASA, UK, 2-reg.'},
  {code:'CRA',city:'Craiova',country:'Romania',service:'Base Maintenance',caps:[...bases,romaero],info:'EASA, ISO 9001.'},
  station('WAW','Warsaw','Poland'), station('KTW','Katowice','Poland'),
  station('BCN','Barcelona','Spain'), station('VLC','Valencia','Spain'), station('ALC','Alicante','Spain'),
  station('IBZ','Ibiza','Spain'), station('PMI','Palma de Mallorca','Spain'), station('AGP','Málaga','Spain'),
  station('SVQ','Seville','Spain'), station('CQM','Ciudad Real','Spain'), station('TFS','Tenerife South','Spain'),
  station('LPA','Las Palmas','Spain'),
  station('VIT','Vitoria','Spain'),
  station('ZAZ','Zaragoza','Spain'),
  station('LEI','Almería','Spain'),
  station('XRY','Jerez','Spain'),
  station('VGO','Vigo','Spain'),
  station('LCG','A Coruña','Spain'),
  station('SDR','Santander','Spain'),
  station('BIO','Bilbao','Spain'),
  station('MAH','Menorca','Spain'),
  station('GIR','Girona','Spain'),
  station('GRX','Granada','Spain'),
  station('SCQ','Santiago de Compostela','Spain'),
  station('OVD','Asturias','Spain'),
  station('EAS','San Sebastián','Spain'),
  station('TFN','Tenerife North','Spain'),
  station('ACE','Lanzarote','Spain'),
  station('FUE','Fuerteventura','Spain')
]
const clients = [
 ['lufthansa','Lufthansa'],['klm','KLM'],['lot-polish-airlines','LOT Polish Airlines'],['sas','SAS'],['wizz-air','Wizz Air'],['etihad-airways','Etihad Airways'],
 ['aegean-airlines','Aegean Airlines'],['air-algerie','Air Algérie'],['asl-airlines-belgium','ASL Airlines Belgium'],['asl-airlines-france','ASL Airlines France'],['asl-airlines','ASL Airlines Ireland'],['avolon','Avolon'],
 ['binter-canarias','Binter Canarias'],['brussels-airlines','Brussels Airlines'],['discover-airlines','Discover Airlines'],['el-al','El Al'],['eurowings','Eurowings'],['gulf-air','Gulf Air'],
 ['heston-airlines','Heston Airlines'],['hi-fly','Hi Fly'],['icelandair','Icelandair'],['jettime','Jettime'],['kuwait-airways','Kuwait Airways'],['lufthansa-aviation','Lufthansa Aviation'],
 ['luxair','Luxair'],['skyup-airlines','SkyUp Airlines'],['smartwings','Smartwings'],['swiftair','Swiftair'],['tap-air-portugal','TAP Air Portugal'],['transavia','Transavia'],
 ['tui-fly','TUI fly'],['volotea','Volotea'],['vueling','Vueling']
]

function expand(button,open) {
  button.setAttribute('aria-expanded',String(open))
}
const panel=$('#panel')
function openPanel(content,compact=false) {
  panel.classList.toggle('compact',compact)
  $('#inside').innerHTML=content
  panel.showModal()
  panel.scrollTop=0
}
$('#close').onclick=()=>panel.close()
panel.addEventListener('close',()=>$('#inside').replaceChildren())
panel.addEventListener('click',e=>{
  if(e.target.closest('a[href^="#"]')) {
    if(drawer.open)drawer.close()
    panel.close()
  }
  if(e.target!==panel)return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)panel.close()
})
$('#approvals').onclick=()=>openPanel(`
  <div class="copy">
    
    <h2 id="dialog-title">Approvals<em>.</em></h2>
    <dl><dt>EASA Part-145</dt><dd>Aircraft maintenance, including HLA line maintenance under ES.145.165.</dd>
    <dt>Part-21G &amp; Part-21J</dt><dd>Production and design organisation approvals.</dd>
    <dt>EASA Part-147</dt><dd>Aircraft maintenance training.</dd></dl>
    <p>Approval scope varies by station and aircraft type. Contact us for the relevant documentation.</p>
    <a class="cta" href="#contact">Contact our team ${arrow}</a>
  </div>`,true)

function setService(key) {
  const match=services.find(row=>row[0]===key)
  if(!match)return
  const item=document.getElementById(key)
  if(!item.open)item.open=true
  $('#photo').src='apron/'+key+'.webp'
  $('#caption').textContent=match[2]
  showServiceClip(key)
}
// Base Maintenance: zamiast zdjecia film (klatki 200-219, 265-299, 382-417 z heavy3, tempo 100%, w petli)
let serviceClip=null
function showServiceClip(key){
  if(!serviceClip){
    serviceClip=document.createElement('video')
    serviceClip.muted=true
    serviceClip.playsInline=true
    serviceClip.loop=true
    serviceClip.preload='metadata'
    serviceClip.poster='assets/services-base.jpg'
    serviceClip.src='assets/services-base.mp4?v=4'
    serviceClip.setAttribute('aria-hidden','true')
    $('#photo').after(serviceClip)
    new IntersectionObserver(([entry])=>{
      serviceClip.dataset.seen=entry.isIntersecting?'1':''
      if(entry.isIntersecting)playServiceClip()
      else serviceClip.pause()
    },{threshold:.4}).observe($('#photo').parentElement)
  }
  serviceClip.hidden=key!=='base'
  if(serviceClip.hidden)serviceClip.pause()
  else playServiceClip()
}
function playServiceClip(){
  if(serviceClip.hidden || !serviceClip.dataset.seen || matchMedia('(prefers-reduced-motion:reduce)').matches)return
  serviceClip.currentTime=0
  serviceClip.play().catch(()=>{})
}
services.forEach(([key,name,caption,body],i)=>{
  const item=document.createElement('details')
  item.id=key
  item.name='services'
  const destination=key==='line' || key==='base' ? 'locations' : 'contact'
  const action=destination==='locations'?'Find a location':'Talk to our team'
  item.innerHTML=`<summary><span>${String(i+1).padStart(2,'0')}</span>${name}${icon('plus')}</summary>${body}
    <a class="text-link" href="${key==="academy"?"training.html":"#"+destination}">${key==="academy"?"Explore training":action} ${arrow}</a>`
  item.addEventListener('toggle',()=>{if(item.open)setService(key)})
  $('#rows').append(item)
  const link=document.createElement('a')
  link.textContent=name
  link.href='#'+key
  link.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
    e.preventDefault()
    setService(key)
    history.pushState(null,'','#'+key)
    const area=$('#services')
    const target=area.offsetHeight<=innerHeight+100?area:item
    target.scrollIntoView({block:target===area?'start':'center'})
  })
  $('#choices').append(link)
})
setService(location.hash && services.some(row=>row[0]===location.hash.slice(1)) ? location.hash.slice(1) : 'base')
window.addEventListener('hashchange',()=>setService(location.hash.slice(1)))
document.addEventListener('click',e=>{
  const target=e.target.closest('a[href^="#"]')
  if(target)setService(target.getAttribute('href').slice(1))
})

const confirm = '<a class="confirm" href="#contact">Contact us to confirm availability '+arrow+'</a>'
let filter='all', kind='all'
const scope = {
  base:['Heavy maintenance','Structural repairs','Modifications'],
  line:['Daily & weekly checks','A-checks','Cabin maintenance']
}
const groups = [['passenger','Passenger'],['private','Private jets'],['cargo','Cargo'],['military','Military']]
const anchor = text => text.toLowerCase().replace(/[^a-z]+/g,'-')
const kindOf = cap => cap.service==='Base Maintenance' ? 'base' : cap.service==='Line Maintenance' ? 'line' : ''
function showMap(name) {
  $('.map').classList.toggle('es',name==='spain')
  $('.map').classList.toggle('pl',name==='poland')
  $('.map').classList.toggle('ro',name==='romania')
  $('.map').dataset.view=name
  all('[data-map]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.map===name)))
}
function find() {
  if(picked>=0 && (kind!=='all'||$('#model').value)) {
    stopFleetClip()
    picked=-1
    $('#answer').hidden=true
    all('[data-sector]').forEach(btn=>{btn.classList.remove('dim');btn.setAttribute('aria-pressed','false')})
  }
  const model=$('#model').value
  const matches=cap=>(filter==='all' || cap.category===filter) && (kind==='all' || kindOf(cap)===kind) && (!model || cap.models.includes(model))
  const everything=filter==='all' && kind==='all' && !model
  const found=places.filter(place=>everything || place.caps.some(matches))
  const card=place=>{
    const caps=everything ? place.caps : place.caps.filter(matches)
    const services=[...new Set(caps.map(cap=>cap.service))]
    const mixed=services.includes('Base Maintenance') && services.includes('Line Maintenance')
    const block=([key,title])=>{
      const list=caps.filter(cap=>cap.category===key)
      if(!list.length) return ''
      if(key==='private') return '<h4 class="cat">'+title+':</h4><p class="types">'+list[0].types.join('<br>')+'</p>'
      return '<h4 class="cat">'+title+':</h4>'+list.map(cap=>{
        const label=key==='military' ? cap.service : mixed ? cap.service.replace(' Maintenance','') : ''
        return '<p class="types">'+(label?'<small>'+label+'</small>':'')+cap.types.join(key==='military'?', ':'<br>')+'</p>'
      }).join('')
    }
    const work=['Base Maintenance','Line Maintenance'].filter(name=>services.includes(name)).map(name=>{
      const items=scope[kindOf({service:name})]
      return '<h4 class="cat">'+name+':</h4><p class="scope">'+items.map(x=>'<a href="scope.html#'+anchor(x)+'">'+x+'</a>').join('')+'</p>'
    }).join('')
    const body=(place.info?'<p class="info">'+place.info+'</p>':'')+groups.map(block).join('')+work
      +(place.line && caps.length?'<p>Capability of the HLA line network. Ask us to confirm your type at this airport.</p>'+confirm:'')
    return '<details id="at-'+(place.code||'partner')+'" name="place"><summary><b>'+(place.code||'RO')+'</b><span>'+place.city+', '+place.country+'<small>'+place.service+'</small></span>'+icon('plus')+'</summary>'+body+'</details>'
  }
  const main=found.filter(place=>!place.line), line=found.filter(place=>place.line)
  $('#results').innerHTML=main.map(card).join('')
    +(line.length?'<h3>Line maintenance stations</h3>'+line.map(card).join(''):'')
  const note=$('#note')
  if(filter==='cargo') note.innerHTML='Passenger-to-freighter conversion: seat removal, cargo door installation, cargo loading system and certification. Ask us where your project can be done.'+confirm
  else if(filter==='private') note.innerHTML='Line and base maintenance, inspections, avionics, interior refurbishment, hangarage and pre-purchase inspections for business aviation.'+confirm
  else if(filter==='military') note.innerHTML='Exact ROMAERO site and project scope are agreed with our team.'+confirm
  else note.innerHTML=found.length?'':confirm
  all('[data-point]').forEach(btn=>{
    btn.hidden=!found.some(place=>place.code===btn.dataset.point)
    btn.classList.remove('selected')
  })
  all('[data-city]').forEach(el=>{
    el.classList.remove('selected')
    const disabled=!found.some(place=>place.code===el.dataset.city)
    el.classList.toggle('unavailable',disabled)
    el.setAttribute('tabindex',disabled?'-1':'0')
    el.setAttribute('aria-disabled',String(disabled))
  })
  $('#tile').innerHTML=found.length?'<p class="hint">Choose a point on the map.</p>':''
  $('.map-side').classList.toggle('no-match',!found.length)
  $('.station-list').hidden=!found.length
  $('.station-list').firstChild.textContent='View locations ('+found.length+') '
  if(!found.length) $('#tile').innerHTML='<p class="hint">No confirmed locations for this selection.</p>'
}
function setKind(key) {
  kind=key
  all('[data-kind]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.kind===key)))
  find()
}
function setFilter(key) {
  if(picked>=0 && categories[picked]!==key){
    stopFleetClip()
    picked=-1
    $('#answer').hidden=true
    all('[data-sector]').forEach(btn=>{btn.classList.remove('dim');btn.setAttribute('aria-pressed','false')})
  }
  filter=key
  $('#kinds').hidden=key==='military'
  kind='all'
  all('[data-kind]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.kind==='all')))
  all('[data-filter]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.filter===key)))
  const list=key==='all' ? [...models.passenger,...models.military] : models[key]
  $('#model').innerHTML='<option value="">'+(list.length?'All models':'All aircraft in this category')+'</option>'+list.map(x=>'<option>'+x+'</option>').join('')
  $('#model').disabled=!list.length
  showMap('europe')
  find()
}
all('[data-kind]').forEach(btn=>btn.onclick=()=>setKind(btn.dataset.kind))
all('[data-filter]').forEach(btn=>btn.onclick=()=>setFilter(btn.dataset.filter))
all('[data-map]').forEach(btn=>btn.onclick=()=>showMap(btn.dataset.map))
all('[data-point]').forEach(btn=>btn.onclick=()=>{
  const item=document.getElementById('at-'+btn.dataset.point)
  showTile(item)
})
$('#model').onchange=find
function mark() {
  const chosen=$('#results details.chosen')
  const code=chosen ? chosen.id.slice(3) : ''
  all('[data-point]').forEach(el=>el.classList.toggle('selected',el.dataset.point===code))
  all('[data-city]').forEach(el=>el.classList.toggle('selected',el.dataset.city===code))
}
// A location opens in a pop-up that grows out of its row in the list
let origin=null
const calm=matchMedia('(prefers-reduced-motion:reduce)')
const nativeClose=panel.close.bind(panel)
function fromRow() {
  const row=(origin.querySelector('summary') || origin).getBoundingClientRect(), box=panel.getBoundingClientRect()
  const x=row.left+row.width/2-box.left-box.width/2, y=row.top+row.height/2-box.top-box.height/2
  return {transform:'translate('+x+'px,'+y+'px) scale('+row.width/box.width+','+row.height/box.height+')',opacity:.3}
}
function showPlace(item,from) {
  const body=[...item.children].filter(el=>el.tagName!=='SUMMARY').map(el=>el.outerHTML).join('')
  const name=item.querySelector('summary span').childNodes[0].textContent
  const code=item.querySelector('summary b').textContent
  const service=item.querySelector('summary small').textContent
  openPanel('<div class="copy"><p class="tag"><b>'+code+'</b>'+service+'</p><h2 id="dialog-title">'+name+'<em>.</em></h2>'+body+'</div>',true)
  origin=from || item
  panel.classList.add('place')
  item.classList.add('chosen')
  mark()
  if(!calm.matches) panel.animate([fromRow(),{transform:'none',opacity:1}],{duration:460,easing:'cubic-bezier(.2,.8,.2,1)'})
}
function forget() {
  panel.classList.remove('place','closing')
  origin=null
  const kept=$('#tile article')?.dataset.item
  all('#results details').forEach(el=>el.classList.toggle('chosen',el.id===kept))
  mark()
}
panel.close=()=>{
  if(!origin || calm.matches) return nativeClose()
  if(panel.classList.contains('closing')) return
  panel.classList.add('closing')
  panel.animate([{transform:'none',opacity:1},fromRow()],{duration:300,easing:'cubic-bezier(.4,0,.7,1)'}).onfinish=()=>nativeClose()
}
panel.addEventListener('cancel',e=>{e.preventDefault();panel.close()})
panel.addEventListener('close',forget)
function showTile(item) {
  all('#results details').forEach(el=>el.classList.toggle('chosen',el===item))
  const code=item.querySelector('summary b').textContent
  const name=item.querySelector('summary span').childNodes[0].textContent
  const service=item.querySelector('summary small').textContent
  const kinds=[...new Set([...item.querySelectorAll('h4.cat')].map(el=>el.textContent.replace(':','')).filter(x=>!x.includes('Maintenance')))]
  $('#tile').innerHTML='<article data-item="'+item.id+'"><button><span class="code">'+code+'</span><span class="t-name">'+name+'</span><span class="service">'+service+'</span>'
    +(kinds.length?'<span class="kinds">'+kinds.join(' · ')+'</span>':'')+'<span class="more">Details '+arrow+'</span></button></article>'
  $('#tile button').onclick=e=>showPlace(item,e.currentTarget)
  if($('#tile').getBoundingClientRect().bottom>innerHeight) $('#tile').scrollIntoView({block:'nearest'})
  mark()
}
// The full list of locations slides out from the Locations link in the menu
const drawer=$('#drawer')
function openList() {
  if(!$('#results details'))setFilter('all')
  if(!drawer.open) drawer.showModal()
}
$('#drawer-close').onclick=()=>drawer.close()
drawer.addEventListener('click',e=>{
  if(e.target===drawer && e.clientX<drawer.getBoundingClientRect().left) drawer.close()
  if(e.target.closest('a[href^="#"]')) drawer.close()
})
all('a[href="#list"]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();openList()}))

$('#results').addEventListener('click',e=>{
  const row=e.target.closest('summary')
  if(!row) return
  e.preventDefault()
  showPlace(row.parentElement)
})
all('.es-hit').forEach(shape=>{
  shape.onclick=()=>showMap(shape.dataset.view)
  shape.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showMap(shape.dataset.view)}}
})
all('[data-city]').forEach(link=>link.onclick=e=>{
  e.preventDefault()
  const code=link.dataset.city
  if(!document.getElementById('at-'+code)) return
  const item=document.getElementById('at-'+code)
  showTile(item)
})
const categories=['passenger','private','cargo','military']
// Clicking an aircraft type shows base / line maintenance with their locations right under the tiles
function showAnswer(category) {
  const box=$('#answer')
  const column=([kind,title])=>{
    const found=places.filter(place=>place.caps.some(cap=>cap.category===category && kindOf(cap)===kind))
    if(!found.length) return ''
    return '<div><h3>'+title+'</h3><ul>'+found.map(place=>'<li><button data-open="'+place.code+'"><b>'+place.code+'</b><span>'+place.city+'<small>'+place.country+'</small></span></button></li>').join('')+'</ul></div>'
  }
  const columns=(category==='military' ? [['','Military, with ROMAERO (partner)']] : [['base','Base maintenance'],['line','Line maintenance']]).map(column).join('')
  box.innerHTML=columns || '<p class="none">'+$('#note').innerHTML+'</p>'
  box.hidden=false
  all('[data-open]').forEach(btn=>btn.onclick=()=>showPlace($('#at-'+btn.dataset.open),btn))
}
let picked=-1
let activeClip=null
function stopFleetClip(){
  if(!activeClip)return
  const video=activeClip
  activeClip=null
  video.pause()
  video.remove()
  video.removeAttribute('src')
  video.load()
}
function playFleetClip(btn){
  if(!btn.dataset.clip)return
  const video=document.createElement('video')
  activeClip=video
  video.muted=true
  video.playsInline=true
  video.setAttribute('aria-hidden','true')
  video.onplaying=()=>video.classList.add('playing')
  const finish=()=>{if(activeClip===video)stopFleetClip()}
  video.onended=video.onerror=finish
  btn.querySelector('img').after(video)
  video.src=btn.dataset.clip
  video.defaultPlaybackRate=video.playbackRate=7
  video.play().catch(finish)
}
let previewCard=null
function previewFleetCard(btn){
  if(btn===previewCard)return
  previewCard?.classList.remove('previewing')
  stopFleetClip()
  previewCard=btn
  if(!btn)return
  btn.classList.add('previewing')
  playFleetClip(btn)
}
document.addEventListener('pointermove',event=>{
  if(event.pointerType==='mouse')previewFleetCard(event.target.closest('#aircraft button[data-clip]'))
},{passive:true})
document.addEventListener('pointerleave',()=>previewFleetCard(null))
window.addEventListener('scroll',()=>{
  if(previewCard && !previewCard.matches(':hover'))previewFleetCard(null)
},{passive:true})
all('[data-sector]').forEach((btn,i)=>btn.onclick=()=>{
  picked=picked===i ? -1 : i
  all('[data-sector]').forEach((other,k)=>{other.classList.toggle('dim',picked>=0 && k!==picked);other.setAttribute('aria-pressed',String(k===picked))})
  if(picked<0) {setFilter('all');$('#answer').hidden=true;return}
  setFilter(categories[i])
  showAnswer(categories[i])
  $('#answer').scrollIntoView({block:'nearest'})
})
setFilter('all')
if(location.hash==='#list') {$('#locations').scrollIntoView();openList()}
clients.forEach(([file,label],i)=>{
  const box=document.createElement('div')
  const ext=['swiftair','lufthansa-aviation'].includes(file)?'png':'svg'
  box.innerHTML=`<img alt="${label}" loading="lazy" src="apron/logos/${file}.${ext}">`
  box.hidden=i>=6
  $('#operator-list').append(box)
})
$('#all').onclick=()=>{
  const open=$('#operator-list').classList.toggle('open')
  expand($('#all'),open)
  $('#all span').textContent=open?'Show fewer':'All clients'
  all('#operator-list div').forEach((el,i)=>el.hidden=i>=6&&!open)
}

