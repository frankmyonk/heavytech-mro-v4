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
    info:'2 hangars, 9 narrow-body lines.'},
  {code:'ILD',city:'Lleida-Alguaire',country:'Spain',service:'Base Maintenance',caps:bases,
    info:'1 hangar for 4 narrow-body or 1 wide-body aircraft. Two more hangars planned.'},
  {code:'BBU',city:'Bucharest',country:'Romania',service:'Base Maintenance',caps:[...bases,romaero],
    info:'1 hangar, 4 narrow-body lines.'},
  {code:'CRA',city:'Craiova',country:'Romania',service:'Base Maintenance',caps:[...bases,romaero]},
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

    panel.close()
  }
  if(e.target!==panel)return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)panel.close()
})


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
    cards.forEach(cancelPreview)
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
    const body=certificationBlock(place.code,place.city,place.line)+(place.info?'<p class="info">'+place.info+'</p>':'')+groups.map(block).join('')+work
      +(place.line && caps.length?'<p>Capability of the HLA line network. Ask us to confirm your type at this airport.</p>'+confirm:'')
    return '<details id="at-'+(place.code||'partner')+'" name="place"><summary><b>'+(place.code||'RO')+'</b><span>'+place.city+', '+place.country+'<small>'+place.service+'</small></span>'+icon('plus')+'</summary>'+body+'</details>'
  }
  const main=found.filter(place=>!place.line), line=found.filter(place=>place.line)
  $('#results').innerHTML=main.map(card).join('')
    +(line.length?'<h3>Line maintenance stations</h3>'+line.map(card).join(''):'')
  searchStations()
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
  $('a.station-list').hidden=!found.length
  $('a.station-list').firstChild.textContent='View locations ('+found.length+') '
  if(!found.length) $('#tile').innerHTML='<p class="hint">No confirmed locations for this selection.</p>'
}
function refreshModels(keepSelection){
  const select=$('#model')
  const previous=select.value
  const caps=places.flatMap(place=>place.caps).filter(cap=>filter==='all'||cap.category===filter)
  const supported=type=>new Set(caps.filter(cap=>kindOf(cap)===type).flatMap(cap=>cap.models))
  const base=supported('base'), line=supported('line')
  const list=filter==='military' ? models.military : [...new Set(caps.flatMap(cap=>cap.models))].filter(name=>
    kind==='base'?base.has(name):kind==='line'?line.has(name):base.has(name)&&line.has(name)
  ).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}))
  select.replaceChildren(new Option(list.length?'All models':'All aircraft in this category',''),...list.map(name=>new Option(name,name)))
  select.disabled=!list.length
  if(keepSelection && list.includes(previous))select.value=previous
}
function setKind(key) {
  kind=key
  refreshModels(true)
  all('[data-kind]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.kind===key)))
  find()
}
function setFilter(key) {
  if(picked>=0 && categories[picked]!==key){
    cards.forEach(cancelPreview)
    picked=-1
    $('#answer').hidden=true
    all('[data-sector]').forEach(btn=>{btn.classList.remove('dim');btn.setAttribute('aria-pressed','false')})
  }
  filter=key
  $('#kinds').hidden=key==='military'
  kind='all'
  all('[data-kind]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.kind==='all')))
  refreshModels(false)
  showMap('europe')
  find()
}
all('[data-kind]').forEach(btn=>btn.onclick=()=>setKind(btn.dataset.kind))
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
function showPlace(item){
  if(!item)return
  stationSection.hidden=false
  $('#station-search').value=''
  stationsOpen=true
  searchStations()
  item.open=true
  item.querySelector('summary').focus({preventScroll:true})
  item.scrollIntoView({block:'start'})
}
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
const stationToggle=$('#more-stations'), stationSection=$('#list')
let stationsOpen=location.hash==='#list', stationsManual=false,stationY=scrollY
function searchStations(){
  const normalize=text=>text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const term=normalize($('#station-search').value.trim())
  const rows=all('#results details')
  const matches=rows.filter(row=>normalize(row.querySelector('summary').textContent).includes(term))
  const full=stationsOpen||!!term||matches.length<=4
  const shown=full?matches:matches.slice(0,4)
  for(const row of rows)row.hidden=!shown.includes(row)
  const heading=$('#results h3')
  if(heading)heading.hidden=!shown.some(row=>row.matches('h3 ~ details'))
  $('#station-count').textContent=matches.length?matches.length+(matches.length===1?' location':' locations'):'No matching locations'
  stationToggle.hidden=!!term||matches.length<=4
  expand(stationToggle,full)
  stationToggle.querySelector('span').textContent=full?'Show fewer':'All '+matches.length+' locations'
}
function revealStations(){
  stationsOpen=true
  stationsManual=false
  searchStations()
}
stationToggle.onclick=()=>{
  stationsManual=true
  stationsOpen=!stationsOpen
  searchStations()
  if(!stationsOpen)stationSection.scrollIntoView({block:'start'})
}
addEventListener('scroll',()=>{
  if(stationSection.hidden)return
  const down=scrollY>stationY
  stationY=scrollY
  const top=stationSection.getBoundingClientRect().top
  if(top>innerHeight && !stationSection.contains(document.activeElement)){
    stationsManual=false
    if(stationsOpen){stationsOpen=false;searchStations()}
  }else if(down&&!stationsManual&&!stationsOpen&&top<innerHeight*.28&&top>-100)revealStations()
},{passive:true})
$('#station-search').oninput=searchStations
all('a[href="#list"]').forEach(link=>link.addEventListener('click',()=>{
  stationSection.hidden=false
  $('#station-search').value=''
  revealStations()
}))
function resetStations(){
  stationsOpen=true
  $('#station-search').value=''
  setFilter('all')
}
$('#reset-stations').onclick=resetStations
stationSection.hidden=location.hash!=='#list'
addEventListener('hashchange',()=>{if(location.hash==='#list'){stationSection.hidden=false;revealStations();stationSection.scrollIntoView()}})
$('#approvals').addEventListener('click',resetStations)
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
const fleetClips=new Map()
function stopFleetClip(btn){
  const video=fleetClips.get(btn)
  if(!video)return
  fleetClips.delete(btn)
  btn.classList.remove('previewing')
  video.pause()
  video.remove()
  video.removeAttribute('src')
  video.load()
}
function playFleetClip(btn){
  if(!btn.dataset.clip || fleetClips.has(btn))return
  const video=document.createElement('video')
  fleetClips.set(btn,video)
  btn.classList.add('previewing')
  video.defaultMuted=video.muted=true
  video.playsInline=true
  video.setAttribute('aria-hidden','true')
  video.onplaying=()=>video.classList.add('playing')
  const finish=()=>{if(fleetClips.get(btn)===video)stopFleetClip(btn)}
  video.onended=video.onerror=finish
  btn.querySelector('img').after(video)
  video.src=btn.dataset.clip
  video.defaultPlaybackRate=video.playbackRate=7
  video.play().catch(finish)
}
const touchFleet=matchMedia('(hover:none), (pointer:coarse), (max-width:760px)')
const visibleCards=new Set()
const pendingClips=new Map()
const cards=all('#aircraft button[data-clip]')
function cancelPreview(btn){
  clearTimeout(pendingClips.get(btn))
  pendingClips.delete(btn)
  stopFleetClip(btn)
}
function schedulePreview(btn){
  if(!touchFleet.matches || document.hidden || pendingClips.has(btn))return
  const delay=cards.indexOf(btn)%2*220
  pendingClips.set(btn,setTimeout(()=>{
    pendingClips.delete(btn)
    playFleetClip(btn)
  },delay))
}
const fleetObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    const btn=entry.target
    if(entry.intersectionRatio>=.5 && !visibleCards.has(btn)){
      visibleCards.add(btn)
      schedulePreview(btn)
    }else if(entry.intersectionRatio<.05){
      visibleCards.delete(btn)
      cancelPreview(btn)
    }
  }
},{threshold:[0,.05,.5]})
cards.forEach(btn=>{
  fleetObserver.observe(btn)
  btn.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse' && !touchFleet.matches)playFleetClip(btn)
  })
  btn.addEventListener('pointerleave',e=>{
    if(e.pointerType==='mouse' && !touchFleet.matches)stopFleetClip(btn)
  })
  btn.addEventListener('click',()=>{
    if(touchFleet.matches && !fleetClips.has(btn)){
      cancelPreview(btn)
      playFleetClip(btn)
    }
  })
})
function refreshPreviews(){
  cards.forEach(cancelPreview)
  visibleCards.forEach(schedulePreview)
}
touchFleet.addEventListener('change',refreshPreviews)
document.addEventListener('visibilitychange',refreshPreviews)
all('[data-sector]').forEach((btn,i)=>btn.onclick=()=>{
  picked=picked===i ? -1 : i
  all('[data-sector]').forEach((other,k)=>{other.classList.toggle('dim',picked>=0 && k!==picked);other.setAttribute('aria-pressed',String(k===picked))})
  if(picked<0) {setFilter('all');$('#answer').hidden=true;return}
  setFilter(categories[i])
  showAnswer(categories[i])
  $('#answer').scrollIntoView({block:'nearest'})
})
setFilter('all')

