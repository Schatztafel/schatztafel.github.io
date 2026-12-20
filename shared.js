(()=>{
const $=s=>document.querySelector(s),icons={
Stift:'<path fill="#f3bd63" d="M5 35l3-10L29 4l7 7-21 21Z"/><path fill="#ed947c" d="M25 8l5-5 7 7-5 5Z"/><path fill="#fff3d4" d="M5 35l3-10 7 7Z"/><path d="M7 31l2 2M12 27L27 12"/>',
Radierer:'<path fill="#f29e91" d="M4 23L21 6q3-3 6 0l8 8q3 3 0 6L20 35H13L4 26Z"/><path fill="#bae1d9" d="M4 23l8-8 14 14-6 6h-7l-9-9Z"/><path d="M24 35H36"/>',
Timer:'<circle cx="20" cy="21" r="16" fill="#fff5da"/><path d="M20 9a12 12 0 1 1-12 12h12Z" stroke="none" fill="#ed9a65"/><path d="M20 10v11l-6 4"/>',
Stoppuhr:'<circle cx="20" cy="23" r="14" fill="#bee1d7"/><path d="M20 3v6M15 3h10M30 13l4-4M20 23l6-6"/>',
Textmarker:'<path fill="#f8d873" d="M7 22L24 5l11 11-17 17Z"/><path d="M9 24l-5 8 4 4 8-5M20 10l10 10"/>',
Lineal:'<path fill="#f3cf83" d="M3 27L27 3l10 10-24 24Z"/><path d="M8 22l5 5m0-10 3 3m2-8 5 5m0-10 3 3"/>',
Vorhang:'<rect x="4" y="6" width="32" height="28" rx="4" fill="#d2e7df"/><path d="M4 6h32v14H4ZM12 6v14m8-14v14m8-14v14" fill="#e89885"/><path d="M20 20v9m-3-3 3 3 3-3"/>',
Taschenlampe:'<path d="M20 11L33 2l5 6-9 12" fill="#ffe5a0" stroke="none"/><path d="M4 30l12-12 1-6 5-5 11 11-5 5-6 1-12 12Z" fill="#82c7bc"/><path d="M16 18l6 6M10 28l4 4"/>',
Schrift:'<path d="M4 31l9-24 9 24M7 24h12M35 17v14"/><ellipse cx="29" cy="24" rx="6" ry="7" fill="#f2c481"/>',
Haus:'<path d="M7 17v18h26V17L20 6Z" fill="#ffefca"/><path d="M3 19L20 4l17 15" stroke="#b65c49" stroke-width="4"/><path d="M16 35V23h8v12" fill="#8bbcaf"/>'}
const svg=k=>`<svg viewBox="0 0 40 40" width="32" height="32" fill="none" stroke="#254a49" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`
function mask(lamp){
 const layer=document.createElement('div'),c=document.createElement('div');layer.id='st-layer';c.id='st-controls'
 document.body.append(layer,c);let x=50,y=lamp?50:0,r=140,axis='y'
 function draw(){layer.style.background=lamp?`radial-gradient(circle ${r}px at ${x}% ${y}%,transparent 90%,#10292ce8 100%)`:`linear-gradient(to ${axis==='y'?'bottom':'right'},transparent ${y}%,#94c9b8 ${y}%,#c9e6db ${y+.6}%,#dcebe5 100%)`}
 function stop(){layer.remove();c.remove();removeEventListener('keydown',key,true)}
 function key(e){if(e.key==='Escape'){e.stopImmediatePropagation();stop()}}
 addEventListener('keydown',key,true)
 layer.onpointerdown=e=>{layer.setPointerCapture(e.pointerId);move(e)}
 function move(e){x=100*e.clientX/innerWidth;y=axis==='y'?100*e.clientY/innerHeight:x;draw()}
 layer.onpointermove=e=>{if(layer.hasPointerCapture(e.pointerId)||lamp&&e.pointerType==='mouse')move(e)}
 c.innerHTML=(lamp?'Lichtkreis <input aria-label="Radius" type="range" min="45" max="420" value="140">':'<button>− 10 %</button><button>+ 10 %</button><button>Richtung ändern</button>')+'<button>Schließen</button>'
 if(lamp)c.querySelector('input').oninput=e=>{r=+e.target.value;draw()}
 else{c.children[0].onclick=()=>{y=Math.max(0,y-10);draw()};c.children[1].onclick=()=>{y=Math.min(100,y+10);draw()};c.children[2].onclick=()=>{axis=axis==='y'?'x':'y';draw()}}
 c.lastChild.onclick=stop;draw()
}
const fontOptions='<option value="">Originalschrift</option><option value="AndikaL">Druckschrift</option><option value="GrundL">Grundschrift</option><option value="PWSAS">Schulausgangsschrift</option>'
function font(v){if(!['','AndikaL','GrundL','PWSAS'].includes(v))return;document.documentElement.style.setProperty('--schule',v);document.documentElement.classList.toggle('st-changed',!!v)}
function selectFont(anchor){
 const open=$('#st-font');if(open){open.remove();return}
 const cur=document.documentElement.style.getPropertyValue('--schule').trim()
 const box=document.createElement('div');box.id='st-font';box.className='st-font2';box.setAttribute('role','dialog');box.setAttribute('aria-label','Schrift für Lesetexte')
 box.innerHTML='<b>Schrift für Lesetexte</b>'+[['','Originalschrift'],['AndikaL','Druckschrift'],['GrundL','Grundschrift'],['PWSAS','Schulausgangsschrift']].map(([v,t])=>`<button type="button" data-v="${v}" aria-pressed="${v===cur}"${v?` style="font-family:${v},sans-serif"`:''}>${t}</button>`).join('')+'<button type="button" class="st-done">Fertig</button>'
 document.body.append(box)
 const r=anchor&&anchor.getBoundingClientRect?anchor.getBoundingClientRect():null,w=box.offsetWidth,h=box.offsetHeight
 box.style.left=Math.max(8,Math.min(r?r.right-w:(innerWidth-w)/2,innerWidth-w-8))+'px'
 box.style.top=Math.max(8,Math.min(r?r.bottom+8:innerHeight*.12,innerHeight-h-8))+'px'
 const close=()=>{box.remove();removeEventListener('pointerdown',out,true);removeEventListener('keydown',key,true)}
 const out=e=>{if(!box.contains(e.target)&&!(anchor&&anchor.contains&&anchor.contains(e.target)))close()}
 const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();close()}}
 addEventListener('pointerdown',out,true);addEventListener('keydown',key,true)
 box.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{font(b.dataset.v);try{localStorage.setItem('st-school',b.dataset.v)}catch{}box.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})
 box.querySelector('.st-done').onclick=close
}
try{font(localStorage.getItem('st-school'))}catch{}
function install(){
 let bar=$('.wz-bar')
 if(bar){
 for(let b of bar.querySelectorAll('button'))if(icons[b.title]&&b.querySelector('svg'))b.querySelector('svg').outerHTML=svg(b.title)
 let ref=bar.querySelector('[title="Rückgängig"]')
 for(let k of ['Vorhang','Taschenlampe','Schrift']){let b=document.createElement('button');b.title=k;b.setAttribute('aria-label',k);b.className='wz-b';b.innerHTML=svg(k);b.onclick=()=>{bar.querySelector('[title="Werkzeuge schließen"]')?.click();k==='Schrift'?selectFont():mask(k==='Taschenlampe')};bar.insertBefore(b,ref)}
 }
 for(let b of document.querySelectorAll('.bPortal'))b.innerHTML=svg('Haus')
 if($('#bRad'))$('#bRad').innerHTML=svg('Radierer')
 if($('#wzIc')&&$('#wzName')){const update=()=>{if($('#wzName').textContent.startsWith('Stift'))$('#wzIc').innerHTML=svg('Stift')};update();new MutationObserver(update).observe($('#wzName'),{childList:true})}

}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',install);else install()
window.stEffects={mask,selectFont,svg}
})();
/* Unterrichtsbilder. Text, Maße und Ereignisse der Aufgaben bleiben erhalten. */
;(()=>{
const art=new Map(),assets=new Map()
function sheet(name,keys,cols=6,rows=cols){
 const file='bild-'+name+'.webp'
 Array.from(keys).forEach((key,i)=>{
  if(key!=='_')art.set(key,{file,cols,rows,x:i%cols,y:Math.floor(i/cols)})
 })
}
sheet('old','🍎🍌🥒🍍🎒✏📕⚽🐒🐭🦔🦆☀🚗🌳🏠',4)
sheet('basis','🦦🐨🐼🦜🐢🐉🐻🐺🦁🐬🦫_🦩___',4)
sheet('wald','🐕🐈🐇🦊🐴🐄🐷🐑🐐🐹🐿🦉🐧🐘🦒🐯🦓🐫🐸🐟🐋🦈🦕🦙🐦🐓🐔🐞🐝🦋🐜🕷🐌🐛🦘🐊')
sheet('fest','🎄⛄🎁🔔👢🍪🕯🎈🍭🧸_🚂🎺🧤🍬🎨🧩🎲🛷⭐✉❄☕🎀📚🔥🌙🚀🌲🥕🥁🍦🧢🧊🎂🌍')
sheet('kinder','🙂😄🙁😢😠😨😴😮😌🤒🥶🤢🤕🤩🤔🤫🥳😁👧👦🧒👶👵👴👍👎👏👋✋👉👂👃👁👄👅🦷')
sheet('essen','🍞🥚🧀🍰🥛🍉🥜🍝🍊🍄🍕🍳🍅🌭🍋🥝🌽🌾🍒🍐🍇🍓🥦🥬🍫🍩🧃🥤🥣🍗_🥨🥖🥞🥫🍱')
sheet('dinge','🌷⛵🚌🚲❤🎩🏝🧥👑💡🥄🌧💍🌹🚢✂👟🐍🛋⏰🌋☁🧙🚕📦⛺⚡⚓🤡🦶🚪🛢🦵👜🛍🔑')
sheet('schule','🏺🏹🦚👖🛁💰🛏👕🏰🖌🪑🧦🏫📖📒🖋🖍📏📄💻🗑🚽🧼🧹🧺💧🔍🏆📣🏁🏖☂🦀🐚🏔🌸')
for(const [k,v] of Object.entries({'🐶':'🐕','🐱':'🐈','🐰':'🐇','🐁':'🐭','🐖':'🐷','🐎':'🐴','🐳':'🐋','😊':'🙂','😀':'🙂','😔':'🙁','🔎':'🔍','📘':'📕','📗':'📕','📓':'📒','🌟':'⭐','☃':'⛄','⛱':'🏖'}))art.set(k,art.get(v))
art.set('🦌',{file:'winterfreunde.webp',x:2,y:0,cols:3,rows:1})
sheet('alltag','🪣🪶🪀🪜👩🥗☎🛸🪱🪓🪞💶📱🪚🪼👗🛞🪮🚒👫🍏🥯🐾🪨💉🧛🌿🐤🤠💐🧘🎉🥓🏦🍲🏘')
sheet('aktiv','🌅🍂⛅⛈🌫💨🌱💬🕊🤝🏊🎵🔨📋🗣🏃🐣📅🙋🚴💃🙆👣💭🎯🔬❓🛒🎮🎧🛴🥅🌊🍵🎹🧚')
sheet('extras','__🏅🧣💺_🍴✊🛡💦🥩🍽👨💇⚖☘🌼🎬⛽🌰🔦📐🎅✈🌪_💛📝😂🥱🤷🧍🚶😬🙏👻')
for(const [k,i] of [['👩‍⚕',0],['👨‍⚕',1],['👩‍🏫',25]])art.set(k,{file:'bild-extras.webp',x:i%6,y:Math.floor(i/6),cols:6,rows:6})
for(const [k,v] of [['🤣','😂'],['❔','❓'],['🗓','📅'],['🧑','🧒']])art.set(k,art.get(v))
sheet('gesten','😌😅🤦🙈🙌🙅🧎🕺👀👇☝✌_🤲__',4)
const elf=n=>({file:'bild-wichtel'+(n>12?2:1)+'.webp',cols:4,rows:3,x:(n-1)%4,y:Math.floor((n-1)%12/4)})
const clean=t=>t.trim().replaceAll('\ufe0f','')
const ns='http://www.w3.org/2000/svg'
function ready(file,fn){
 let asset=assets.get(file)
 if(!asset){
  const image=new Image()
  asset=new Promise(ok=>{image.onload=()=>ok(true);image.onerror=()=>ok(false)})
  assets.set(file,asset);image.src=file
 }
 asset.then(ok=>{if(ok)fn()})
}
function image(file,x,y,w,h){
 const img=document.createElementNS(ns,'image')
 for(const [k,v] of Object.entries({href:file,x,y,width:w,height:h,preserveAspectRatio:'none','pointer-events':'none','aria-hidden':'true'}))img.setAttribute(k,v)
 return img
}
function fly(group){
 if(group.querySelector('.st-kasimir'))return
 ready('kasimir.webp',()=>{
  if(!group.isConnected||group.querySelector('.st-kasimir'))return
  const img=image('kasimir.webp',-114,-77,223,112)
  img.classList.add('st-kasimir')
  group.appendChild(img)
  group.classList.add('st-flight')
 })
}
let serial=0
function vector(el,a){
 if(el.classList.contains('st-painted'))return
 const size=Number(el.getAttribute('font-size')),x=Number(el.getAttribute('x')),y=Number(el.getAttribute('y'))
 if(!size||!el.hasAttribute('x')||!el.hasAttribute('y'))return
 const tile=document.createElementNS(ns,'g'),clip=document.createElementNS(ns,'clipPath'),rect=document.createElementNS(ns,'rect')
 const left=x-size/2,top=y-size*.88
 for(const [k,v] of Object.entries({x:left,y:top,width:size,height:size}))rect.setAttribute(k,v)
 clip.id='st-bild-'+(++serial)
 clip.appendChild(rect)
 const img=image(a.file,left-size*a.x,top-size*a.y,size*a.cols,size*a.rows)
 img.setAttribute('clip-path','url(#'+clip.id+')')
 tile.setAttribute('aria-hidden','true')
 tile.classList.add('st-vector')
 tile.append(clip,img)
 el.after(tile);el.classList.add('st-painted')
}
const advent=!!document.querySelector('#welt #tueren')
const selector='.chip.act b,.fluest,#kInh .sile,#kInh .gross,#kInh .bwl>span,#kInh .sd .se,.emo,.wbild,.memr,.zufig,.bild,.zfig,.bildhilfe,.item .e,.ware .e,.bkarte .emo,.wbprobe .emo,.symname,.bld,.wortbild,.kimg span,.fbk .fb span,.bildz span,.verd .ve,#tueren .innen b,#kTyp,#kInh .kb,#kInh .papier>span,#flieger .wackel,.kfl .wackel'
const ignore='.wz-bar,.wz-fly,.wz-w,header,.malbar,.wz-tab,#druck,textarea,input,[contenteditable="true"],.sticky3,.st-vector'
function paint(el,a){
 const {file,x,y,cols,rows}=a
 if(el.namespaceURI===ns){if(el.matches('.bild text.emo'))vector(el,a);return}
 const px=100*x/(cols-1),py=rows===1?0:100*y/(rows-1)
 el.style.setProperty('--st-img','url("'+file+'") '+px+'% '+py+'% / '+cols*100+'% '+rows*100+'% no-repeat')
 el.classList.add('st-art')
 el.classList.toggle('st-reindeer',file==='winterfreunde.webp')
 el.classList.toggle('st-portrait',file==='bild-extras.webp')
 if(getComputedStyle(el).position==='static')el.classList.add('st-relative')
 // Farbige System-Emojis können trotz transparenter Schriftfarbe sichtbar bleiben.
 // Nur das Zeichen ausblenden, damit Maße, Text und Trefferfläche erhalten bleiben.
 const glyph=document.createElement('st-glyph')
 glyph.append(...el.childNodes)
 el.append(glyph)
}
function reset(el){
 if(el.classList.contains('st-art')){
  el.classList.remove('st-art','st-relative','st-portrait','st-reindeer')
  el.style.removeProperty('--st-img')
 }
 if(el.classList.contains('st-painted')){
  el.classList.remove('st-painted')
  if(el.nextElementSibling?.classList.contains('st-vector'))el.nextElementSibling.remove()
 }
}
function replace(el){
 if(el.closest(ignore))return
 if(el.matches('#flieger .wackel,.kfl .wackel')){fly(el);return}
 // Auch vergrößerte Kopien fertiger Wortkarten nur einmal bebildern.
 if(el.classList.contains('st-art')&&el.childNodes.length===1&&el.firstChild.localName==='st-glyph')return
 reset(el)
 if(el.childElementCount)return
 const orig=el.textContent,key=clean(orig)
 if(!key)return
 let a=art.get(key)
 const step=el.matches('#kInh .bwl>span,.fluest')
 if(step)a=art.get(key.split(/\s+/)[0])
 const door=el.closest('#tueren .tuer')
 if(door)a=elf(Number(door.dataset.n))
 if(advent&&el.id==='kTyp')a=elf(Number(document.getElementById('kNr').textContent))
 if(advent&&key.startsWith('😂'))a=elf(3)
 if(el.matches('.kb')&&!key.startsWith('😂'))return
 const mixed=step||el.id==='kTyp'||(advent&&key.startsWith('😂')&&key.length>2)
 if(mixed&&a){
  const first=orig.match(/^\S+/)?.[0]
  if(!first)return
  ready(a.file,()=>{
   if(!el.isConnected||el.textContent!==orig||el.childElementCount)return
   const icon=document.createElement('i');icon.style.fontStyle='normal';icon.textContent=first
   el.replaceChildren(icon,orig.slice(first.length));paint(icon,a)
  })
 }else if(a){
  ready(a.file,()=>{if(el.isConnected&&el.textContent===orig&&!el.childElementCount)paint(el,a)})
 }else if(el.matches('.emo,.wbild,#kInh .gross')&&/\s/.test(key)&&key.split(/\s+/).every(t=>art.has(t))){
  const wrap=document.createElement('span')
  for(const s of orig.split(/(\s+)/)){
   const a=art.get(clean(s))
   if(!a){wrap.append(s);continue}
   const part=document.createElement('span');part.textContent=s;wrap.append(part)
   ready(a.file,()=>{if(part.isConnected)paint(part,a)})
  }
  el.replaceChildren(wrap)
 }
}
function scan(el){
 if(el.nodeType!==1)return
 if(el.matches(selector))replace(el)
 el.querySelectorAll(selector).forEach(replace)
}
scan(document.body)
new MutationObserver(list=>{
 for(const item of list){
  if(item.type==='characterData'){
   const el=item.target.parentElement
   if(el?.matches(selector))replace(el)
  }else{
   if(item.target.matches?.(selector))replace(item.target)
   for(const node of item.addedNodes)scan(node)
  }
 }
}).observe(document.body,{childList:true,subtree:true,characterData:true})
})()

