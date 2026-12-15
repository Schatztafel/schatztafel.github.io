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
const GRUPPEN=[['Bedienen (nicht malen)','Stift','Textmarker','Radierer','Haftnotiz','Rückgängig'],['Vorhang','Taschenlampe','Schrift','Rechenrahmen','Lineal','Geodreieck'],['Timer','Stoppuhr','Arbeitsphase']],LOESCHEN='Alles Gemalte löschen'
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
