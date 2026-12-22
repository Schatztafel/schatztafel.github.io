/* Werkzeugleiste für alle Seiten des Portals: Stift, Textmarker, Radierer, Lineal, Geodreieck,
   Timer, Stoppuhr, Arbeitsphase, Rechenrahmen. Wird von tools/inject.py in jede Seite eingesetzt. */
(()=>{try{if(window.__wzDa)return;window.__wzDa=1;
const D=document,Z=2147482000;
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem('wz-'+k)||'null');localStorage.setItem('wz-'+k,JSON.stringify(v));}catch(e){return null;}};
const h=(tag,cls,html)=>{const e=D.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;};
const sv=(vb,inner)=>`<svg viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const FONT='GrundL,AndikaL,Andika,"Trebuchet MS",Arial,sans-serif';
const css=`
.wz-tab,.wz-bar,.wz-w,.wz-fly{font-family:${FONT};color:#22252a;box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.wz-w *,.wz-bar *,.wz-fly *{box-sizing:border-box}
.wz-tab{position:fixed;left:0;z-index:${Z+5};width:44px;height:64px;margin-top:-32px;border:0;border-radius:0 16px 16px 0;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.28);cursor:pointer;display:grid;place-items:center;padding:0;opacity:.78;touch-action:none}
.wz-tab:hover,.wz-tab.on{opacity:1}.wz-tab.wz-an{opacity:1;box-shadow:inset -5px 0 0 var(--wzf),0 2px 10px rgba(0,0,0,.28)}.wz-tab svg{width:30px;height:30px;pointer-events:none}
.wz-tab .wz-punkt{position:absolute;right:4px;top:5px;width:11px;height:11px;border-radius:50%;background:#d93a2f}
.wz-bar{position:fixed;left:8px;top:50%;transform:translateY(-50%);z-index:${Z+4};background:#fff;border-radius:18px;box-shadow:0 6px 24px rgba(0,0,0,.3);padding:6px;display:flex;flex-direction:column;gap:3px;max-height:calc(100vh - 12px);overflow-y:auto;scrollbar-width:none}
.wz-bar::-webkit-scrollbar{display:none}
.wz-bar[hidden],.wz-fly[hidden]{display:none!important}
.wz-b{width:54px;height:50px;flex:none;border:0;border-radius:14px;background:transparent;display:grid;place-items:center;cursor:pointer;padding:0;position:relative;touch-action:manipulation;color:#22252a}
.wz-b:hover{background:#f1eee8}.wz-b[aria-pressed=true]{background:#ffe7a3}
.wz-b svg{width:32px;height:32px;pointer-events:none}
.wz-b .wz-dot{position:absolute;right:6px;bottom:5px;width:13px;height:13px;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.25)}
.wz-sep{height:2px;flex:none;background:#ece8e0;margin:2px 6px}
.wz-fly{position:fixed;z-index:${Z+6};background:#fff;border-radius:18px;box-shadow:0 6px 24px rgba(0,0,0,.3);padding:10px;display:flex;flex-direction:column;gap:10px}
.wz-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.wz-farbe{width:44px;height:44px;border-radius:50%;border:3px solid #fff;box-shadow:0 0 0 2px #d8d3ca;cursor:pointer;padding:0;touch-action:manipulation}
.wz-farbe[aria-pressed=true]{box-shadow:0 0 0 4px #22252a}
.wz-farben{display:grid;grid-template-columns:repeat(var(--n,6),44px);gap:10px;padding:4px}
.wz-plus{background:#fff;display:grid;place-items:center}.wz-plus svg{pointer-events:none}
.wz-raster{display:grid;grid-template-columns:repeat(12,min(50px,calc((100vw - 150px)/12)));grid-auto-rows:min(44px,calc((100vh - 130px)/8));gap:3px;padding:3px}
.wz-kast{border:1px solid rgba(0,0,0,.14);border-radius:7px;padding:0;cursor:pointer;touch-action:manipulation;min-width:0;min-height:0}
.wz-kast[aria-pressed=true]{outline:4px solid #22252a;outline-offset:0;box-shadow:inset 0 0 0 3px #fff;z-index:1;position:relative}
.wz-rfuss{display:flex;gap:10px;align-items:center;justify-content:flex-end}
.wz-probe{margin-right:auto;width:150px;height:48px;border-radius:12px;background:#fff;border:2px solid #e4dfd6;overflow:hidden}.wz-probe svg{width:100%;height:100%;display:block}
.wz-rk{font:700 20px ${FONT};height:48px;padding:0 20px;border:0;border-radius:14px;background:#f1eee8;color:#22252a;cursor:pointer;touch-action:manipulation}.wz-rk.ja{background:#2f8a5f;color:#fff}
.wz-dicke{width:56px;height:44px;border:0;border-radius:12px;background:#f1eee8;cursor:pointer;display:grid;place-items:center;touch-action:manipulation}
.wz-dicke[aria-pressed=true]{background:#ffe7a3}
.wz-ink{position:fixed;left:0;top:0;z-index:${Z};pointer-events:none;touch-action:none}
.wz-ink.an{pointer-events:auto;cursor:crosshair}
.wz-w{position:fixed;left:0;top:0;z-index:${Z+2};touch-action:none}
.wz-karte{background:#fff;border-radius:20px;box-shadow:0 8px 28px rgba(0,0,0,.3);padding:10px 14px 14px;cursor:move;transform-origin:0 0}
.wz-kopf{display:flex;align-items:center;gap:6px;margin-bottom:8px}
.wz-kopf b{flex:1;font-size:18px;color:#6b7078;white-space:nowrap}
.wz-k{min-width:46px;height:46px;border:0;border-radius:12px;background:#f1eee8;font-family:${FONT};font-size:20px;font-weight:700;cursor:pointer;padding:0 12px;touch-action:manipulation;color:#22252a;white-space:nowrap}
.wz-k:hover{background:#e6e1d8}.wz-k.gelb{background:#ffd23f}.wz-k.x{background:#f6d5d1}.wz-k[aria-pressed=true]{background:#22252a;color:#fff}
.wz-zeit{font-size:56px;font-weight:700;text-align:center;font-variant-numeric:tabular-nums;line-height:1.1}
.wz-fertig .wz-karte{animation:wzWack .5s 3}
@keyframes wzWack{25%{transform:rotate(-2deg)}75%{transform:rotate(2deg)}}
.wz-perle{transition:transform .28s cubic-bezier(.3,1.3,.5,1);cursor:pointer}
.wz-knauf{cursor:grab}
.wz-b:focus-visible,.wz-k:focus-visible,.wz-farbe:focus-visible,.wz-tab:focus-visible{outline:4px solid #ffd23f;outline-offset:2px}
@media (max-height:760px){.wz-b{height:42px}.wz-b svg{width:28px;height:28px}}
.wz-hinw{position:fixed;z-index:${Z+6};background:#22252a;color:#fff;font:700 18px/1.2 ${FONT};padding:10px 14px;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.3);pointer-events:none;max-width:320px}
.wz-selrahmen{position:fixed;z-index:${Z+2};border:3px dashed #2f6fd0;background:rgba(47,111,208,.08);border-radius:6px;pointer-events:none}
.wz-selbox{position:fixed;z-index:${Z+2};border:3px dashed #2f6fd0;border-radius:10px;background:rgba(47,111,208,.06);cursor:move;touch-action:none}
.wz-selbar{position:fixed;z-index:${Z+3};display:flex;gap:8px;align-items:center;background:#fff;border-radius:14px;box-shadow:0 6px 22px rgba(0,0,0,.25);padding:6px 8px;font:700 17px ${FONT}}
.wz-selbar span{padding:0 6px;color:#555}.wz-selbar button{font:inherit;border:0;background:#f4f1ea;border-radius:10px;height:44px;padding:0 14px;cursor:pointer;touch-action:manipulation}
@media print{.wz-tab,.wz-bar,.wz-w,.wz-fly,.wz-ink,.wz-selbox,.wz-selbar,.wz-hinw{display:none!important}}`;
D.head.appendChild(h('style',null,css)).id='wz-css';

/* ===== Symbole ===== */
const I={
 tab:sv('0 0 40 40','<rect x="4" y="25" width="32" height="10" rx="2" fill="#ffd23f" stroke="#22252a" stroke-width="2"/><path d="M9 25v4M14 25v3M19 25v4M24 25v3M29 25v4" stroke="#22252a" stroke-width="1.6"/><path d="M8 20 24 4l5 5-16 16-6 1z" fill="#2f6fd0" stroke="#22252a" stroke-width="2" stroke-linejoin="round"/><path d="M21 7l5 5" stroke="#22252a" stroke-width="2"/>'),
 zeiger:sv('0 0 40 40','<path d="M14 6v18l-4-4c-2-2-5 1-3 3l9 10h14l3-12c.5-2-1-3-2.5-3H24V14c0-2.5-4-2.5-4 0v8h-1V6c0-2.6-5-2.6-5 0z" fill="#fff" stroke="#22252a" stroke-width="2.4" stroke-linejoin="round"/>'),
 stift:sv('0 0 40 40','<path d="M7 33l2-8L27 7l6 6-18 18z" fill="#ffd23f" stroke="#22252a" stroke-width="2.4" stroke-linejoin="round"/><path d="M7 33l2-8 6 6z" fill="#22252a"/><path d="M24 10l6 6" stroke="#22252a" stroke-width="2.4"/>'),
 marker:sv('0 0 40 40','<path d="M6 34h14" stroke="#ffe14d" stroke-width="6" stroke-linecap="round"/><path d="M12 28l4-10L28 6l6 6-12 12z" fill="#7dea6b" stroke="#22252a" stroke-width="2.4" stroke-linejoin="round"/><path d="M12 28l4-10 6 6z" fill="#fff" stroke="#22252a" stroke-width="2.4" stroke-linejoin="round"/>'),
 radierer:sv('0 0 40 40','<path d="M6 26 22 10l12 12-10 10H14z" fill="#f6a5b8" stroke="#22252a" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 18l12 12" stroke="#22252a" stroke-width="2.4"/><path d="M14 34h20" stroke="#22252a" stroke-width="2.4" stroke-linecap="round"/>'),
 zurueck:sv('0 0 40 40','<path d="M12 14h14a8 8 0 0 1 0 16H16" fill="none" stroke="#22252a" stroke-width="3.4" stroke-linecap="round"/><path d="M15 7l-7 7 7 7" fill="none" stroke="#22252a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'),
 weg:sv('0 0 40 40','<path d="M10 12h20l-2 22H12z" fill="#f1eee8" stroke="#22252a" stroke-width="2.4" stroke-linejoin="round"/><path d="M7 12h26M16 12V7h8v5M17 17v12M23 17v12" stroke="#22252a" stroke-width="2.4" stroke-linecap="round"/>'),
 lineal:sv('0 0 40 40','<rect x="3" y="14" width="34" height="13" rx="2" fill="#ffe58a" stroke="#22252a" stroke-width="2.2"/><path d="M8 14v5M13 14v3M18 14v5M23 14v3M28 14v5M33 14v3" stroke="#22252a" stroke-width="1.8"/>'),
 geo:sv('0 0 40 40','<path d="M3 32h34L20 15z" fill="#bfe0ff" stroke="#22252a" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 32a8 8 0 0 1 16 0" fill="none" stroke="#22252a" stroke-width="1.6"/><path d="M20 32v-8" stroke="#22252a" stroke-width="1.6"/>'),
 timer:sv('0 0 40 40','<path d="M11 5h18M11 35h18M13 5c0 9 7 11 7 15s-7 6-7 15M27 5c0 9-7 11-7 15s7 6 7 15" fill="none" stroke="#22252a" stroke-width="2.6" stroke-linecap="round"/><path d="M15 31c1-4 4-5 5-6 1 1 4 2 5 6z" fill="#f08c00"/>'),
 stopp:sv('0 0 40 40','<circle cx="20" cy="22" r="13" fill="#fff" stroke="#22252a" stroke-width="2.6"/><path d="M16 4h8M20 4v5M30 10l2-2" stroke="#22252a" stroke-width="2.6" stroke-linecap="round"/><path d="M20 22V14" stroke="#d93a2f" stroke-width="3" stroke-linecap="round"/>'),
 phase:sv('0 0 40 40','<circle cx="13" cy="13" r="5" fill="#2f6fd0"/><path d="M5 30v-5a8 8 0 0 1 16 0v5z" fill="#2f6fd0"/><circle cx="28" cy="13" r="5" fill="#18877a"/><path d="M20 30v-5a8 8 0 0 1 16 0v5z" fill="#18877a"/><rect x="3" y="31" width="34" height="4" rx="2" fill="#22252a"/>'),
 rahmen:sv('0 0 40 40','<rect x="4" y="5" width="32" height="30" rx="3" fill="none" stroke="#9a6a3a" stroke-width="3"/><path d="M5 13h30M5 20h30M5 27h30" stroke="#9a6a3a" stroke-width="1.6"/><circle cx="10" cy="13" r="3" fill="#d93a2f"/><circle cx="16" cy="13" r="3" fill="#d93a2f"/><circle cx="10" cy="20" r="3" fill="#d93a2f"/><circle cx="28" cy="20" r="3" fill="#fff" stroke="#22252a"/><circle cx="31" cy="27" r="3" fill="#fff" stroke="#22252a"/><circle cx="25" cy="27" r="3" fill="#d93a2f"/>'),
 auswahl:sv('0 0 40 40','<rect x="4" y="6" width="26" height="22" rx="3" fill="#e8f1fb" stroke="#2f6fd0" stroke-width="2.6" stroke-dasharray="5 4"/><path d="M22 18v16l4-4 3 7 3-1.4-3-6.6h6z" fill="#fff" stroke="#22252a" stroke-width="2.2" stroke-linejoin="round"/>'),
 zu:sv('0 0 40 40','<path d="M11 11l18 18M29 11 11 29" stroke="#22252a" stroke-width="3.6" stroke-linecap="round"/>')
};

/* ===== Leiste ===== */
const tab=h('button','wz-tab',I.tab);tab.type='button';tab.title='Werkzeuge: Stift, Lineal, Timer …';tab.setAttribute('aria-label','Werkzeuge öffnen');
let tabY=ls('tabY');const setzeTab=()=>{tab.style.top=(tabY==null?50:Math.max(8,Math.min(92,tabY)))+'%';};setzeTab();
const bar=h('div','wz-bar');bar.hidden=true;bar.setAttribute('role','toolbar');bar.setAttribute('aria-label','Werkzeuge');
const fly=h('div','wz-fly');fly.hidden=true;
const B={};
const knopf=(k,titel,sym)=>{const b=h('button','wz-b',sym);b.type='button';b.title=titel;b.setAttribute('aria-label',titel);B[k]=b;bar.appendChild(b);return b;};
const trenn=()=>bar.appendChild(h('div','wz-sep'));
knopf('zeiger','Bedienen (nicht malen)',I.zeiger);knopf('auswahl','Auswählen: Rahmen ziehen, dann verschieben oder löschen',I.auswahl);knopf('stift','Stift',I.stift);knopf('marker','Textmarker',I.marker);knopf('radierer','Radierer',I.radierer);
knopf('zurueck','Rückgängig',I.zurueck);knopf('weg','Alles Gemalte löschen',I.weg);trenn();
knopf('lineal','Lineal',I.lineal);knopf('geo','Geodreieck',I.geo);knopf('rahmen','Rechenrahmen',I.rahmen);trenn();
knopf('timer','Timer',I.timer);knopf('stopp','Stoppuhr',I.stopp);knopf('phase','Arbeitsphase',I.phase);trenn();
knopf('zu','Werkzeuge schließen',I.zu);
['stift','marker'].forEach(k=>B[k].appendChild(h('span','wz-dot')));

/* ===== Malen ===== */
const FARBEN={stift:['#22252a','#d93a2f','#f08c00','#ffd21f','#2f9e4f','#2f6fd0','#4fc3f7','#7b4fc4','#ff6fb5','#8b5a2b','#ffffff'],marker:['#ffe14d','#7dea6b','#ff8fc8','#6fd3ff','#ffb347','#c39bff']};
const FNAME={'#22252a':'Schwarz','#d93a2f':'Rot','#f08c00':'Orange','#ffd21f':'Gelb','#2f9e4f':'Grün','#2f6fd0':'Blau','#4fc3f7':'Hellblau','#7b4fc4':'Lila','#ff6fb5':'Rosa','#8b5a2b':'Braun','#ffffff':'Weiß','#ffe14d':'Gelb','#7dea6b':'Hellgrün','#ff8fc8':'Rosa','#6fd3ff':'Hellblau','#ffb347':'Orange','#c39bff':'Lila'};
/* Farbraster (22.12.): 12 Farbtöne × 7 Abstufungen, dazu eine Reihe Weiß–Grau–Schwarz */
const hslHex=(H,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l),c=n=>{const k=(n+H/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};return '#'+c(0)+c(8)+c(4);};
const TOENE=[0,18,34,50,75,125,165,188,206,226,268,325];
const RASTER=[...[88,76,64,52,42,32,22].flatMap(l=>TOENE.map(t=>hslHex(t,l>80?90:82,l))),...Array.from({length:12},(_,i)=>hslHex(0,0,Math.round(100-i*100/11)))];
const DICKE={stift:[4,8,14],marker:[18,30,46],radierer:[24,48,80]};
const P=Object.assign({stift:{f:'#d93a2f',d:1},marker:{f:'#ffe14d',d:1},radierer:{d:1}},ls('stift')||{});
const base=h('canvas','wz-ink'),live=h('canvas','wz-ink');live.style.zIndex=Z+1;
const bx=base.getContext('2d'),lx=live.getContext('2d');
let S=[],cur=null,modus=null,dpr=1;
function malStrich(c,s){if(!s.pts.length)return;c.save();c.lineJoin='round';c.lineCap='round';c.lineWidth=s.w;c.strokeStyle=c.fillStyle=s.f||'#000';
  if(s.m==='radierer')c.globalCompositeOperation='destination-out';if(s.m==='marker'){c.globalAlpha=.4;c.lineCap='butt';}
  const p=s.pts;c.beginPath();
  if(p.length===1){c.arc(p[0][0],p[0][1],s.w/2,0,7);c.fill();c.restore();return;}
  c.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length-1;i++){const mx=(p[i][0]+p[i+1][0])/2,my=(p[i][1]+p[i+1][1])/2;c.quadraticCurveTo(p[i][0],p[i][1],mx,my);}
  c.lineTo(p[p.length-1][0],p[p.length-1][1]);c.stroke();c.restore();}
function groesse(){dpr=window.devicePixelRatio||1;for(const c of [base,live]){c.width=Math.round(innerWidth*dpr);c.height=Math.round(innerHeight*dpr);c.style.width=innerWidth+'px';c.style.height=innerHeight+'px';}
  bx.setTransform(dpr,0,0,dpr,0,0);lx.setTransform(dpr,0,0,dpr,0,0);neuMalen();}
function neuMalen(){bx.clearRect(0,0,innerWidth,innerHeight);S.forEach(s=>malStrich(bx,s));punkt();}
const punkt=()=>{const m=bar.hidden?modus:null;if((tab.dataset.m||'')!==(m||'')){tab.dataset.m=m||'';tab.innerHTML=m?I[m]:I.tab;tab.classList.toggle('wz-an',!!m);
   tab.title=m?({stift:'Stift',marker:'Textmarker',radierer:'Radierer',auswahl:'Auswählen'}[m])+' ist an – antippen öffnet die Werkzeuge (Mauszeiger = wieder bedienen)':'Werkzeuge: Stift, Lineal, Timer …';}
  tab.style.setProperty('--wzf',m&&P[m].f?P[m].f:'#9aa0a6');let p=tab.querySelector('.wz-punkt');if(S.length&&bar.hidden&&!m){if(!p)tab.appendChild(h('span','wz-punkt'));}else if(p)p.remove();};
/* Ansichten: Seiten mit mehreren Bildschirmen (z. B. Escape-Room-Räume) melden den Wechsel mit dem Ereignis 'wz-ansicht'; jede Ansicht behält ihre eigenen Striche */
const ANS=new Map();let ansicht='';
/* detail: Name der Ansicht oder {k:Name, neu:true (diese Ansicht leeren) | 'präfix' (alle Ansichten mit diesem Anfang leeren)} */
addEventListener('wz-ansicht',e=>{const d=e.detail,o=d&&typeof d==='object'?d:{k:d},k=String(o.k==null?'':o.k);ANS.set(ansicht,S);
  if(o.neu===true)ANS.delete(k);else if(typeof o.neu==='string'&&o.neu)for(const x of [...ANS.keys()])if(x.startsWith(o.neu))ANS.delete(x);
  if(k===ansicht&&ANS.has(k))return;S=ANS.get(k)||[];ansicht=k;cur=null;lx.clearRect(0,0,innerWidth,innerHeight);neuMalen();});
/* gerade Linien am Lineal und Geodreieck */
const kanten=()=>W.filter(w=>w.kanten).flatMap(w=>w.kanten());
function projiziere(e,x,y,w){const [ax,ay,bx2,by]=e,dx=bx2-ax,dy=by-ay,l2=dx*dx+dy*dy;let t=((x-ax)*dx+(y-ay)*dy)/l2;t=Math.max(0,Math.min(1,t));
  let nx=-dy,ny=dx;const nl=Math.hypot(nx,ny);nx/=nl;ny/=nl;if((x-ax)*nx+(y-ay)*ny<0){nx=-nx;ny=-ny;}const o=w/2+1;return [ax+t*dx+nx*o,ay+t*dy+ny*o];}
function abstand(e,x,y){const [ax,ay,bx2,by]=e,dx=bx2-ax,dy=by-ay,l2=dx*dx+dy*dy;const t=((x-ax)*dx+(y-ay)*dy)/l2;if(t<-.02||t>1.02)return 1e9;return Math.abs((x-ax)*dy-(y-ay)*dx)/Math.sqrt(l2);}
live.addEventListener('pointerdown',e=>{if(!modus||modus==='auswahl'||cur||(e.button&&e.button>0))return;e.preventDefault();try{live.setPointerCapture(e.pointerId);}catch(x){}
  const m=modus,w=DICKE[m][P[m].d];cur={m,f:P[m].f,w,pts:[[e.clientX,e.clientY]],id:e.pointerId};
  if(m!=='radierer'){let best=null,bd=34;for(const k of kanten()){const d=abstand(k,e.clientX,e.clientY);if(d<bd){bd=d;best=k;}}if(best){cur.kante=best;cur.pts=[projiziere(best,e.clientX,e.clientY,w)];}}
  if(m==='radierer'){S.push(cur);malStrich(bx,cur);}else{lx.clearRect(0,0,innerWidth,innerHeight);malStrich(lx,cur);}});
live.addEventListener('pointermove',e=>{if(!cur||e.pointerId!==cur.id)return;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];
  if(cur.kante){cur.pts=[cur.pts[0],projiziere(cur.kante,e.clientX,e.clientY,cur.w)];}else for(const v of (evs.length?evs:[e]))cur.pts.push([v.clientX,v.clientY]);
  if(cur.m==='radierer'){const p=cur.pts,n=p.length;malStrich(bx,{m:'radierer',w:cur.w,pts:p.slice(Math.max(0,n-3))});}
  else{lx.clearRect(0,0,innerWidth,innerHeight);malStrich(lx,cur);}});
const ende=e=>{if(!cur||e.pointerId!==cur.id)return;const c=cur;cur=null;delete c.id;delete c.kante;if(c.m!=='radierer'){S.push(c);malStrich(bx,c);lx.clearRect(0,0,innerWidth,innerHeight);}};
live.addEventListener('pointerup',ende);live.addEventListener('pointercancel',ende);live.addEventListener('lostpointercapture',ende);
function setzeModus(m){modus=m;live.classList.toggle('an',!!m);if(typeof punkt==='function')punkt();for(const k of ['zeiger','auswahl','stift','marker','radierer'])B[k].setAttribute('aria-pressed',String(k==='zeiger'?!m:k===m));if(m!=='auswahl'&&typeof wzAuswahlWeg==='function')wzAuswahlWeg();
  for(const k of ['stift','marker'])B[k].querySelector('.wz-dot').style.background=P[k].f;}
function farbwahl(m){const b=B[m],r=b.getBoundingClientRect();fly.innerHTML='';
  if(m!=='radierer'){const alle=[...FARBEN[m],...eigene(m)],row=h('div','wz-farben');row.style.setProperty('--n',Math.ceil((alle.length+1)/2));
    alle.forEach(f=>{const x=h('button','wz-farbe'),an=P[m].f===f;x.type='button';x.style.background=f;x.title=FNAME[f]||'Eigene Farbe';x.setAttribute('aria-label',x.title);x.setAttribute('aria-pressed',String(an));
      x.onclick=()=>{if(an){farbraster(m);return;}P[m].f=f;ls('stift',P);setzeModus(m);fly.hidden=true;};row.appendChild(x);});
    const pl=h('button','wz-farbe wz-plus','<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 4v16M4 12h16" stroke="#22252a" stroke-width="3.4" stroke-linecap="round"/></svg>');pl.type='button';pl.title='Eigene Farbe wählen';pl.setAttribute('aria-label',pl.title);pl.onclick=()=>farbraster(m);row.appendChild(pl);fly.appendChild(row);}
  const row2=h('div','wz-row');DICKE[m].forEach((d,i)=>{const x=h('button','wz-dicke',`<svg width="40" height="30"><line x1="6" y1="15" x2="34" y2="15" stroke="${m==='radierer'?'#9aa0a6':P[m].f==='#ffffff'?'#bbb':P[m].f}" stroke-width="${Math.min(26,d*(m==='stift'?1:.55))}" stroke-linecap="round" ${m==='marker'?'opacity=".6"':''}/></svg>`);
    x.type='button';x.setAttribute('aria-label',['dünn','mittel','dick'][i]);x.setAttribute('aria-pressed',String(P[m].d===i));x.onclick=()=>{P[m].d=i;ls('stift',P);fly.hidden=true;};row2.appendChild(x);});fly.appendChild(row2);
  flyOrt(r);}
function flyOrt(r){fly.hidden=false;const br=bar.getBoundingClientRect();fly.style.left=Math.max(8,Math.min(innerWidth-fly.offsetWidth-8,br.right+8))+'px';fly.style.top=Math.max(8,Math.min(innerHeight-fly.offsetHeight-8,r.top+r.height/2-fly.offsetHeight/2))+'px';}
/* eigene Farben: die letzten drei bleiben als Punkte in der Farbreihe */
function eigene(m){return (Array.isArray(P[m].eigen)?P[m].eigen:[]).filter(f=>/^#[0-9a-f]{6}$/.test(f)&&!FARBEN[m].includes(f)).slice(0,3);}
function farbraster(m){let f=P[m].f;fly.innerHTML='';const g=h('div','wz-raster'),u=h('div','wz-rfuss');
  const probe=h('div','wz-probe'),ok=h('button','wz-rk ja','Übernehmen'),zur=h('button','wz-rk','Zurück');
  const zeig=()=>{probe.innerHTML=`<svg viewBox="0 0 150 44"><path d="M14 28C40 4 62 46 88 22S124 14 136 24" fill="none" stroke="${f}" stroke-width="${m==='marker'?20:11}" stroke-linecap="round"${m==='marker'?' opacity=".4"':''}/></svg>`;
    for(const x of g.children)x.setAttribute('aria-pressed',String(x.dataset.f===f));};
  RASTER.forEach((c,i)=>{const x=h('button','wz-kast');x.type='button';x.dataset.f=c;x.style.background=c;x.setAttribute('aria-label',i<84?`Farbton ${i%12+1}, Stufe ${Math.floor(i/12)+1}`:`Grau ${i-83}`);x.onclick=()=>{f=c;zeig();};g.appendChild(x);});
  ok.type=zur.type='button';zur.onclick=()=>farbwahl(m);
  ok.onclick=()=>{if(!FARBEN[m].includes(f))P[m].eigen=[f,...eigene(m).filter(x=>x!==f)].slice(0,3);P[m].f=f;ls('stift',P);setzeModus(m);fly.hidden=true;};
  u.append(probe,zur,ok);fly.append(g,u);zeig();flyOrt(B[m].getBoundingClientRect());}
['stift','marker','radierer'].forEach(m=>B[m].onclick=()=>{if(modus===m&&fly.hidden)farbwahl(m);else{fly.hidden=true;setzeModus(m);if(m!=='radierer'&&!ls('gesehen-'+m)){ls('gesehen-'+m,1);farbwahl(m);}}});
B.radierer.addEventListener('dblclick',()=>farbwahl('radierer'));
B.zeiger.onclick=()=>{fly.hidden=true;setzeModus(null);};
B.zurueck.onclick=()=>{S.pop();neuMalen();};
/* Mülleimer (19.12.): 1× tippen = Hinweis, 2× = alle Schrift weg, 3× = auch alle Formen und Karofelder weg */
let wegN=0,wegT=0;const formen=()=>[...document.querySelectorAll('.stf')];
const wegHinweis=t=>{let h=document.querySelector('.wz-hinw');if(!t){h&&h.remove();return;}if(!h){h=document.createElement('div');h.className='wz-hinw';document.body.appendChild(h);}
  h.textContent=t;const r=B.weg.getBoundingClientRect(),br=bar.getBoundingClientRect();h.style.left=(br.right+10)+'px';h.style.top=(r.top+r.height/2-h.offsetHeight/2)+'px';};
B.weg.onclick=()=>{const jetzt=Date.now();if(jetzt-wegT>3000)wegN=0;wegT=jetzt;wegN++;
  if(wegN===1){if(!S.length&&!formen().length){wegN=0;return;}B.weg.style.background='#f6d5d1';wegHinweis(S.length?'Nochmal tippen: alle Schrift löschen':'Nochmal tippen: alle Formen löschen');if(!S.length)wegN=2;}
  else if(wegN===2){S=[];neuMalen();if(typeof wzAuswahlWeg==='function')wzAuswahlWeg();if(formen().length){B.weg.style.background='#f3b8b0';wegHinweis('Schrift ist weg. Nochmal: auch alle Formen und Karofelder');}else{wegN=0;B.weg.style.background='';wegHinweis('Schrift ist weg.');}}
  else{formen().forEach(f=>f.remove());document.querySelectorAll('.stf-bar').forEach(x=>x.remove());if(typeof wzAuswahlWeg==='function')wzAuswahlWeg();wegN=0;B.weg.style.background='';wegHinweis('Alles ist weg.');}
  clearTimeout(B.weg._t);B.weg._t=setTimeout(()=>{wegN=0;B.weg.style.background='';wegHinweis(null);},3000);};
/* Auswählen (19.12.): Rahmen um Schrift und Formen ziehen – dann alles zusammen verschieben oder löschen. Bedienen geht weiter mit dem Mauszeiger. */
let wzSel=null;
function wzAuswahlWeg(){if(!wzSel)return;wzSel.box.remove();wzSel.leiste.remove();wzSel=null;}
const wzRect=pts=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;pts.forEach(([x,y])=>{a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y);});return {l:a,t:b,r:c,b:d};};
function wzAuswahlBau(st,fo){wzAuswahlWeg();if(!st.length&&!fo.length)return;
  const box=h('div','wz-selbox'),leiste=h('div','wz-selbar');document.body.append(box,leiste);
  leiste.innerHTML=`<span>${st.length?st.length+' Strich'+(st.length===1?'':'e'):''}${st.length&&fo.length?' · ':''}${fo.length?fo.length+' Form'+(fo.length===1?'':'en'):''}</span><button type="button" data-a="weg">🗑 Löschen</button><button type="button" data-a="ok">Fertig</button>`;
  wzSel={st,fo,box,leiste};
  const lage=()=>{const R=[];st.forEach(s=>{const q=wzRect(s.pts),w=s.w/2;R.push([q.l-w,q.t-w],[q.r+w,q.b+w]);});fo.forEach(f=>{const q=f.getBoundingClientRect();R.push([q.left,q.top],[q.right,q.bottom]);});
    const q=wzRect(R);Object.assign(box.style,{left:(q.l-8)+'px',top:(q.t-8)+'px',width:(q.r-q.l+16)+'px',height:(q.b-q.t+16)+'px'});
    leiste.style.left=Math.max(8,Math.min(innerWidth-leiste.offsetWidth-8,q.l))+'px';leiste.style.top=(q.t-70>8?q.t-70:Math.min(innerHeight-60,q.b+18))+'px';};
  lage();
  leiste.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a==='weg'){S=S.filter(s=>!st.includes(s));fo.forEach(f=>f.remove());document.querySelectorAll('.stf-bar').forEach(x=>x.remove());neuMalen();}wzAuswahlWeg();};
  box.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{box.setPointerCapture(e.pointerId);}catch(x){}const x0=e.clientX,y0=e.clientY;
    const alt=st.map(s=>s.pts.map(p=>[p[0],p[1]])),fl=fo.map(f=>({x:+f.dataset.x,y:+f.dataset.y,a:+f.dataset.a||0}));
    const mv=v=>{const dx=v.clientX-x0,dy=v.clientY-y0;st.forEach((s,i)=>{s.pts=alt[i].map(p=>[p[0]+dx,p[1]+dy]);});
      fo.forEach((f,i)=>{const o=fl[i];f.dataset.x=Math.round(o.x+dx);f.dataset.y=Math.round(o.y+dy);f.style.transform=`translate(${f.dataset.x}px,${f.dataset.y}px) rotate(${o.a}deg)`;});neuMalen();lage();};
    const up=()=>{box.removeEventListener('pointermove',mv);box.removeEventListener('pointerup',up);box.removeEventListener('pointercancel',up);};
    box.addEventListener('pointermove',mv);box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up);});}
let wzRahmen=null;
live.addEventListener('pointerdown',e=>{if(modus!=='auswahl'||(e.button&&e.button>0))return;e.preventDefault();wzAuswahlWeg();try{live.setPointerCapture(e.pointerId);}catch(x){}wzRahmen={x:e.clientX,y:e.clientY,id:e.pointerId,el:h('div','wz-selrahmen')};document.body.append(wzRahmen.el);});
live.addEventListener('pointermove',e=>{if(!wzRahmen||e.pointerId!==wzRahmen.id)return;const r=wzRahmen,l=Math.min(r.x,e.clientX),t=Math.min(r.y,e.clientY);r.x2=e.clientX;r.y2=e.clientY;Object.assign(r.el.style,{left:l+'px',top:t+'px',width:Math.abs(e.clientX-r.x)+'px',height:Math.abs(e.clientY-r.y)+'px'});});
const wzRahmenEnde=e=>{if(!wzRahmen||e.pointerId!==wzRahmen.id)return;const r=wzRahmen;wzRahmen=null;r.el.remove();if(r.x2==null)return;
  const l=Math.min(r.x,r.x2),t=Math.min(r.y,r.y2),rr=Math.max(r.x,r.x2),bb=Math.max(r.y,r.y2);if(rr-l<12&&bb-t<12)return;
  const drin=([x,y])=>x>=l&&x<=rr&&y>=t&&y<=bb;
  const st=S.filter(s=>s.pts.length&&s.pts.filter(drin).length/s.pts.length>=.6);
  const fo=formen().filter(f=>{const q=f.getBoundingClientRect();return drin([q.left+q.width/2,q.top+q.height/2]);});
  wzAuswahlBau(st,fo);};
live.addEventListener('pointerup',wzRahmenEnde);live.addEventListener('pointercancel',wzRahmenEnde);
B.auswahl.onclick=()=>{fly.hidden=true;setzeModus(modus==='auswahl'?null:'auswahl');};
function auf(){bar.hidden=false;tab.classList.add('on');tab.style.display='none';punkt();}
/* 18.12.: Das gewählte Werkzeug (Stift, Marker, Radierer) bleibt auch bei geschlossener Leiste an – Karos, Formen und Seite
   lassen sich erst wieder bedienen, wenn der Mauszeiger gewählt ist. zu(true) setzt zusätzlich auf Mauszeiger zurück. */
function zu(r){bar.hidden=true;fly.hidden=true;if(r===true)setzeModus(null);tab.classList.remove('on');tab.style.display='';punkt();}
B.zu.onclick=zu;
/* Lasche: antippen = öffnen, senkrecht ziehen = verschieben */
tab.addEventListener('pointerdown',e=>{const y0=e.clientY;let bewegt=false;try{tab.setPointerCapture(e.pointerId);}catch(x){}
  const mv=ev=>{if(Math.abs(ev.clientY-y0)>8)bewegt=true;if(bewegt){tabY=ev.clientY/innerHeight*100;setzeTab();}};
  const up=()=>{tab.removeEventListener('pointermove',mv);tab.removeEventListener('pointerup',up);tab.removeEventListener('pointercancel',up);if(bewegt)ls('tabY',tabY);else auf();};
  tab.addEventListener('pointermove',mv);tab.addEventListener('pointerup',up);tab.addEventListener('pointercancel',up);});
tab.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();auf();}});
D.addEventListener('pointerdown',e=>{if(!fly.hidden&&!fly.contains(e.target)&&!bar.contains(e.target))fly.hidden=true;},true);

/* ===== Fenster (verschiebbar) ===== */
const W=[];let zOben=Z+2;
const nachVorn=w=>{w.el.style.zIndex=++zOben;};
function ziehbar(el,w,getP,setP,fertig){el.addEventListener('pointerdown',e=>{if(e.button&&e.button>0)return;nachVorn(w);if(e.target.closest('button,[data-nz]'))return;e.preventDefault();
  const p0=getP(),sx=e.clientX,sy=e.clientY;try{el.setPointerCapture(e.pointerId);}catch(x){}
  const mv=ev=>setP(p0[0]+ev.clientX-sx,p0[1]+ev.clientY-sy);
  const up=()=>{el.removeEventListener('pointermove',mv);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);if(fertig)fertig();};
  el.addEventListener('pointermove',mv);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);});}
function schliessen(w){const i=W.indexOf(w);if(i>=0)W.splice(i,1);w.el.remove();if(w.stopp)w.stopp();if(B[w.art])B[w.art].setAttribute('aria-pressed','false');}
function karte(art,titel,inhalt){const w={art},el=h('div','wz-w'),k=h('div','wz-karte');w.el=el;
  k.innerHTML=`<div class="wz-kopf"><b>${titel}</b><button type="button" class="wz-k" data-a="gr" title="Größe ändern" aria-label="Größe ändern">⤢</button><button type="button" class="wz-k x" data-a="zu" title="Schließen" aria-label="Schließen">✕</button></div>`;
  k.appendChild(inhalt);el.appendChild(k);D.body.appendChild(el);
  const GR=[1,1.35,1.7];let gi=0,x=0,y=0;
  const setz=(nx,ny)=>{const r=k.getBoundingClientRect();x=Math.max(-r.width+90,Math.min(innerWidth-90,nx));y=Math.max(0,Math.min(innerHeight-60,ny));el.style.transform=`translate(${Math.round(x)}px,${Math.round(y)}px)`;};
  w.passe=()=>{const r=k.getBoundingClientRect();setz(Math.max(0,Math.min(x,innerWidth-r.width-8)),Math.max(0,Math.min(y,innerHeight-r.height-8)));};
  k.querySelector('[data-a=zu]').onclick=()=>schliessen(w);
  k.querySelector('[data-a=gr]').onclick=()=>{gi=(gi+1)%GR.length;k.style.transform=`scale(${GR[gi]})`;const r=k.getBoundingClientRect();setz(Math.min(x,innerWidth-r.width-8),Math.min(y,innerHeight-r.height-8));};
  ziehbar(k,w,()=>[x,y],setz,()=>ls('pos-'+art,[x/innerWidth,y/innerHeight]));
  const r=k.getBoundingClientRect(),gp=ls('pos-'+art),START={timer:[innerWidth-r.width-24,84],stopp:[innerWidth-r.width-24,innerHeight-r.height-24],phase:[96,84],rahmen:[innerWidth/2-r.width/2,innerHeight-r.height-24]};
  if(gp)setz(gp[0]*innerWidth,gp[1]*innerHeight);else setz(...(START[art]||[innerWidth/2-r.width/2,innerHeight/2-r.height/2]));
  W.push(w);nachVorn(w);B[art].setAttribute('aria-pressed','true');return w;}
const umschalten=(art,neu)=>B[art].onclick=()=>{const w=W.find(v=>v.art===art);if(w)schliessen(w);else neu();};

/* ===== Lineal und Geodreieck (drehbar) ===== */
function messzeug(art,breite,hoehe,ox,oy,svgInhalt,knauf,kantenLokal){const w={art},el=h('div','wz-w');w.el=el;
  el.style.width=breite+'px';el.style.height=hoehe+'px';el.style.transformOrigin=`${ox}px ${oy}px`;
  el.innerHTML=`<svg width="${breite}" height="${hoehe}" viewBox="0 0 ${breite} ${hoehe}" style="display:block;overflow:visible;filter:drop-shadow(0 4px 8px rgba(0,0,0,.25))">${svgInhalt}
    <g class="wz-knauf" data-nz="1"><circle cx="${knauf[0]}" cy="${knauf[1]}" r="24" fill="#22252a" opacity=".85"/><path d="M${knauf[0]-10} ${knauf[1]-4}a11 11 0 1 1 4 12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M${knauf[0]-15} ${knauf[1]-9}l5 6 6-5" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></g>
    <g data-nz="1" class="wz-zu" style="cursor:pointer"><circle cx="${knauf[2]}" cy="${knauf[3]}" r="17" fill="#fff" stroke="#22252a" stroke-width="2"/><path d="M${knauf[2]-6} ${knauf[3]-6}l12 12M${knauf[2]+6} ${knauf[3]-6}l-12 12" stroke="#22252a" stroke-width="3" stroke-linecap="round"/></g>
    <text class="wz-winkel" x="${ox}" y="${oy+(art==='lineal'?-hoehe/2+66:-36)}" text-anchor="middle" font-family="${FONT}" font-size="22" font-weight="700" fill="#d93a2f"></text></svg>`;
  D.body.appendChild(el);let cx=innerWidth/2,cy=innerHeight/2+(art==='geo'?140:0),a=ls('winkel-'+art)||0;
  const wtxt=el.querySelector('.wz-winkel');
  const setz=()=>{el.style.transform=`translate(${Math.round(cx-ox)}px,${Math.round(cy-oy)}px) rotate(${a}deg)`;};
  const welt=(lx2,ly2)=>{const r=a*Math.PI/180,dx=lx2-ox,dy=ly2-oy;return [cx+dx*Math.cos(r)-dy*Math.sin(r),cy+dx*Math.sin(r)+dy*Math.cos(r)];};
  w.kanten=()=>kantenLokal.map(([x1,y1,x2,y2])=>[...welt(x1,y1),...welt(x2,y2)]);
  ziehbar(el,w,()=>[cx,cy],(x,y)=>{cx=Math.max(20,Math.min(innerWidth-20,x));cy=Math.max(20,Math.min(innerHeight-20,y));setz();},()=>ls('pos-'+art,[cx/innerWidth,cy/innerHeight]));
  const gp=ls('pos-'+art);if(gp){cx=gp[0]*innerWidth;cy=gp[1]*innerHeight;}
  const kn=el.querySelector('.wz-knauf');
  kn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();nachVorn(w);try{kn.setPointerCapture(e.pointerId);}catch(x){}
    const [kx,ky]=welt(knauf[0],knauf[1]),a0=a,w0=Math.atan2(ky-cy,kx-cx);
    const mv=ev=>{let na=a0+(Math.atan2(ev.clientY-cy,ev.clientX-cx)-w0)*180/Math.PI;na=((na%360)+540)%360-180;const r15=Math.round(na/15)*15;if(Math.abs(na-r15)<2.5)na=r15;a=Math.round(na);setz();
      let g=((a%180)+180)%180;wtxt.textContent=g+'°';};
    const up=()=>{kn.removeEventListener('pointermove',mv);kn.removeEventListener('pointerup',up);kn.removeEventListener('pointercancel',up);ls('winkel-'+art,a);setTimeout(()=>{wtxt.textContent='';},900);};
    kn.addEventListener('pointermove',mv);kn.addEventListener('pointerup',up);kn.addEventListener('pointercancel',up);});
  el.querySelector('.wz-zu').addEventListener('click',()=>schliessen(w));
  setz();W.push(w);nachVorn(w);B[art].setAttribute('aria-pressed','true');return w;}
function lineal(){const u=38,L=20+20*u+124,H=96;let t='';
  for(let i=0;i<=200;i++){const x=20+i*u/10,l=i%10===0?30:i%5===0?20:11;t+=`<line x1="${x}" y1="0" x2="${x}" y2="${l}" stroke="#22252a" stroke-width="${i%10===0?2:1.2}"/>`;if(i%10===0)t+=`<text x="${x}" y="50" text-anchor="middle" font-family="${FONT}" font-size="18" font-weight="700" fill="#22252a">${i/10}</text>`;}
  return messzeug('lineal',L,H,L/2,H/2,`<rect x="0" y="0" width="${L}" height="${H}" rx="6" fill="#fff1a8" fill-opacity=".86" stroke="#b08d1e" stroke-width="2"/>${t}<text x="${20+10*u}" y="${H-12}" text-anchor="middle" font-family="${FONT}" font-size="14" fill="#8a7a3a">cm</text>`,
    [L-76,H/2,L-22,H-22],[[0,0,L,0],[0,H,L,H]]);}
function geodreieck(){const u=40,B2=640,Hh=320,y0=330,t=[];
  t.push(`<path d="M0 ${y0}H${B2}L${B2/2} ${y0-Hh}Z" fill="#cfe6ff" fill-opacity=".72" stroke="#2c5f93" stroke-width="2" stroke-linejoin="round"/>`);
  for(let k=1;k<=7;k++){const y=y0-k*u;t.push(`<line x1="${k*u}" y1="${y}" x2="${B2-k*u}" y2="${y}" stroke="#2c5f93" stroke-width="1" opacity=".3"/>`);}
  t.push(`<line x1="${B2/2}" y1="${y0}" x2="${B2/2}" y2="${y0-Hh+4}" stroke="#2c5f93" stroke-width="1.2" opacity=".45"/>`);
  for(let i=-70;i<=70;i++){const x=B2/2+i*u/10,l=i%10===0?22:i%5===0?15:8;t.push(`<line x1="${x}" y1="${y0}" x2="${x}" y2="${y0-l}" stroke="#16324f" stroke-width="${i%10===0?1.8:1}"/>`);
    if(i%10===0)t.push(`<text x="${x}" y="${y0-30}" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="700" fill="#16324f">${Math.abs(i/10)}</text>`);}
  const R=214;t.push(`<path d="M${B2/2-R} ${y0}A${R} ${R} 0 0 1 ${B2/2+R} ${y0}" fill="none" stroke="#16324f" stroke-width="1.4"/>`);
  for(let g=0;g<=180;g++){const r=g*Math.PI/180,l=g%10===0?16:g%5===0?11:6,c=Math.cos(r),s=Math.sin(r);
    t.push(`<line x1="${B2/2-R*c}" y1="${y0-R*s}" x2="${B2/2-(R-l)*c}" y2="${y0-(R-l)*s}" stroke="#16324f" stroke-width="${g%10===0?1.6:.9}"/>`);
    if(g%10===0&&g>0&&g<180)t.push(`<text x="${B2/2-(R-30)*c}" y="${y0-(R-30)*s}" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-size="12" fill="#16324f" transform="rotate(${90-g} ${B2/2-(R-30)*c} ${y0-(R-30)*s})">${g}</text>`);}
  return messzeug('geo',B2,y0+4,B2/2,y0,t.join(''),[B2/2,y0-Hh+78,B2/2,y0-Hh+132],[[0,y0,B2,y0],[0,y0,B2/2,y0-Hh],[B2,y0,B2/2,y0-Hh]]);}
umschalten('lineal',lineal);umschalten('geo',geodreieck);

/* ===== Ton ===== */
let AC=null;function gong(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  [0,.45,.9].forEach((d,i)=>{const t=AC.currentTime+d,o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=[784,659,523][i];
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+1.25);});}catch(e){}}
const mmss=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};

/* ===== Timer ===== */
function timer(){const box=h('div');let dauer=ls('timer')||300,rest=dauer,ende=0,iv=0;
  box.innerHTML=`<svg width="220" height="220" viewBox="0 0 220 220" style="display:block;margin:0 auto"><circle cx="110" cy="110" r="96" fill="#fff8dc"/><path class="wz-tort" fill="#ffd23f"/><circle cx="110" cy="110" r="96" fill="none" stroke="#22252a" stroke-width="6"/>
    <text class="wz-tz" x="110" y="112" text-anchor="middle" dominant-baseline="central" font-family="${FONT}" font-size="50" font-weight="700" fill="#22252a"></text></svg>
    <div class="wz-row" style="justify-content:center;margin-top:10px">${[1,2,3,5,10,15].map(m=>`<button type="button" class="wz-k" data-m="${m}">${m}</button>`).join('')}</div>
    <div class="wz-row" style="justify-content:center;margin-top:8px"><button type="button" class="wz-k" data-d="-60">− 1 Min.</button><button type="button" class="wz-k" data-d="60">+ 1 Min.</button></div>
    <div class="wz-row" style="justify-content:center;margin-top:8px"><button type="button" class="wz-k gelb" data-a="los" style="min-width:130px">▶ Start</button><button type="button" class="wz-k" data-a="neu" aria-label="Zurücksetzen">↺</button></div>`;
  const w=karte('timer','Timer',box),tort=box.querySelector('.wz-tort'),tz=box.querySelector('.wz-tz'),los=box.querySelector('[data-a=los]');
  const zeig=()=>{const f=dauer?Math.max(0,rest)/dauer:0,a=f*2*Math.PI;tz.textContent=rest<=0&&dauer?'Fertig!':mmss(rest);tz.setAttribute('font-size',rest<=0?40:50);
    if(f>=.9999)tort.setAttribute('d','M110 14a96 96 0 1 1 -.01 0Z');else if(f<=0)tort.setAttribute('d','');else tort.setAttribute('d',`M110 110L110 14A96 96 0 ${a>Math.PI?1:0} 1 ${110+96*Math.sin(a)} ${110-96*Math.cos(a)}Z`);
    los.textContent=iv?'Pause':'▶ Start';};
  const tick=()=>{rest=(ende-Date.now())/1000;if(rest<=0){rest=0;clearInterval(iv);iv=0;gong();w.el.classList.add('wz-fertig');setTimeout(()=>w.el.classList.remove('wz-fertig'),1600);}zeig();};
  const stopp=()=>{clearInterval(iv);iv=0;};w.stopp=stopp;
  los.onclick=()=>{if(iv){stopp();zeig();return;}if(rest<=0)rest=dauer;ende=Date.now()+rest*1000;iv=setInterval(tick,200);zeig();};
  box.querySelector('[data-a=neu]').onclick=()=>{stopp();rest=dauer;zeig();};
  box.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{stopp();dauer=rest=+b.dataset.m*60;ls('timer',dauer);zeig();});
  box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const d=+b.dataset.d;if(iv){ende=Math.max(Date.now()+1000,ende+d*1000);rest=(ende-Date.now())/1000;dauer=Math.max(dauer,Math.ceil(rest));}else{dauer=Math.max(60,Math.min(5940,dauer+d));rest=dauer;ls('timer',dauer);}zeig();});
  zeig();return w;}
/* ===== Stoppuhr ===== */
function stoppuhr(){const box=h('div');let lauf=0,start=0,sum=0,iv=0;
  box.innerHTML=`<div class="wz-zeit" style="min-width:250px">0:00,0</div><div class="wz-row" style="justify-content:center;margin-top:10px"><button type="button" class="wz-k gelb" data-a="los" style="min-width:130px">▶ Start</button><button type="button" class="wz-k" data-a="neu" aria-label="Zurücksetzen">↺</button></div>`;
  const w=karte('stopp','Stoppuhr',box),z=box.querySelector('.wz-zeit'),los=box.querySelector('[data-a=los]');
  const zeit=()=>sum+(lauf?Date.now()-start:0);
  const zeig=()=>{const t=zeit()/1000,m=Math.floor(t/60),s=Math.floor(t%60),z10=Math.floor(t*10)%10;z.textContent=`${m}:${String(s).padStart(2,'0')},${z10}`;los.textContent=lauf?'Stopp':'▶ Start';};
  w.stopp=()=>clearInterval(iv);
  los.onclick=()=>{if(lauf){sum+=Date.now()-start;lauf=0;clearInterval(iv);}else{start=Date.now();lauf=1;iv=setInterval(zeig,100);}zeig();};
  box.querySelector('[data-a=neu]').onclick=()=>{lauf=0;sum=0;clearInterval(iv);zeig();};zeig();return w;}
/* ===== Arbeitsphase ===== */
const pers=(x,y,s,f)=>`<circle cx="${x}" cy="${y-s*1.25}" r="${s*.55}" fill="${f}"/><path d="M${x-s} ${y+s*.9}v-${s*.6}a${s} ${s} 0 0 1 ${2*s} 0v${s*.6}z" fill="${f}"/>`;
const PH=[
 {n:'Einzelarbeit',r:'Ich arbeite allein und leise.',c:'#2f6fd0',i:f=>`${pers(50,52,22,f)}<rect x="14" y="78" width="72" height="8" rx="4" fill="${f}"/>`},
 {n:'Partnerarbeit',r:'Wir flüstern.',c:'#18877a',i:f=>`${pers(30,54,17,f)}${pers(70,54,17,f)}<rect x="8" y="78" width="84" height="8" rx="4" fill="${f}"/>`},
 {n:'Gruppenarbeit',r:'Wir sprechen leise.',c:'#7b4fc4',i:f=>`${pers(24,42,11,f)}${pers(76,42,11,f)}${pers(24,80,11,f)}${pers(76,80,11,f)}<rect x="38" y="44" width="24" height="34" rx="5" fill="${f}" opacity=".5"/>`},
 {n:'Sitzkreis',r:'Wir hören einander zu.',c:'#d64535',i:f=>`${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<circle cx="${50+34*Math.cos(a)}" cy="${50+34*Math.sin(a)}" r="9" fill="${f}"/>`;}).join('')}<circle cx="50" cy="50" r="12" fill="none" stroke="${f}" stroke-width="4" stroke-dasharray="4 5"/>`},
 {n:'Alle schauen nach vorn',r:'Wir hören zu und melden uns.',c:'#1f5a43',i:f=>`<rect x="12" y="12" width="76" height="46" rx="6" fill="${f}"/><path d="M26 30h30M26 42h44" stroke="#fff" stroke-width="5" stroke-linecap="round"/>${pers(30,86,9,f)}${pers(50,86,9,f)}${pers(70,86,9,f)}`},
 {n:'Aufräumen',r:'Alles kommt an seinen Platz.',c:'#e07a1f',i:f=>`<path d="M20 46h60l-6 40H26z" fill="${f}"/><path d="M14 40h72" stroke="${f}" stroke-width="7" stroke-linecap="round"/><path d="M38 24l6 14M62 20l-4 18M50 16v22" stroke="${f}" stroke-width="6" stroke-linecap="round"/>`},
 {n:'Frühstückspause',r:'Wir essen und trinken in Ruhe.',c:'#c2407e',i:f=>`<path d="M50 32c-10-10-34-6-32 22 2 22 18 34 32 26 14 8 30-4 32-26 2-28-22-32-32-22z" fill="${f}"/><path d="M50 32c0-10 4-16 12-20" stroke="${f}" stroke-width="6" fill="none" stroke-linecap="round"/>`},
 {n:'Bewegungspause',r:'Wir bewegen uns und kommen zur Ruhe.',c:'#d4880f',i:f=>`<circle cx="50" cy="18" r="10" fill="${f}"/><path d="M50 30v30M50 40L26 26M50 40l24-14M50 60L34 88M50 60l16 28" stroke="${f}" stroke-width="9" stroke-linecap="round"/>`}];
function phase(){const box=h('div');let i=Math.max(0,Math.min(PH.length-1,ls('phase')||0)),w=null;
  const zeig=()=>{const p=PH[i];box.innerHTML=`<div data-nz="1" class="wz-ph" style="cursor:pointer;width:300px;border-radius:18px;padding:12px;text-align:center;background:${p.c}18;border:4px solid ${p.c}">
      <svg viewBox="0 0 100 100" width="150" height="150">${p.i(p.c)}</svg><div style="font-size:30px;font-weight:700;color:${p.c};line-height:1.15">${p.n}</div><div style="font-size:20px;margin-top:6px">${p.r}</div></div>
    <div class="wz-row" style="justify-content:center;margin-top:10px"><button type="button" class="wz-k" data-d="-1" aria-label="vorige Phase">◀</button><span style="font-size:16px;color:#6b7078">${i+1} / ${PH.length}</span><button type="button" class="wz-k" data-d="1" aria-label="nächste Phase">▶</button></div>`;
    box.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{i=(i+ +b.dataset.d+PH.length)%PH.length;ls('phase',i);zeig();});
    box.querySelector('.wz-ph').onclick=()=>{i=(i+1)%PH.length;ls('phase',i);zeig();};};
  zeig();w=karte('phase','Arbeitsphase',box);return w;}
/* ===== Rechenrahmen ===== */
function rechenrahmen(){const box=h('div');let art=ls('rr')||20,summe=!!ls('rrs'),L=[],w=null;
  const bau=()=>{const zeilen=art===100?10:art===20?2:1,d=art===100?32:46,pad=18,lang=16*d,zh=d+8,extra=art===100?14:0;L=Array.from({length:zeilen},(_,r)=>L[r]||0).slice(0,zeilen);
    const breite=lang+2*pad,hoehe=zeilen*zh+extra+2*pad-8;let s=`<rect x="4" y="4" width="${breite-8}" height="${hoehe-8}" rx="10" fill="none" stroke="#a0703c" stroke-width="10"/>`;
    for(let r=0;r<zeilen;r++){const y=pad+r*zh+(r>=5?extra:0)+d/2;s+=`<line x1="${pad-6}" y1="${y}" x2="${breite-pad+6}" y2="${y}" stroke="#7a5a3a" stroke-width="3"/>`;
      for(let j=0;j<10;j++){const rot=j<5;s+=`<g class="wz-perle" data-nz="1" data-r="${r}" data-j="${j}"><circle r="${d/2-1.5}" fill="${rot?'#d93a2f':'#f7f3ea'}" stroke="${rot?'#9e241b':'#8f8778'}" stroke-width="2"/><ellipse cx="${-d*.14}" cy="${-d*.18}" rx="${d*.14}" ry="${d*.09}" fill="#fff" opacity=".55"/></g>`;}}
    box.innerHTML=`<div class="wz-row" style="margin-bottom:8px">${[10,20,100].map(a=>`<button type="button" class="wz-k" data-art="${a}" aria-pressed="${a===art}">${a}</button>`).join('')}<span style="flex:1"></span>
      <button type="button" class="wz-k" data-a="sum" aria-pressed="${summe}" title="Anzahl zeigen">Σ</button><button type="button" class="wz-k" data-a="neu" title="Alle Perlen zurück" aria-label="Alle Perlen zurück">↺</button></div>
      <div class="wz-zahl" style="font-size:40px;font-weight:700;text-align:center;min-height:48px;line-height:48px;${summe?'':'visibility:hidden'}"></div>
      <svg width="${breite}" height="${hoehe}" viewBox="0 0 ${breite} ${hoehe}" style="display:block">${s}</svg>`;
    const lage=()=>{box.querySelectorAll('.wz-perle').forEach(g=>{const r=+g.dataset.r,j=+g.dataset.j,y=pad+r*zh+(r>=5?extra:0)+d/2,x=j<L[r]?pad+j*d+d/2:pad+(6+j)*d+d/2;g.style.transform=`translate(${x}px,${y}px)`;});
      box.querySelector('.wz-zahl').textContent=L.reduce((a,b)=>a+b,0);ls('rrL',L);};
    box.querySelectorAll('.wz-perle').forEach(g=>g.addEventListener('click',()=>{const r=+g.dataset.r,j=+g.dataset.j;L[r]=j<L[r]?j:j+1;lage();}));
    box.querySelectorAll('[data-art]').forEach(b=>b.onclick=()=>{art=+b.dataset.art;ls('rr',art);L=[];bau();});
    box.querySelector('[data-a=sum]').onclick=()=>{summe=!summe;ls('rrs',summe);bau();};
    box.querySelector('[data-a=neu]').onclick=()=>{L=L.map(()=>0);lage();};
    box.querySelectorAll('.wz-perle').forEach(g=>g.style.transition='none');lage();requestAnimationFrame(()=>box.querySelectorAll('.wz-perle').forEach(g=>g.style.transition=''));if(w)w.passe();};
  L=(ls('rrL')||[]);bau();w=karte('rahmen','Rechenrahmen',box);return w;}
umschalten('timer',timer);umschalten('stopp',stoppuhr);umschalten('phase',phase);umschalten('rahmen',rechenrahmen);

/* ===== Start ===== */
const start=()=>{D.body.appendChild(base);D.body.appendChild(live);D.body.appendChild(tab);D.body.appendChild(bar);D.body.appendChild(fly);groesse();setzeModus(null);
  addEventListener('resize',groesse);
  window.Werkzeuge={auf,zu,get striche(){return S.length},get modus(){return modus},fenster:()=>W.map(w=>w.art),
  /* 19.12.: Striche, die auf einem Feld liegen, wandern beim Verschieben mit (r = Rechteck des Feldes) */
  mitnehmen(r){const drin=([x,y])=>x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;const L=S.filter(s=>s.pts.length&&s.pts.filter(drin).length/s.pts.length>=.6).map(s=>({s,o:s.pts.map(p=>[p[0],p[1]])}));
    return L.length?(dx,dy)=>{L.forEach(({s,o})=>{s.pts=o.map(p=>[p[0]+dx,p[1]+dy]);});neuMalen();}:null;}};};
if(D.body)start();else D.addEventListener('DOMContentLoaded',start);
}catch(e){}})();