;(()=>{
const one=s=>document.querySelector(s)
const icons={
'Bedienen (nicht malen)':'<path d="M7 4L34 21l-12 1 6 11-6 3-6-12-9 8Z" fill="#d2e8fa"/>',
Stift:'<path d="M5 35l3-10L26 7l7 7-18 18Z" fill="#f3c568"/><path d="M8 25l7 7-10 3Z" fill="#fff3d4"/><path d="M26 7l4-4q1-1 3 1l4 4q1 1-1 3l-3 3Z" fill="#ed9584"/><path d="M24 10l6 6M7 31l2 2"/>',
Textmarker:'<path d="M8 24L26 5l9 9-18 19Z" fill="#ffe575"/><path d="M10 26l-6 9h7l5-4Z" fill="#f3b04d"/><path d="M20 12l8 8"/>',
Radierer:'<path d="M4 23L21 6q3-3 6 0l8 8q3 3 0 6L20 35H13L4 26Z" fill="#efa596"/><path d="M4 23l8-8 14 14-6 6h-7l-9-9Z" fill="#b5dbdc"/><path d="M24 35H36"/>',
Vorhang:'<rect x="4" y="6" width="32" height="28" rx="4" fill="#d2e7df"/><path d="M4 6h32v14H4ZM12 6v14m8-14v14m8-14v14" fill="#e89885"/><path d="M20 20v9m-3-3 3 3 3-3"/>',
Taschenlampe:'<path d="M20 11L33 2l5 6-9 12" fill="#ffda7c" stroke="none"/><path d="M4 30l12-12 1-6 5-5 11 11-5 5-6 1-12 12Z" fill="#82c7bc"/><path d="M16 18l6 6M10 28l4 4"/>',
Schrift:'<path d="M4 31l9-24 9 24M7 24h12M35 17v14"/><ellipse cx="29" cy="24" rx="6" ry="7" fill="#f2c481"/>',
Haftnotiz:'<path fill="#ffe39b" d="M5 5H35V25L25 35H5Z"/><path fill="#fff" d="M25 35V25H35Z"/><path d="M12 14H27M12 20H22"/>',
Rückgängig:'<path d="M16 10L6 19l10 9M6 19h17q12 0 12 13" stroke-width="4"/>',
'Alles Gemalte löschen':'<path d="M9 10h22l-2 25H11Z" fill="#f9d1c6"/><path d="M5 10h30M15 10V5h10v5M16 16v12M24 16v12"/>',
Lineal:'<path fill="#f5d485" d="M3 27L27 3l10 10-24 24Z"/><path d="M8 22l5 5m0-10 3 3m2-8 5 5m0-10 3 3"/>',
Geodreieck:'<path d="M3 31L20 8l17 23Z" fill="#b8dceb"/><path d="M14 26l6-9 6 9Z" fill="white"/><path d="M11 31v-3m9 3v-4m9 4v-3"/>',
Formen:'<path d="M4 34L13 18l9 16Z" fill="#f7c9bd"/><circle cx="28" cy="13" r="8" fill="#bde0f5"/><path d="M22 24h10l4-4H26ZM22 24v12h10V24M32 36l4-4V20" fill="#fde3a6"/>',
Rechenrahmen:'<rect x="3" y="6" width="34" height="28" rx="3" fill="#fbf4df"/><path d="M3 15h34M3 25h34"/><g fill="#e78970"><circle cx="10" cy="15" r="4"/><circle cx="19" cy="15" r="4"/></g><circle cx="29" cy="25" r="4" fill="#8bbadc"/>',
Timer:'<circle cx="20" cy="20" r="16" fill="#fff5da"/><path d="M20 8a12 12 0 1 1-12 12h12Z" stroke="none" fill="#ed9a65"/><path d="M20 9v11l-6 4"/>',
Stoppuhr:'<circle cx="20" cy="23" r="14" fill="#bee1d7"/><path d="M20 3v6M15 3h10M30 13l4-4M20 23l6-6"/>',
Arbeitsphase:'<circle cx="13" cy="13" r="6" fill="#f9ce8d"/><circle cx="28" cy="14" r="5" fill="#b8dcec"/><path d="M3 33q0-12 10-12t10 12Z" fill="#abd8be"/><path d="M23 23q13-4 14 10H27" fill="#e5b3a7"/>',
'Werkzeuge schließen':'<path d="M10 10l20 20m-20 0L30 10" stroke-width="3.5"/>'
}
const ico=k=>`<svg viewBox="0 0 40 40" fill="none" stroke="#264e4c" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]}</svg>`
function note(){
 const el=document.createElement('div');el.className='sticky3';const count=document.querySelectorAll('.sticky3').length%5
 el.style.left=Math.min(100+count*32,innerWidth/4)+'px';el.style.top=Math.min(98+count*32,innerHeight/4)+'px'
 el.innerHTML='<div><span>⠿ Ziehen</span><button aria-label="Farbe wechseln">◒</button><button aria-label="Notiz schließen">×</button></div><textarea aria-label="Haftnotiz" placeholder="Hier schreiben …"></textarea>'
 document.body.append(el);const bar=el.firstChild;let j=0
 bar.children[1].onclick=()=>el.style.background=['#ffe9a0','#bde8cf','#cce6ff','#ffd0c9'][++j%4]
 bar.lastChild.onclick=()=>el.remove()
 bar.onpointerdown=e=>{if(e.target.closest('button'))return;bar.setPointerCapture(e.pointerId);let x=e.clientX-el.offsetLeft,y=e.clientY-el.offsetTop;bar.onpointermove=v=>{if(!bar.hasPointerCapture(v.pointerId))return;el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,v.clientX-x))+'px';el.style.top=Math.max(0,Math.min(innerHeight-48,v.clientY-y))+'px'}}
 el.addEventListener('keydown',e=>e.stopPropagation());el.lastChild.focus()
}
function setup(){
 const bar=one('.wz-bar');if(!bar)return
 const x=bar.querySelector('[title="Werkzeuge schließen"]')
 const add=document.createElement('button');add.type='button';add.className='wz-b';add.title='Haftnotiz';add.setAttribute('aria-label',add.title);add.onclick=note;bar.insertBefore(add,bar.querySelector('[title="Schrift"]'))
 const fo=document.createElement('button');fo.type='button';fo.className='wz-b';fo.title='Formen';fo.setAttribute('aria-label',fo.title);fo.onclick=()=>window.stFormen&&stFormen.offen(fo);bar.insertBefore(fo,x)
 const area=document.createElement('div');area.className='st-tools'
 for(let b of [...bar.children]){
 if(icons[b.title]){let dot=b.querySelector('.wz-dot');b.innerHTML=ico(b.title);if(dot)b.append(dot)}
 if(b!==x)area.append(b)
 }
 order(area);names(area,bar)
 // Die Lasche öffnet per pointerup. Den anschließenden Touch-Klick auf das Werkzeug darunter vermeiden.
 one(".wz-tab")?.addEventListener("touchstart",e=>e.preventDefault(),{passive:false})
 phaseCards(area.querySelector('[title="Arbeitsphase"]'))
 bar.prepend(area);let tab=one('.wz-tab svg');if(tab)tab.outerHTML=ico('Stift')
}
const GRUPPEN=[['Bedienen (nicht malen)','Stift','Textmarker','Radierer','Haftnotiz','Rückgängig'],['Vorhang','Taschenlampe','Schrift','Rechenrahmen','Lineal','Geodreieck','Formen'],['Timer','Stoppuhr','Arbeitsphase']],LOESCHEN='Alles Gemalte löschen'
// Die eingebetteten Werkzeugleisten bauen die Karte bei jedem Wechsel neu auf.
function phaseCards(button){
 if(!button)return
 const boxes={
  'Einzelarbeit':[0,0,440], 'Partnerarbeit':[441,0,438],
  'Gruppenarbeit':[880,0,458], 'Sitzkreis':[1334,0,440],
  'Alle schauen nach vorn':[0,444,439], 'Aufräumen':[440,444,443],
  'Frühstückspause':[890,444,443], 'Bewegungspause':[1331,444,443]
 }
 function paint(container){
  const card=container.querySelector('.wz-ph'),icon=card?.firstElementChild
  if(!icon||icon.localName!=='svg'||icon.querySelector('image'))return
  const box=boxes[icon.nextElementSibling?.textContent.trim()]
  if(!box)return
  const [x,y,size]=box
  const art=document.createElementNS('http://www.w3.org/2000/svg','svg')
  art.setAttribute('viewBox',[x,y,size,size].join(' '))
  art.setAttribute('aria-hidden','true')
  art.style.cssText='display:block;width:178px;height:178px;margin:0 auto 6px;overflow:hidden;pointer-events:none'
  const image=document.createElementNS(art.namespaceURI,'image')
  image.setAttribute('width','1774')
  image.setAttribute('height','887')
  image.addEventListener('error',()=>art.replaceWith(icon),{once:true})
  image.setAttribute('href','phasen.webp')
  art.appendChild(image)
  icon.replaceWith(art)
 }
 // Der vorhandene Klick-Handler öffnet die Karte vor diesem Listener.
 button.addEventListener('click',()=>{
  const container=one('.wz-karte .wz-ph')?.parentElement
  if(!container)return
  paint(container)
  // Platz neben der geöffneten Leiste lassen, wenn die Tafel breit genug ist.
  const panel=container.closest('.wz-w')
  const rect=panel.getBoundingClientRect()
  const edge=button.closest('.wz-bar').getBoundingClientRect().right+12
  if(rect.left<edge&&edge+rect.width<=innerWidth-8)panel.style.left=(edge-rect.left)+'px'
  container.addEventListener('click',()=>paint(container))
 })
}
function order(area){
 const all=[...area.children],used=new Set(),out=[]
 for(const g of GRUPPEN){
 const items=g.map(t=>all.find(b=>b.title===t&&!used.has(b))).filter(Boolean)
 if(!items.length)continue
 if(out.length){const gap=document.createElement('i');gap.className='st-gap';gap.setAttribute('aria-hidden','true');out.push(gap)}
 for(const b of items){used.add(b);out.push(b)}
 }
 const del=all.find(b=>b.title===LOESCHEN)
 const rest=all.filter(b=>!used.has(b)&&b!==del)
 area.replaceChildren(...out,...rest.filter(b=>!b.classList.contains('wz-sep')),...(del?[del]:[]),...rest.filter(b=>b.classList.contains('wz-sep')))
}
function names(area,bar){
 const tip=document.createElement('div');tip.className='st-tip';tip.hidden=true;document.body.append(tip);let hide=0
 function show(b){
 const r=b.getBoundingClientRect(),br=bar.getBoundingClientRect()
 tip.textContent=(b.title||b.getAttribute('aria-label')||'').replace(' (nicht malen)','');tip.hidden=false
 const w=tip.offsetWidth;tip.style.left=(br.right+10+w>innerWidth?br.left-10-w:br.right+10)+'px';tip.style.top=(r.top+r.height/2)+'px'
 clearTimeout(hide);hide=setTimeout(()=>tip.hidden=true,1800)
 }
 for(const b of area.querySelectorAll('button')){
 let t=0,long=false
 b.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;long=false;clearTimeout(t);t=setTimeout(()=>{long=true;show(b)},450)})
 for(const ev of ['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>clearTimeout(t))
 b.addEventListener('click',e=>{if(long){long=false;e.preventDefault();e.stopImmediatePropagation()}},true)
 b.addEventListener('contextmenu',e=>e.preventDefault())
 }
}
{const css=document.createElement('style');css.id='st-bedienung';css.textContent=`
.st-tools{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
.st-tools .st-gap{grid-column:1/-1;height:3px;margin:3px 5px;border-radius:2px;background:#d6e4dc}
.st-tools .wz-b[title="Alles Gemalte löschen"]{background:#fcebe6}
.st-tip{position:fixed;z-index:2147483000;transform:translateY(-50%);background:#24463f;color:#fff;font:700 18px 'Trebuchet MS',Arial,sans-serif;padding:10px 15px;border-radius:12px;box-shadow:0 4px 14px #0003;pointer-events:none;white-space:nowrap}
#st-font.st-font2{position:fixed;right:auto;bottom:auto;display:grid;gap:8px;width:min(360px,92vw);padding:14px;font:700 17px 'Trebuchet MS',Arial,sans-serif;color:#1f493f;background:#fffefa;border:1px solid #bfd7ca;border-radius:16px;box-shadow:0 12px 36px #12302740;z-index:2147482999}
#st-font.st-font2 [data-v]{min-height:58px;padding:8px 14px;text-align:left;font-size:24px;font-weight:normal;color:#1f493f;background:#fff;border:2px solid #e3ebe6;border-radius:12px;cursor:pointer}
#st-font.st-font2 [data-v][aria-pressed=true]{border-color:#42806a;background:#e4f4ed}
#st-font.st-font2 .st-done{min-height:52px;font-size:19px;font-weight:bold;color:#fff;background:#2f6f5c;border:none;border-radius:12px;cursor:pointer}
`;document.head.append(css)}
if(document.readyState==='loading')addEventListener('DOMContentLoaded',setup);else setup()
/* Startseite (Dokumentenkamera) lädt die Werkzeugleiste erst später nach – dann hier noch einmal einrichten */
window.stSetup=()=>{if(!document.querySelector('.st-tools'))setup()}
window.magnetize=function(row,pool,drop){
 let active=null
 function mark(e){
 if(!active)return
 const {x,y,el}=active
 if(!active.ghost&&Math.hypot(e.clientX-x,e.clientY-y)<6)return
 if(!active.ghost){const r=el.getBoundingClientRect(),g=document.createElement('div');g.className='drag3';g.textContent=el.textContent;g.style.fontSize=Math.min(40,r.height*.55)+'px';document.body.append(g);active.ghost=g}
 const g=active.ghost;g.style.left=e.clientX+'px';g.style.top=e.clientY+'px'
 }
 function finish(e){
 if(!active)return;const {el,ghost}=active;active=null
 if(!ghost)return;ghost.remove()
 const kill=ev=>{if(!ev.isTrusted)return;ev.preventDefault();ev.stopImmediatePropagation()};document.addEventListener('click',kill,true);setTimeout(()=>document.removeEventListener('click',kill,true),280)
 if(e.type==='pointercancel')return
 const target=document.elementFromPoint(e.clientX,e.clientY)
 if(!target)return
 if(!pool){target.closest('.korb')?.click();return}
 if(pool.contains(target)){drop(+el.dataset.i,-1);return}
 if(!row.contains(target))return
 const ls=[...row.querySelectorAll('.karte')].filter(k=>k!==el)
 const pos=ls.findIndex(k=>{const r=k.getBoundingClientRect();return e.clientY<r.top||e.clientY<=r.bottom&&e.clientX<r.left+r.width/2})
 drop(+el.dataset.i,pos<0?ls.length:pos)
 }
 for(let zone of [row,pool].filter(Boolean)){
 zone.classList.add('mag3')
 zone.onpointerdown=e=>{let el=pool?e.target.closest('.karte'):row;if(!el||active||e.button!==0)return;active={x:e.clientX,y:e.clientY,el};el.setPointerCapture(e.pointerId)}
 zone.onpointermove=mark;zone.onpointerup=zone.onpointercancel=finish
 }
}
})();

