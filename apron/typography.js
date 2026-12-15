'use strict'
;(()=>{
  const words=/(?<![^\s(“"‘])(?:a|an|the|of|in|from|to|at|on|by|for|or|and|but|nor|so|yet|if|as|with|within|across|into|over|under|through|between|about|without|than|that|which|who|is|am|are|was|were|be|has|have|had|can|will|may|do|does|i|me|my|we|us|our|you|your|he|him|his|she|her|it|its|they|them|their|this|these|those)[ \t\n]+(?=\S)/gi
  const originals=new WeakMap()
  function update(node,changes){
    const el=node.parentElement
    if(!el||el.closest('script,style,svg,textarea,select,pre,code,[contenteditable]'))return
    const saved=originals.get(node)
    const source=saved?.result===node.data?saved.source:node.data
    if(!/\s/.test(source))return
    const bound=source.replace(words,match=>match.trimEnd()+'\u00a0')
    if(bound===source&&!saved)return
    const result=getComputedStyle(el).textAlign.startsWith('justify')?source:bound
    if(result!==node.data)changes.push(()=>{originals.set(node,{source,result});node.data=result})
  }
  function scan(roots){
    const changes=[]
    for(const root of roots){
      if(!root.isConnected)continue
      if(root.nodeType===3)update(root,changes)
      else if(root.nodeType===1){
        const walk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
        while(walk.nextNode())update(walk.currentNode,changes)
      }
    }
    changes.forEach(apply=>apply())
  }
  scan([document.body])
  new MutationObserver(records=>{
    const roots=new Set()
    for(const r of records){
      if(r.type==='childList')r.addedNodes.forEach(n=>roots.add(n))
      else if(r.type==='attributes'||originals.get(r.target)?.result!==r.target.data)roots.add(r.target)
    }
    scan(roots)
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','align']})
  let frame
  addEventListener('resize',()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>scan([document.body]))})
})()
