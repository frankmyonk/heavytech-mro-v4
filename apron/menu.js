'use strict'
const services = [
  ['base','Base Maintenance','Base Maintenance','<ul><li>C-checks &amp; D-checks</li><li>Full airframe inspections</li><li>Structural repairs</li><li>Fatigue &amp; corrosion assessments</li><li>Aircraft modifications</li><li>End-of-Lease checks</li></ul>'],
  ['line','Line Maintenance','Line Maintenance','<ul><li>Daily &amp; weekly checks</li><li>A-checks</li><li>Engine &amp; APU support</li><li>Borescope &amp; NDT inspections</li><li>Cabin maintenance</li><li>24/7 operational support</li></ul>'],
  ['ndt','Engineering & design','Engineering & design','<p>Aircraft engineering, design modifications and technical support</p>'],
  ['turbine','Engine, APU & landing gear','Engine, APU & landing gear','<p>Technical management and support for critical aircraft components</p>'],
  ['tools','Parts & materials','Parts & materials','<p>Aircraft parts and materials trading and support</p>'],
  ['academy','Technical training','Technical training','<p>Training solutions for aviation maintenance professionals</p>'],
  ['conversion','Passenger-to-freighter conversions','Passenger-to-freighter conversions','<p>We prepare passenger cabins for cargo operations, install cargo doors and loading systems, and coordinate certification of the modifications.</p>']
]

;(()=>{
const $ = selector=>document.querySelector(selector)
const expand=(button,open)=>button.setAttribute('aria-expanded',String(open))
if(!document.body.classList.contains('home')){
  for(const [key,name] of services){
    const link=document.createElement('a')
    link.href='index.html#'+key
    link.textContent=name
    $('#choices').append(link)
  }
}
function dropdown(open) {
  expand($('#options'),open)
  $('#choices').hidden = !open
}
function menu(open) {
  expand($('#menu'),open)
  $('#nav').classList.toggle('open',open)
  if (!open) dropdown(false)
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'))
$('#options').onclick=()=>dropdown($('#choices').hidden)
document.addEventListener('click',e=>{
  if(!e.target.closest('.drop') || e.target.closest('a')) dropdown(false)
  if(!e.target.closest('#menu,nav') || e.target.closest('a')) menu(false)
})
document.addEventListener('focusin',e=>{
  if(!e.target.closest('.drop')) dropdown(false)
  if(!e.target.closest('header')) menu(false)
})
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape' || document.querySelector('dialog[open]')) return
  if(!$('#choices').hidden) {dropdown(false);$('#options').focus()}
  else if($('#nav').classList.contains('open')) {menu(false);$('#menu').focus()}
})
matchMedia('(max-width:1099px)').addEventListener('change',()=>menu(false))

})()


function approvalLink(scope,name,label){
  const file=approvalFiles[scope]?.[name]
  const link=document.createElement('a')
  link.className='approval-link'
  if(file && /^[^/]+[.]pdf$/i.test(file)){
    link.href='certificates/'+encodeURIComponent(file)
    link.target='_blank'
    link.rel='noopener'
    link.textContent=label+' PDF ↗'
  }else{
    link.href='mailto:commercial@heavytechmro.com?subject='+encodeURIComponent('Certificate request – '+scope+' – '+name)
    link.textContent=label+' · Request PDF ↗'
  }
  link.setAttribute('aria-label',name+' – '+scope+' – '+link.textContent)
  return link
}
document.querySelectorAll('.approval-grid dt').forEach(term=>{
  const name=term.textContent.trim()
  const group=term.closest('div').querySelector('h3').textContent
  const scopes=group.startsWith('Base')?Object.keys(approvalFiles).filter(k=>k.length===3 && Object.hasOwn(approvalFiles[k],name)):[group.startsWith('Line')?'Network':'Group']
  for(const scope of scopes)term.nextElementSibling.append(approvalLink(scope,name,scope))
})
function certificationBlock(code,city,line){
  const scope=line?'Network':code
  const names=line?['EASA Part-145']:Object.keys(approvalFiles[scope]||{})
  const links=names.map(name=>approvalLink(scope,name,line?'HLA network · ES.145.165':name).outerHTML).join('')
  return '<div class="cert-block"><b>Certifications</b>'+(links||approvalLink(code,'Local approvals','Local approvals').outerHTML)+'</div>'
}