/* ===== Formen auf der Tafel (Wunsch 16.12.): Flächen und Körper einfügen, verschieben, vergrößern, drehen, färben =====
   Formen liegen unter der Malschicht: Im Modus „Bedienen“ verschiebt man sie, mit dem Stift malt man darüber. */
;(()=>{
const NS='http://www.w3.org/2000/svg',Z=2147481990
const FARBEN=[['blau','#2c6fbf'],['rot','#d93a2f'],['grün','#2f8a5f'],['gelb','#e0a21b'],['lila','#7b4fc4'],['schwarz','#22252a']]
let farbe=FARBEN[0][1],voll=true,sel=null,nr=0,wahl=null
const L=(d,dash)=>`<path d="${d}" fill="none" stroke="var(--fc)" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"${dash?' stroke-dasharray="7 6"':''}/>`
const F=(d,o)=>`<path d="${d}" fill="var(--fc)" fill-opacity="${o}" stroke="none" class="stf-fill"/>`
const P=pts=>'M'+pts.map(p=>p.join(' ')).join('L')+'Z'
const sechs=[...Array(6).keys()].map(k=>[50+46*Math.cos(Math.PI/3*k-Math.PI/2),50+46*Math.sin(Math.PI/3*k-Math.PI/2)].map(v=>+v.toFixed(1)))
const ELL=(cx,cy,rx,ry)=>`M${cx-rx} ${cy}a${rx} ${ry} 0 1 0 ${2*rx} 0a${rx} ${ry} 0 1 0 ${-2*rx} 0Z`
const FORMEN={
 Kreis:{w:220,h:220,fest:1,svg:()=>F(ELL(50,50,46,46),.35)+L(ELL(50,50,46,46))},
 Quadrat:{w:220,h:220,fest:1,svg:()=>F('M4 4H96V96H4Z',.35)+L('M4 4H96V96H4Z')},
 Rechteck:{w:320,h:190,svg:()=>F('M4 4H96V96H4Z',.35)+L('M4 4H96V96H4Z')},
 Dreieck:{w:240,h:210,svg:()=>F('M50 4L96 96H4Z',.35)+L('M50 4L96 96H4Z')},
 'Rechtwinkliges Dreieck':{w:240,h:210,svg:()=>F('M4 4V96H96Z',.35)+L('M4 4V96H96Z')+L('M4 82H18V96',false)},
 Raute:{w:200,h:260,svg:()=>F('M50 3L97 50 50 97 3 50Z',.35)+L('M50 3L97 50 50 97 3 50Z')},
 Sechseck:{w:230,h:230,fest:1,svg:()=>F(P(sechs),.35)+L(P(sechs))},
 'Würfel':{w:230,h:230,koerper:1,fest:1,svg:()=>F('M6 36H64V94H6Z',.42)+F('M6 36L36 6H94L64 36Z',.22)+F('M64 36L94 6V64L64 94Z',.32)
   +L('M36 6V64M36 64H94M36 64L6 94',true)+L('M6 36H64V94H6ZM6 36L36 6H94L64 36M94 6V64L64 94')},
 Quader:{w:330,h:220,koerper:1,svg:()=>F('M6 36H70V94H6Z',.42)+F('M6 36L30 6H94L70 36Z',.22)+F('M70 36L94 6V64L70 94Z',.32)
   +L('M30 6V64M30 64H94M30 64L6 94',true)+L('M6 36H70V94H6ZM6 36L30 6H94L70 36M94 6V64L70 94')},
 Kugel:{w:230,h:230,koerper:1,fest:1,svg:(id)=>`<defs><radialGradient id="${id}" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".55" stop-color="var(--fc)" stop-opacity=".35"/><stop offset="1" stop-color="var(--fc)" stop-opacity=".6"/></radialGradient></defs>`
   +`<circle cx="50" cy="50" r="46" fill="url(#${id})" class="stf-fill"/>`+L('M4 50A46 12 0 0 1 96 50',true)+L('M4 50A46 12 0 0 0 96 50')+L(ELL(50,50,46,46))},
 Zylinder:{w:200,h:250,koerper:1,svg:()=>F('M8 16V84A42 12 0 0 0 92 84V16Z',.35)+F(ELL(50,16,42,12),.18)
   +L('M8 84A42 12 0 0 1 92 84',true)+L('M8 16V84A42 12 0 0 0 92 84V16')+L(ELL(50,16,42,12))},
 Kegel:{w:210,h:250,koerper:1,svg:()=>F('M50 5L8 84A42 12 0 0 0 92 84Z',.38)
   +L('M8 84A42 12 0 0 1 92 84',true)+L('M8 84L50 5 92 84A42 12 0 0 1 8 84')},
 /* Heft (18.12.): Karofeld und Grundschul-Lineatur – beim Ziehen kommen Kästchen/Zeilen dazu, sie werden nicht verzerrt */
 Karofeld:{w:576,h:384,heft:'karo',svg:()=>`<rect x="4" y="4" width="92" height="92" fill="#fff" stroke="#9cb9d3" stroke-width="2"/>`+[20,36,52,68,84].map(v=>`<path d="M${v} 4V96M4 ${v}H96" stroke="#9cb9d3" stroke-width="1.6"/>`).join('')},
 Lineatur:{w:640,h:330,heft:'linie',svg:()=>`<rect x="4" y="4" width="92" height="92" fill="#fff" stroke="#c9d6e2" stroke-width="1.5"/>`+[10,58].map(y=>`<rect x="4" y="${y+10}" width="92" height="10" fill="#e3f1e7"/><path d="M4 ${y}H96M4 ${y+10}H96M4 ${y+30}H96" stroke="#7fa7c9" stroke-width="1.6"/><path d="M4 ${y+20}H96" stroke="#3f6f99" stroke-width="2.6"/>`).join('')},
 Pyramide:{w:240,h:240,koerper:1,svg:()=>F('M50 6L6 92H66Z',.4)+F('M50 6L66 92 94 66Z',.28)
   +L('M50 6L34 66M34 66L6 92M34 66H94',true)+L('M6 92H66L94 66M50 6L6 92M50 6L66 92M50 6L94 66')}
}
const ICO={Formen:'<path d="M4 34L13 18l9 16Z" fill="#f7c9bd"/><circle cx="28" cy="13" r="8" fill="#bde0f5"/><path d="M22 24h10l4-4H26ZM22 24v12h10V24M32 36l4-4V20" fill="#fde3a6"/>'}
const css=`
.stf{position:fixed;left:0;top:0;z-index:${Z};touch-action:none;cursor:grab;transform-origin:50% 50%}
.stf svg{width:100%;height:100%;display:block;overflow:visible;pointer-events:none}
.stf.umriss .stf-fill{display:none}
.stf.heft{cursor:grab}.stf .stf-heft{position:absolute;inset:0;border:2px solid #8fb0cd;border-radius:4px;box-shadow:0 2px 10px #0001}
.stf .stf-heft.rand::after{content:'';position:absolute;top:0;bottom:0;right:calc(var(--rg) * 2);width:2.5px;background:#d9534a}
.stf-bar button.an{background:#ffe7a3}
.stf.sel{outline:3px dashed #4b8fd6;outline-offset:8px}
.stf i{position:absolute;width:34px;height:34px;border-radius:50%;background:#fff;border:3px solid #4b8fd6;display:none;touch-action:none}
.stf.sel i{display:block}
.stf .stf-gr{right:-27px;bottom:-27px;cursor:nwse-resize}
.stf .stf-dr{left:50%;top:-58px;margin-left:-17px;cursor:grab}
.stf .stf-dr::after{content:'⟳';position:absolute;inset:0;display:grid;place-items:center;font:700 20px Arial;color:#4b8fd6}
.stf .stf-dr::before{content:'';position:absolute;left:14px;top:31px;width:3px;height:18px;background:#4b8fd6}
.stf-bar{position:fixed;z-index:${Z+3};display:flex;gap:6px;align-items:center;background:#fff;border-radius:16px;box-shadow:0 6px 22px #0003;padding:6px 8px}
.stf-bar button,.stf-wahl button{border-bottom:0!important;text-decoration:none;font:inherit;border:0;background:#f4f1ea;border-radius:12px;min-width:46px;height:46px;cursor:pointer;font-size:20px;touch-action:manipulation}
.stf-bar .fb,.stf-wahl .fb{min-width:38px;width:38px;height:38px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #0002}
.stf-bar .fb.an,.stf-wahl .fb.an{box-shadow:0 0 0 3px #22252a}
.stf-wahl{position:fixed;z-index:${Z+999};background:#fffefa;border:1px solid #d8d2c4;border-radius:18px;box-shadow:0 12px 36px #12302740;padding:12px 14px;width:min(560px,94vw);max-height:92vh;overflow:auto;font:600 16px 'Trebuchet MS',Arial,sans-serif;color:#22252a}
.stf-wahl h3{margin:4px 2px 6px;font-size:17px}
.stf-wahl .stf-rei{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:8px}
.stf-wahl .stf-rei button{height:auto;display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;background:#fff;border:2px solid #e8e2d6}
.stf-wahl .stf-rei svg{width:64px;height:54px}
.stf-wahl .stf-rei span{font-size:14px;line-height:1.1}
.stf-wahl .stf-zeile{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}
.stf-wahl .stf-zeile .an{background:#ffe7a3}
.stf-wahl .stf-zu{margin-left:auto}`
const st=document.createElement('style');st.textContent=css;document.head.append(st)
const kleinSvg=(k,c)=>`<svg viewBox="-4 -4 108 108" preserveAspectRatio="xMidYMid meet" style="--fc:${c}">${FORMEN[k].svg('stfk'+k.replace(/\W/g,''))}</svg>`
/* Heft-Felder: Muster als Hintergrund in echter Pixelgröße (data-s = Kästchen-/Bandgröße, data-p = w weiß / t durchsichtig, data-r = roter Rand) */
function heftStil(el){const k=FORMEN[el.dataset.k];if(!k||!k.heft)return;const d=el.querySelector('.stf-heft'),g=+el.dataset.s||48,weiss=el.dataset.p!=='t',L1='#8fb0cd',L2='#3f6f99'
 let bg
 if(k.heft==='karo')bg=`linear-gradient(${L1} 1.5px,transparent 1.5px) 0 0/${g}px ${g}px,linear-gradient(90deg,${L1} 1.5px,transparent 1.5px) 0 0/${g}px ${g}px`
 else{const b=Math.round(g*.62),r=3*b+Math.round(b*.8);bg=`repeating-linear-gradient(to bottom,${L1} 0 2px,transparent 2px ${b}px,${L1} ${b}px ${b+2}px,#e3f1e7 ${b+2}px ${2*b}px,${L2} ${2*b}px ${2*b+3}px,transparent ${2*b+3}px ${3*b}px,${L1} ${3*b}px ${3*b+2}px,transparent ${3*b+2}px ${r}px) 0 ${Math.round(b*.5)}px/100% ${r}px`}
 d.style.background=bg+(weiss?',#fff':'');d.classList.toggle('rand',el.dataset.r==='1');d.style.setProperty('--rg',g+'px')}
function bedienen(){const b=document.querySelector('.wz-bar [title="Bedienen (nicht malen)"]');if(b&&b.getAttribute('aria-pressed')!=='true')b.click()}
function lage(el){return {x:+el.dataset.x,y:+el.dataset.y,w:+el.dataset.w,h:+el.dataset.h,a:+el.dataset.a}}
function setz(el,o){Object.assign(el.dataset,{x:o.x,y:o.y,w:o.w,h:o.h,a:o.a});el.style.width=o.w+'px';el.style.height=o.h+'px';el.style.transform=`translate(${o.x}px,${o.y}px) rotate(${o.a}deg)`;if(el===sel)leiste()}
let bar=null
function leiste(){
 if(!sel){bar&&bar.remove();bar=null;return}
 if(!bar){bar=document.createElement('div');bar.className='stf-bar';document.body.append(bar)}
 if(sel.classList.contains('heft')){const kar=FORMEN[sel.dataset.k].heft==='karo'
  bar.innerHTML=`<button data-h="-" title="Kästchen kleiner">${kar?'▦':'☰'} −</button><button data-h="+" title="Kästchen größer">${kar?'▦':'☰'} +</button><button data-h="p" title="Papier weiß oder durchsichtig">${sel.dataset.p==='t'?'◻︎ durchsichtig':'⬜ weiß'}</button>${kar?`<button data-h="r" title="Roter Rand" class="${sel.dataset.r==='1'?'an':''}">▕ Rand</button>`:''}<button data-t="kopie" title="Kopieren">⧉</button><button data-t="weg" title="Löschen">🗑</button>`
  bar.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();if(!sel)return;const h=b.dataset.h
   if(h==='-'||h==='+'){const z=[32,40,48,56,64,80],i=z.indexOf(+sel.dataset.s);sel.dataset.s=z[Math.max(0,Math.min(z.length-1,(i<0?2:i)+(h==='+'?1:-1)))]}
   else if(h==='p')sel.dataset.p=sel.dataset.p==='t'?'w':'t'
   else if(h==='r')sel.dataset.r=sel.dataset.r==='1'?'0':'1'
   else if(b.dataset.t==='kopie'){const o=lage(sel),alt=sel;const n=neu(alt.dataset.k,{...o,x:o.x+30,y:o.y+30},'',true);Object.assign(n.dataset,{s:alt.dataset.s,p:alt.dataset.p,r:alt.dataset.r||'0'});heftStil(n)}
   else if(b.dataset.t==='weg'){const x=sel;waehle(null);x.remove()}
   if(sel)heftStil(sel);leiste()})
 }else{
 bar.innerHTML=FARBEN.map(([n,c])=>`<button class="fb${sel.style.getPropertyValue('--fc')===c?' an':''}" style="background:${c}" title="${n}" data-c="${c}"></button>`).join('')
  +`<button data-t="voll" title="gefüllt oder nur Umriss">${sel.classList.contains('umriss')?'◻︎':'◼︎'}</button><button data-t="kopie" title="Kopieren">⧉</button><button data-t="weg" title="Löschen">🗑</button>`
 bar.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();if(!sel)return
  if(b.dataset.c){sel.style.setProperty('--fc',b.dataset.c);farbe=b.dataset.c}
  else if(b.dataset.t==='voll'){sel.classList.toggle('umriss');voll=!sel.classList.contains('umriss')}
  else if(b.dataset.t==='kopie'){const o=lage(sel);neu(sel.dataset.k,{...o,x:o.x+30,y:o.y+30},sel.style.getPropertyValue('--fc'),!sel.classList.contains('umriss'))}
  else if(b.dataset.t==='weg'){const s=sel;waehle(null);s.remove()}
  leiste()})
 }
 if(!sel)return
 const r=sel.getBoundingClientRect(),bw=bar.offsetWidth,bh=bar.offsetHeight
 let x=Math.max(6,Math.min(innerWidth-bw-6,r.left+r.width/2-bw/2)),y=r.top-bh-76;if(y<6)y=Math.min(innerHeight-bh-6,r.bottom+20)
 bar.style.left=x+'px';bar.style.top=y+'px'
}
function waehle(el){if(sel)sel.classList.remove('sel');sel=el;if(el)el.classList.add('sel');leiste()}
function neu(k,o,c,v){
 const f=FORMEN[k];if(!f)return
 const el=document.createElement('div');el.className='stf'+(v?'':' umriss');el.dataset.k=k;el.title=k;el.style.setProperty('--fc',c)
 el.innerHTML=(f.heft?`<div class="stf-heft"></div>`:`<svg viewBox="0 0 100 100" preserveAspectRatio="none">${f.svg('stfg'+(++nr))}</svg>`)+`<i class="stf-gr" title="Größe ändern"></i><i class="stf-dr" title="Drehen"></i>`
 if(f.heft){el.classList.add('heft');el.classList.remove('umriss');if(!el.dataset.s)el.dataset.s=48;if(!el.dataset.p)el.dataset.p='w'}
 document.body.append(el)
 if(!o){const n=document.querySelectorAll('.stf').length%6;o={w:f.w,h:f.h,x:Math.round(innerWidth/2-f.w/2+n*28),y:Math.round(innerHeight/2-f.h/2+n*28-40),a:0}}
 setz(el,o);heftStil(el);greif(el);waehle(el);return el
}
function greif(el){
 el.addEventListener('pointerdown',e=>{
  if(e.button>0)return;e.stopPropagation();e.preventDefault();waehle(el);el.setPointerCapture(e.pointerId)
  const o=lage(el),art=e.target.classList.contains('stf-gr')?'gr':e.target.classList.contains('stf-dr')?'dr':'zieh'
  const mx=o.x+o.w/2,my=o.y+o.h/2,sx=e.clientX,sy=e.clientY,rad=o.a*Math.PI/180
  /* 19.12.: Was auf dem Feld geschrieben ist, wandert beim Verschieben mit */
  const mit=art==='zieh'&&window.Werkzeuge&&Werkzeuge.mitnehmen?Werkzeuge.mitnehmen(el.getBoundingClientRect()):null
  const mv=v=>{const dx=v.clientX-sx,dy=v.clientY-sy
   if(art==='zieh'){setz(el,{...o,x:Math.round(o.x+dx),y:Math.round(o.y+dy)});if(mit)mit(Math.round(dx),Math.round(dy))}
   else if(art==='gr'){const lx=dx*Math.cos(rad)+dy*Math.sin(rad),ly=-dx*Math.sin(rad)+dy*Math.cos(rad)
    let w,h
    if(v.shiftKey||FORMEN[el.dataset.k].fest){/* Seitenverhältnis fest: Ecke läuft auf der Diagonalen genau unter dem Zeiger mit */
     const s=Math.max(60/Math.min(o.w,o.h),((o.w+lx)*o.w+(o.h+ly)*o.h)/(o.w*o.w+o.h*o.h));w=o.w*s;h=o.h*s}
    else{w=Math.max(60,o.w+lx);h=Math.max(60,o.h+ly)}
    /* gegenüberliegende Ecke bleibt stehen (Drehung um die Mitte) */
    const dw=w-o.w,dh=h-o.h,ncx=o.x+dw/2*Math.cos(rad)-dh/2*Math.sin(rad)-dw/2,ncy=o.y+dw/2*Math.sin(rad)+dh/2*Math.cos(rad)-dh/2
    setz(el,{...o,w:Math.round(w),h:Math.round(h),x:Math.round(ncx),y:Math.round(ncy)})}
   else{let a=Math.atan2(v.clientY-my,v.clientX-mx)*180/Math.PI+90;const r15=Math.round(a/15)*15;if(Math.abs(a-r15)<4)a=r15;setz(el,{...o,a:Math.round(a)%360})}}
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up)}
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)
 })
}
document.addEventListener('pointerdown',e=>{if(sel&&!e.target.closest('.stf,.stf-bar,.stf-wahl'))waehle(null)},true)
document.addEventListener('keydown',e=>{if(!sel||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))return
 if(e.key==='Delete'||e.key==='Backspace'){const s=sel;waehle(null);s.remove();e.preventDefault()}
 else if(e.key==='Escape')waehle(null)})