clients.forEach(([file,label],i)=>{
  const box=document.createElement('div')
  const ext=['swiftair','lufthansa-aviation'].includes(file)?'png':'svg'
  box.innerHTML=`<img alt="${label}" loading="lazy" src="apron/logos/${file}.${ext}">`
  $('#operator-list').append(box)
})
;(()=>{
  const section=$('#certifications'), toggle=$('#show-approvals')
  const panels=all('#approval-list dl').map(list=>{
    const panel=document.createElement('div')
    panel.className='approval-extra'
    const extra=document.createElement('dl')
    extra.append(...Array.from(list.children).slice(4))
    panel.append(extra)
    list.after(panel)
    return panel
  })
  let open=false,manual=false,previous=scrollY
  function show(value){
    open=value
    section.classList.toggle('expanded',open)
    panels.forEach(panel=>panel.inert=!open)
    expand(toggle,open)
    toggle.querySelector('span').textContent=open?'Show fewer':'All certifications'
  }
  toggle.hidden=false
  show(location.hash==='#certifications')
  all('a[href="#certifications"]').forEach(a=>a.addEventListener('click',()=>show(true)))
  toggle.onclick=()=>{
    manual=true
    show(!open)
    if(!open)section.scrollIntoView({block:'start'})
  }
  addEventListener('hashchange',()=>{if(location.hash==='#certifications')show(true)})
  addEventListener('scroll',()=>{
    const down=scrollY>previous
    previous=scrollY
    const top=section.getBoundingClientRect().top
    if(top>innerHeight && !section.contains(document.activeElement)){
      manual=false
      if(open)show(false)
    }else if(!manual&&!open&&down&&top<innerHeight*.28&&top>-100)show(true)
  },{passive:true})
})()
