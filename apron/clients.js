'use strict'
;(()=>{
  const list=document.querySelector('#client-logos')
  const button=document.querySelector('#show-clients')
  const items=Array.from(list.children)
  let cols,step,gap,rows,total,previousY=scrollY,manual=false,visible=0
  function display(count,animate=true){
    rows=Math.min(count,total)
    const limit=rows*cols
    items.forEach((item,i)=>{
      item.inert=i>=limit
      item.classList.toggle('arriving',animate && i>=visible && i<limit)
    })
    visible=limit
    list.style.height=(rows*step-gap)+'px'
    const full=rows===total
    button.hidden=total<=2
    button.firstChild.nodeValue=full?'Show fewer ':'Show all '
    button.setAttribute('aria-expanded',String(full))
  }
  function measure(){
    const style=getComputedStyle(list)
    const full=rows!==undefined && rows===total
    cols=Number(style.getPropertyValue('--cols'))
    gap=parseFloat(style.rowGap)
    step=items[0].getBoundingClientRect().height+gap
    total=Math.ceil(items.length/cols)
    display(full?total:Math.max(2,Math.ceil(visible/cols)),false)
  }
  measure()
  new ResizeObserver(measure).observe(items[0])
  window.addEventListener('resize',measure)
  window.addEventListener('scroll',()=>{
    const down=scrollY>previousY
    previousY=scrollY
    const top=list.getBoundingClientRect().top
    if(top>innerHeight)manual=false
    if(!down || manual || rows===total)return
    const progress=innerHeight*.72-top
    if(progress>0){
      const target=2+Math.ceil(progress/step)
      if(target>rows)display(target)
    }
  },{passive:true})
  button.addEventListener('click',()=>{
    manual=true
    const collapse=rows===total
    display(collapse?2:total)
    if(collapse && list.getBoundingClientRect().top<80)list.scrollIntoView({block:'start'})
  })
})()
