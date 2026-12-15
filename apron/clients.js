'use strict'
;(()=>{
  const list=document.querySelector('#client-logos,#operator-list')
  const button=document.querySelector('#show-clients,#all')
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
    const text=full?'Show fewer ':'All '+items.length+' clients '
    if(button.querySelector('span'))button.querySelector('span').textContent=text
    else button.firstChild.nodeValue=text
    button.setAttribute('aria-expanded',String(full))
  }
  function measure(){
    const style=getComputedStyle(list)
    const full=rows!==undefined && rows===total
    cols=style.gridTemplateColumns.split(' ').length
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
      const target=2+Math.ceil(progress/(step*.65))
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
