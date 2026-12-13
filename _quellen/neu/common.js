const $=id=>document.getElementById(id);
const rnd=n=>Math.floor(Math.random()*n),pick=a=>a[rnd(a.length)];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const take=(a,n)=>shuffle(a).slice(0,n);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const STAGE=$('stage');
/* Zeilen, die zu breit werden (z. B. bei größerer Systemschrift auf der Tafel), verkleinern statt abschneiden */
function passeZeilen(){document.querySelectorAll('.hbar,.uebk,.uebkopf,.unten,.ukopf,.knz').forEach(h=>{const kids=[...h.children];kids.forEach(c=>c.style.zoom='');let z=1;
  for(let i=0;i<14&&h.scrollWidth>h.clientWidth+1;i++){z*=.95;kids.forEach(c=>c.style.zoom=z);}});}
let PZ=0;new MutationObserver(()=>{cancelAnimationFrame(PZ);PZ=requestAnimationFrame(passeZeilen);}).observe(STAGE,{childList:true,subtree:true});
const fit=()=>{const s=Math.min(innerWidth/1600,innerHeight/900);STAGE.style.transform=`scale(${s})`;};
addEventListener('resize',()=>{fit();passeZeilen();});fit();document.fonts&&document.fonts.ready.then(()=>{fit();passeZeilen();});
$('bFull')&&($('bFull').onclick=()=>{try{const d=document;if(!d.fullscreenElement)d.documentElement.requestFullscreen().catch(()=>{});else d.exitFullscreen().catch(()=>{});}catch(e){}});
const store=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
/* Zeichenfläche: Canvas über einem Element */
function Zeichenflaeche(host){const c=document.createElement('canvas');c.className='mal';host.appendChild(c);const ctx=c.getContext('2d');let farbe='#1f5fbf',dicke=9;const F=new Map();/* je Finger eine eigene Linie */
  const groesse=()=>{const w=host.clientWidth,h=host.clientHeight;if(c.width!==w*2||c.height!==h*2){const img=c.width?ctx.getImageData(0,0,c.width,c.height):null;c.width=w*2;c.height=h*2;if(img)ctx.putImageData(img,0,0);}};
  const pos=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height];};
  c.addEventListener('pointerdown',e=>{groesse();const p=pos(e);F.set(e.pointerId,p);try{c.setPointerCapture(e.pointerId);}catch(x){}ctx.beginPath();ctx.arc(p[0],p[1],dicke,0,7);ctx.fillStyle=farbe;ctx.fill();});
  c.addEventListener('pointermove',e=>{const a=F.get(e.pointerId);if(!a)return;const p=pos(e);ctx.strokeStyle=farbe;ctx.lineWidth=dicke*2;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(p[0],p[1]);ctx.stroke();F.set(e.pointerId,p);});
  const ende=e=>{F.delete(e.pointerId);};c.addEventListener('pointerup',ende);c.addEventListener('pointercancel',ende);c.addEventListener('lostpointercapture',ende);
  return {canvas:c,leeren(){groesse();ctx.clearRect(0,0,c.width,c.height);},farbe(f){farbe=f;},dicke(d){dicke=d;},aktiv(b){c.style.pointerEvents=b?'auto':'none';},groesse};}
function malLeiste(z,id){const F=['#1f5fbf','#c8362e','#2f9e4f','#22252a'];
  $(id).innerHTML=F.map((f,i)=>`<button class="farbe" style="background:${f}" data-f="${f}" aria-pressed="${i===0}" aria-label="Farbe"></button>`).join('')+`<button class="btn small" data-l="1">🧽 Löschen</button>`;
  $(id).querySelectorAll('.farbe').forEach(b=>b.onclick=()=>{z.farbe(b.dataset.f);$(id).querySelectorAll('.farbe').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
  $(id).querySelector('[data-l]').onclick=()=>z.leeren();}
/* Vorlesen */
const STIMME=(()=>{let v=null;const w=()=>{try{const l=speechSynthesis.getVoices();v=l.find(x=>/^de/i.test(x.lang))||null;}catch(e){}};try{w();speechSynthesis.onvoiceschanged=w;}catch(e){}return ()=>v;})();
function sprich(t){try{const u=new SpeechSynthesisUtterance(t);u.lang='de-DE';const v=STIMME();if(v)u.voice=v;u.rate=.85;window.__sprechen=u;speechSynthesis.cancel();speechSynthesis.resume();setTimeout(()=>speechSynthesis.speak(u),60);return true;}catch(e){return false;}}
function stimmeInfo(){try{const l=speechSynthesis.getVoices(),d=l.filter(v=>/^de/i.test(v.lang));return d.length?'Stimme: '+d[0].name.replace(/^Microsoft /,''):(l.length?'Keine deutsche Vorlesestimme auf diesem Gerät':'Keine Vorlesestimme gefunden');}catch(e){return 'Vorlesen geht in diesem Browser nicht';}}
const kannSprechen=()=>{try{return 'speechSynthesis' in window;}catch(e){return false;}};
/* Strich-Animation in SVG: zeichnet Pfade nacheinander */
function animiere(pfade,{tempo=1,stift=null,fertig=null,map=null}={}){let abbruch=false;const lauf=async()=>{
  pfade.forEach(p=>{const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.style.opacity=1;});
  for(const p of pfade){const L=p.getTotalLength(),dauer=Math.max(500,L*14/tempo);const t0=performance.now();
    await new Promise(res=>{const f=now=>{if(abbruch)return res();const k=Math.min(1,(now-t0)/dauer);p.style.strokeDashoffset=L*(1-k);
      if(stift){let pt=p.getPointAtLength(L*k);if(map)pt=map(p,pt);stift.setAttribute('cx',pt.x);stift.setAttribute('cy',pt.y);stift.style.opacity=1;}
      if(k<1)requestAnimationFrame(f);else res();};requestAnimationFrame(f);});
    if(abbruch)return;await new Promise(r=>setTimeout(r,350/tempo));}
  if(stift)stift.style.opacity=0;if(!abbruch&&fertig)fertig();};lauf();return ()=>{abbruch=true;};}