function offen(anker){
 if(wahl){wahl.remove();wahl=null;return}
 wahl=document.createElement('div');wahl.className='stf-wahl';wahl.setAttribute('role','dialog');wahl.setAttribute('aria-label','Formen einfügen')
 const knopf=k=>`<button data-k="${k}" title="${k}">${kleinSvg(k,farbe)}<span>${k}</span></button>`
 const malen=()=>{wahl.innerHTML=`<h3>Flächen</h3><div class="stf-rei">${Object.keys(FORMEN).filter(k=>!FORMEN[k].koerper&&!FORMEN[k].heft).map(knopf).join('')}</div>
  <h3 style="margin-top:12px">Körper</h3><div class="stf-rei">${Object.keys(FORMEN).filter(k=>FORMEN[k].koerper).map(knopf).join('')}</div>
  <h3 style="margin-top:12px">Heft: Karos und Linien</h3><div class="stf-rei">${Object.keys(FORMEN).filter(k=>FORMEN[k].heft).map(knopf).join('')}</div>
  <div class="stf-zeile">${FARBEN.map(([n,c])=>`<button class="fb${c===farbe?' an':''}" style="background:${c}" title="${n}" data-c="${c}"></button>`).join('')}
   <button data-v="1" class="${voll?'an':''}">◼︎ gefüllt</button><button data-v="0" class="${voll?'':'an'}">◻︎ Umriss</button></div>
  <div class="stf-zeile"><button data-t="alle">Alle Formen entfernen</button><button class="stf-zu" data-t="zu">Fertig</button></div>`
  wahl.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation()
   if(b.dataset.k){bedienen();neu(b.dataset.k,null,farbe,voll);wahl.remove();wahl=null;return}
   if(b.dataset.c){farbe=b.dataset.c}else if(b.dataset.v){voll=b.dataset.v==='1'}
   else if(b.dataset.t==='alle'){waehle(null);document.querySelectorAll('.stf').forEach(x=>x.remove())}
   else if(b.dataset.t==='zu'){wahl.remove();wahl=null;return}
   malen()})}
 malen();document.body.append(wahl)
 const r=anker?anker.getBoundingClientRect():{right:80,top:80,height:0},br=anker&&anker.closest('.wz-bar')?anker.closest('.wz-bar').getBoundingClientRect().right:r.right,w=wahl.offsetWidth,h=wahl.offsetHeight
 wahl.style.left=Math.min(innerWidth-w-8,br+12)+'px';wahl.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top+r.height/2-h/2))+'px'
}
addEventListener('pointerdown',e=>{if(wahl&&!e.target.closest('.stf-wahl,[title="Formen"]')){wahl.remove();wahl=null}},true)
window.stFormen={offen,neu,ICO,FORMEN}
})();

