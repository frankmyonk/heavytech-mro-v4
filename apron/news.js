'use strict'
// To add a post: copy one block, give it a new id and put it at the top.
// All texts below are drafts based on the company presentation and need approval by Heavytech.
const posts = [
  {id:'lleida',date:'July 23, 2026',title:'Heavytech expands its Base Maintenance capabilities',image:'assets/news/lleida-03.webp',
    lead:'Lleida-Alguaire is the next step in our long-term growth.',
    sections:[
      ['One hangar today','The first hangar in Lleida takes up to four narrow-body aircraft or one wide-body aircraft.'],
      ['What comes next','Two more hangars are planned, with a long-term target of 13 narrow-body and two wide-body aircraft. A dedicated painting facility is planned within the next three years.']
    ]},
  {id:'hla',date:'July 08, 2026',title:'HLA joins Heavytech MRO Group',image:'assets/news/113.jpg',
    final:true, meta:'Company news · By Heavytech',
    lead:'',
    sections:[
      ['One group. Two areas of expertise.','Heavytech and HLA bring Base and Line Maintenance expertise together within one MRO Group. The integration combines Heavytech’s established heavy maintenance capabilities with HLA’s 20 years of experience supporting aircraft in daily operation. Together, the companies create a more connected maintenance offering, supporting airlines and aircraft operators both inside the hangar and across an extensive European airport network.'],
      ['From Base to Line Maintenance','The combined network allows Heavytech to support aircraft across different stages of operation. Base Maintenance facilities provide the capacity for scheduled heavy checks, structural work and complex technical services, while HLA’s Line Maintenance network supports aircraft during everyday airport operations. For customers, this creates a simpler connection between different maintenance needs within one international MRO Group.'],
      ['A stronger European network','Today, the Group combines Base Maintenance facilities in Madrid, Lleida and Bucharest with HLA’s Line Maintenance presence across more than 20 European airports. The integration is another step in Heavytech’s development into a broader international maintenance partner, bringing together technical expertise, operational coverage and 24/7 aircraft support.']
    ]},
  {id:'network',date:'June 24, 2026',title:'New maintenance capabilities across our network',image:'apron/turbine.webp',
    lead:'Our teams support Airbus, Boeing and ATR aircraft.',
    sections:[
      ['Base maintenance','Airbus A320 family and Boeing 737 family aircraft.'],
      ['Line maintenance','Airbus A310, A320 family, A330, A340 and A350, Boeing 737 to 787, and ATR 42 and 72. Availability depends on the station.']
    ]},
  {id:'structural',date:'June 10, 2026',title:'Inside a complex structural repair',image:'assets/news/108.jpg',
    lead:'Structural work is part of our base maintenance services.',
    sections:[
      ['Inspect','Scheduled structure inspections and in-house non-destructive testing find cracks and corrosion.'],
      ['Repair','We carry out major structural repairs and modifications, composite repairs and metallic repairs under our corrosion prevention and control programme.']
    ]},
  {id:'europe',date:'May 28, 2026',title:'Heavytech continues to grow across Europe',image:'assets/news/104.jpg',
    lead:'We are developing our operations in Romania and Spain.',
    sections:[
      ['Romania','A joint venture is being developed for our Romanian operations. Cooperation with ROMAERO opens opportunities in military aviation.'],
      ['Spain','Lleida-Alguaire adds capacity to our base maintenance in Madrid.']
    ]},
  {id:'event',date:'May 12, 2026',title:'Meet Heavytech at the next aviation event',image:'assets/news/109.jpg',
    final:true, lead:'We are ready for another exciting few days of connections, conversations, and new opportunities. Come meet the Heavytech team and let’s talk about what is next!',
    sections:[
      ['Aviation Week MRO Europe','October 27–29, 2026 · Amsterdam · Booth No. 1-1051']
    ]}
]

const $ = s => document.querySelector(s)
const arrow = '<svg aria-hidden="true" class="ne"><use href="#arrow"/></svg>'
const WORD = {lleida:'expands',hla:'joins',network:'across',structural:'repair',europe:'Europe',event:'event'}
const mark = post => post.title.replace(WORD[post.id],'<em>$&</em>')
const card = post => '<article class="post"><a href="#'+post.id+'"><img src="'+post.image+'" alt="" loading="lazy"><small>'+post.date+'</small><h3>'+mark(post)+'</h3><span class="cta">Read '+arrow+'</span></a></article>'
const draft = '<p class="draft">Draft text, awaiting approval.</p>'
const info = post => '<p class="draft">'+post.date+(post.meta?' · '+post.meta:'')+'</p>'

function render() {
  const post=posts.find(item=>item.id===location.hash.slice(1))
  $('#news').innerHTML=post
    ? '<a class="text-link" href="#">← Back to news</a><div class="article"><h1>'+mark(post)+'</h1>'+info(post)+(post.final?'':draft)+'<img src="'+post.image+'" alt=""><p class="lead">'+post.lead+'</p>'
      +post.sections.map(([title,text])=>'<h3>'+title+'</h3><p>'+text+'</p>').join('')
      +'</div><h2>Further Reading<em>.</em></h2><div class="posts">'+posts.filter(item=>item!==post).slice(0,3).map(card).join('')+'</div>'
    : '<h1>News &amp; updates<br>from <em>Heavytech.</em></h1><div class="posts">'+posts.map(card).join('')+'</div>'
  document.title=(post?post.title:'News')+' | Heavytech MRO'
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)})
render()

