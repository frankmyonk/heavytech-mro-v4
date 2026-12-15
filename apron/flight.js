'use strict'
;(()=>{
  const one=s=>document.querySelector(s), each=s=>[...document.querySelectorAll(s)]
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const fine=matchMedia('(hover:hover) and (pointer:fine)')
  const nav=one('#nav'), menu=one('#menu'), support=one('#support')
  function collapse(){
    nav.classList.remove('open')
    menu.setAttribute('aria-expanded','false')
    if(one('#choices')){
      one('#choices').hidden=true
      one('#options').setAttribute('aria-expanded','false')
    }
  }
  function scrollHeader(){
    const small=document.body.classList.contains('compact-nav')
    if((!small && scrollY>178) || (small && scrollY<90)){
      document.body.classList.toggle('compact-nav',!small)
      collapse()
    }
  }
  scrollHeader()
  addEventListener('scroll',scrollHeader,{passive:true})
  matchMedia('(max-width:999px)').addEventListener('change',collapse)
  one('#occ').onclick=()=>{collapse();support.showModal()}
  support.addEventListener('click',e=>{
    if(e.target.closest('a[href*="#contact"]'))support.close()
    if(e.target===support){
      const r=support.getBoundingClientRect()
      if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)support.close()
    }
  })
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && !document.querySelector('dialog[open]') && nav.classList.contains('open') && !one('#choices:not([hidden])')){
      collapse();menu.focus()
    }
  })
  document.addEventListener('click',e=>{if(!e.target.closest('header')) collapse()})
  for(const el of each('#nav > a,#options,#occ,.fleet button,.post a,.map')){
    el.addEventListener('pointermove',e=>{
      if(!fine.matches||reduced.matches)return
      const r=el.getBoundingClientRect()
      const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
      el.style.setProperty('--x',x*100+'%')
      el.style.setProperty('--y',y*100+'%')
      if(el.hasAttribute('data-sector'))el.style.transform='perspective(850px) rotateY('+((x-.5)*8)+'deg) rotateX('+((.5-y)*8)+'deg)'
    })
    el.addEventListener('pointerleave',()=>{el.style.transform='';el.style.removeProperty('--x');el.style.removeProperty('--y')})
  }
  if(!reduced.matches){
    const reveal=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting} of entries) if(isIntersecting){
        target.animate([{opacity:.15,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:690,easing:'cubic-bezier(.15,.7,.25,1)'})
        reveal.unobserve(target)
      }
    },{rootMargin:'0px 0px -3% 0px'})
    each('.intro,.where,.map-side,.fleet,.service-body,.company,.clients,.timeline,.stats,.fleet-foot .top').forEach(el=>reveal.observe(el))
  }
  const hero=one('.home-news')
  if(!hero)return
  const items=each('.item'), steps=each('[data-go]'), play=one('.play')
  let current=0, elapsed=0, timer, last=0, visible=true, playing=!reduced.matches, focusPause=false
  const period=10500
  const sections=[['#fleet-title','[href="#fleet-title"]'],['#services','#options'],['#locations','[href="#locations"]'],['#certifications','#cert-menu'],['#about','[href="about.html"]'],['#contact','#occ']]
  function section(){
    const match=sections.filter(([id])=>one(id).getBoundingClientRect().top<=innerHeight*.38).pop()
    for(const entry of sections)nav.querySelector(entry[1]).classList.toggle('active',entry===match)
  }
  section()
  addEventListener('scroll',section,{passive:true})
  function select(index){
    const next=(index+items.length)%items.length
    if(next===current)return
    const direction=(next-current+items.length)%items.length===1 ? 1 : -1
    current=next
    elapsed=0
    items.forEach((item,i)=>{
      item.inert=i!==current
      item.classList.toggle('on',i===current)
      steps[i].setAttribute('aria-current',String(i===current))
    })
    one('.counter').textContent=String(current+1).padStart(2,'0')
    hero.style.setProperty('--progress',playing?'0':'1')
    if(reduced.matches)return
    const slides=one('.slides')
    slides.classList.remove('advance','return')
    void slides.offsetWidth
    slides.classList.add(direction>0?'return':'advance')
    const image=items[current].querySelector('.backdrop')
    const text=items[current].querySelector('.story')
    const ease='cubic-bezier(.18,.75,.22,1)'
    image.animate([{clipPath:direction>0?'polygon(125% 0,130% 0,110% 100%,101% 100%)':'polygon(-10% 0,-1% 0,-25% 100%,-30% 100%)'},
      {clipPath:'polygon(0 0,100% 0,100% 100%,0 100%)'}],{duration:950,easing:ease})
    text.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:650,delay:150,fill:'backwards',easing:ease})
  }
  function tick(now){
    if(last && !focusPause && !one('#choices:not([hidden])') && !document.querySelector('dialog[open]') && !nav.classList.contains('open')){
      elapsed+=Math.min(now-last,100)
      if(elapsed>=period)select(current+1)
      hero.style.setProperty('--progress',String(elapsed/period))
    }
    last=now
    timer=requestAnimationFrame(tick)
  }
  function schedule(){
    cancelAnimationFrame(timer)
    last=0
    play.classList.toggle('stopped',!playing)
    play.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow')
    if(playing && visible && !document.hidden)timer=requestAnimationFrame(tick)
    if(!playing)hero.style.setProperty('--progress','1')
  }
  new IntersectionObserver(([entry])=>{visible=entry.intersectionRatio>.45;schedule()},{threshold:[0,.45,.5]}).observe(hero)
  document.addEventListener('visibilitychange',schedule)
  reduced.addEventListener('change',()=>{playing=!reduced.matches;schedule()})
  hero.addEventListener('focusin',e=>{focusPause=!!e.target.closest('.item')})
  hero.addEventListener('focusout',()=>focusPause=false)
  play.onclick=()=>{playing=!playing;schedule()}
  steps.forEach((el,i)=>el.onclick=()=>select(i))
  each('[data-step]').forEach(el=>el.onclick=()=>select(current+Number(el.dataset.step)))
  hero.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return
    e.preventDefault()
    select(current+(e.key==='ArrowRight'?1:-1))
    if(e.target.closest('.item'))items[current].focus({preventScroll:true})
  })
  let touch
  hero.addEventListener('touchstart',e=>touch=e.touches[0],{passive:true})
  hero.addEventListener('touchend',e=>{
    if(!touch)return
    const dx=e.changedTouches[0].clientX-touch.clientX, dy=e.changedTouches[0].clientY-touch.clientY
    if(Math.abs(dx)>44 && Math.abs(dx)>Math.abs(dy)*1.4)select(current+(dx<0?1:-1))
    touch=null
  },{passive:true})
  hero.addEventListener('pointermove',e=>{
    if(!fine.matches||reduced.matches)return
    const r=hero.getBoundingClientRect()
    hero.style.setProperty('--dx',(e.clientX/r.width-.5)*-13+'px')
    hero.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*-10+'px')
  })
  hero.addEventListener('pointerleave',()=>{hero.style.removeProperty('--dx');hero.style.removeProperty('--dy')})
  schedule()
  const map=one('.map')
  map.addEventListener('click',e=>{
    const point=e.target.closest('[data-point],[data-city]')
    if(!point||reduced.matches||point.matches('.unavailable'))return
    const r=(point.querySelector('.dot')||point).getBoundingClientRect(),m=map.getBoundingClientRect()
    const ring=document.createElement('i')
    ring.className='target-ring'
    ring.style.left=r.left-m.left+r.width/2+'px'
    ring.style.top=r.top-m.top+r.height/2+'px'
    map.append(ring)
    ring.animate([{transform:'scale(4)',opacity:0},{opacity:1,offset:.55},{transform:'scale(.6)',opacity:0}],{duration:800,easing:'ease-out'}).onfinish=()=>ring.remove()
  })
  each('[data-map]').forEach(el=>el.addEventListener('click',()=>{
    if(!reduced.matches)map.animate([{opacity:.1,transform:'scale(.91)'},{opacity:1,transform:'none'}],{duration:560,easing:'ease-out'})
  }))
  const rows=one('#rows')
  rows.addEventListener('toggle',e=>{
    if(e.target.open&&!reduced.matches)one('#photo').animate([{opacity:0,transform:'scale(1.09)'},{opacity:1,transform:'none'}],{duration:700,easing:'ease-out'})
  },true)
})()