/* Musik im Timer (20.12.2026): eigene Datei, wird hier nachgeladen */
(()=>{try{if(window.stMusik||document.getElementById('st-musik-js'))return;const s=document.createElement('script');s.id='st-musik-js';s.src='musik.js';s.async=true;document.head.appendChild(s);}catch(e){}})();

/* ===== Werkzeug-Fenster frei vergrößern (Wunsch 20.12.2026) =====
   Timer, Stoppuhr, Arbeitsphase und Rechenrahmen bekommen unten rechts eine Ecke zum Ziehen – wie bei den Formen.
   Die Größe wird pro Werkzeug im Browser gemerkt. Der Knopf ⤢ bleibt. Lineal und Geodreieck bleiben unverändert. */
;(()=>{try{
const KEY='st-wzgroesse',MIN=.6;let G={};try{G=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
const st=document.createElement('style');st.id='st-wzgr-css';st.textContent=`.wz-karte>.wz-ecke{position:absolute;right:-9px;bottom:-9px;width:26px;height:26px;border-radius:50%;background:#fff;border:2.5px solid #4b8fd6;cursor:nwse-resize;touch-action:none;box-shadow:0 1px 5px #0003;transform-origin:50% 50%;z-index:2}
.wz-karte>.wz-ecke::after{content:'';position:absolute;left:5px;top:5px;width:8px;height:8px;border-right:2.5px solid #4b8fd6;border-bottom:2.5px solid #4b8fd6;border-radius:0 0 2px 0}
.wz-karte>.wz-ecke::before{content:'';position:absolute;inset:-10px;border-radius:50%}
.wz-karte.wz-gross-zieh{transition:none!important;animation:none!important}
/* Der alte Umriss beim Verkleinern war der Schatten des unsichtbaren Gehäuses (.wz-w, aus plus.css). Es behält seine alte Größe – der Schatten gehört nur an das Fenster selbst. */
.wz-w.wz-ebene{box-shadow:none!important;background:none!important}
.wz-fertig .wz-karte{animation-name:wzWackGr}@keyframes wzWackGr{25%{rotate:-2deg}75%{rotate:2deg}}
@media print{.wz-ecke{display:none!important}}`;document.head.appendChild(st);
const skala=k=>{const m=(k.style.transform||'').match(/scale\(([\d.]+)\)/);return m?+m[1]:1};
const name=k=>{const b=k.querySelector('.wz-kopf b');return b?b.textContent.trim():''};
/* Fenster in den Bildschirm schieben – über das normale Verschieben der Leiste, damit sie die neue Lage kennt */
const schiebe=(k,dx,dy)=>{if(!dx&&!dy)return;const r=k.getBoundingClientRect(),x=r.left+20,y=r.top+20,o={bubbles:true,button:0,pointerId:777,isPrimary:true};
  const ev=(t,cx,cy)=>k.dispatchEvent(new PointerEvent(t,{...o,clientX:cx,clientY:cy}));
  ev('pointerdown',x,y);ev('pointermove',x+dx,y+dy);ev('pointerup',x+dx,y+dy)};
const einpassen=k=>{const a=k.getBoundingClientRect(),ec=k.querySelector(':scope>.wz-ecke'),c=ec?ec.getBoundingClientRect():a,r={left:a.left,top:a.top,right:Math.max(a.right,c.right),bottom:Math.max(a.bottom,c.bottom)};let dx=0,dy=0;
  if(r.right>innerWidth-6)dx=innerWidth-6-r.right;if(r.left+dx<6)dx=6-r.left;
  if(r.bottom>innerHeight-6)dy=innerHeight-6-r.bottom;if(r.top+dy<0)dy=-r.top;schiebe(k,dx,dy)};
/* Nach dem Verkleinern ließen manche Browser den alten Umriss stehen: Fenster einmal neu zeichnen lassen */
const auffrischen=k=>{const w=k.parentNode;if(!w)return;requestAnimationFrame(()=>{w.style.display='none';void w.offsetHeight;w.style.display=''})};
const setze=(k,s)=>{k.style.transform=`scale(${s})`;const e=k.querySelector(':scope>.wz-ecke');if(e)e.style.transform=`scale(${1/s})`};
function ausruesten(k){if(k.__gr)return;k.__gr=1;if(k.parentNode)k.parentNode.classList.add('wz-ebene');const e=document.createElement('i');e.className='wz-ecke';e.setAttribute('data-nz','1');e.title='Größe ändern: Ecke ziehen';e.setAttribute('aria-hidden','true');k.appendChild(e);
  const n=name(k);if(n&&G[n]&&G[n]!==1){setze(k,G[n]);requestAnimationFrame(()=>einpassen(k))}else setze(k,skala(k));
  /* ⤢ ändert die Größe auch: Ecke mitskalieren und Größe merken */
  new MutationObserver(()=>{const s=skala(k),ec=k.querySelector(':scope>.wz-ecke');if(ec)ec.style.transform=`scale(${1/s})`;if(!k.classList.contains('wz-gross-zieh')){auffrischen(k);if(n){G[n]=s;try{localStorage.setItem(KEY,JSON.stringify(G))}catch(x){}}}}).observe(k,{attributes:true,attributeFilter:['style']});
  e.addEventListener('pointerdown',ev=>{if(ev.button&&ev.button>0)return;ev.preventDefault();ev.stopPropagation();
    const s0=skala(k),r=k.getBoundingClientRect(),W=r.width/s0,H=r.height/s0,sx=ev.clientX,sy=ev.clientY,max=Math.min(4,(innerWidth-12)/W,(innerHeight-12)/H);
    try{e.setPointerCapture(ev.pointerId)}catch(x){}k.classList.add('wz-gross-zieh');
    const mv=m=>{const d=((m.clientX-sx)/W+(m.clientY-sy)/H)/2;setze(k,+Math.max(MIN,Math.min(max,s0+d)).toFixed(3));einpassen(k)};
    const up=()=>{e.removeEventListener('pointermove',mv);e.removeEventListener('pointerup',up);e.removeEventListener('pointercancel',up);k.classList.remove('wz-gross-zieh');auffrischen(k);
      if(n){G[n]=skala(k);try{localStorage.setItem(KEY,JSON.stringify(G))}catch(x){}}};
    e.addEventListener('pointermove',mv);e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)});}
const suche=()=>document.querySelectorAll('.wz-w>.wz-karte').forEach(ausruesten);
new MutationObserver(suche).observe(document.body,{childList:true});suche();
}catch(e){}})();
