/* Musik im Timer (Wunsch 20.12.2026): Konzentration, Entspannung, Fröhlich, Meeresrauschen oder ohne.
   Die Musik erzeugt der Browser selbst (Web Audio) – keine Dateien, keine Lizenzen, kein Internet nötig.
   Dazu ein dumpfes Ticken in den letzten 3 Sekunden. Das Endsignal bleibt das der Timer.
   Wird von shared.js nachgeladen; der Timer der Werkzeugleiste wird automatisch erkannt,
   timer.html ruft stMusik.status() selbst auf. */
(function(){
'use strict';
if(window.stMusik)return;
const BILDER=true; /* Symbole bilder/musik/<art>.webp von ChatGPT (20.12.) */
const ARTEN=[['ohne','🔇','Ohne Musik'],['fokus','🎯','Konzentration'],['ruhe','🌿','Entspannung'],['froh','😊','Fröhlich'],['meer','🌊','Meeresrauschen']];
const VOLS=[[1,'🔈','leise',.45],[2,'🔉','mittel',.75],[3,'🔊','laut',1.1]];
const KEY='st-musik';
let wahl={art:'ohne',vol:2};try{const w=JSON.parse(localStorage.getItem(KEY)||'null');if(w&&ARTEN.some(a=>a[0]===w.art))wahl={art:w.art,vol:[1,2,3].includes(w.vol)?w.vol:2}}catch(e){}
const sichern=()=>{try{localStorage.setItem(KEY,JSON.stringify(wahl))}catch(e){}};

/* ---------- Klangbausteine ---------- */
const hz=m=>440*Math.pow(2,(m-69)/12);
let RAUSCH=null;
function rauschen(a){if(RAUSCH&&RAUSCH.sampleRate===a.sampleRate)return RAUSCH;const n=a.sampleRate*4,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);let l=0;
  for(let i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.2}RAUSCH=b;return b}
function flaeche(a,out,f,t,dur,o){o=Object.assign({typ:'triangle',att:2,rel:2.5,g:.09,cut:900,det:6},o);
  const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.cut;lp.Q.value=.4;
  const v=a.createGain();v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(o.g,t+o.att);v.gain.setValueAtTime(o.g,t+Math.max(o.att,dur-o.rel));v.gain.linearRampToValueAtTime(0,t+dur);
  for(const dt of [-o.det,o.det]){const s=a.createOscillator();s.type=o.typ;s.frequency.value=f;s.detune.value=dt;s.connect(lp);s.start(t);s.stop(t+dur+.05)}
  lp.connect(v);v.connect(out)}
function glocke(a,out,f,t,g,dec){[[1,1],[2.76,.35],[5.4,.12]].forEach(([m,amp],k)=>{const s=a.createOscillator();s.type='sine';s.frequency.value=f*m;const v=a.createGain();
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g*amp,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+dec/(k+1));s.connect(v);v.connect(out);s.start(t);s.stop(t+dec+.1)})}
function zupf(a,out,f,t,g,dec){[[1,1],[4,.22],[9.2,.05]].forEach(([m,amp],k)=>{const s=a.createOscillator();s.type='sine';s.frequency.value=f*m;const v=a.createGain();
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(g*amp,t+.006);v.gain.exponentialRampToValueAtTime(.0001,t+dec/(k*3+1));s.connect(v);v.connect(out);s.start(t);s.stop(t+dec+.05)})}
const zuf=l=>l[Math.floor(Math.random()*l.length)];

/* Jede Musik besteht aus Abschnitten gleicher Länge T; teil() plant einen Abschnitt ab Zeitpunkt t. */
const MUSIK={
  fokus:{T:8,teil(a,out,t,i){const P=[[48,55,59,64],[45,52,55,60],[41,48,52,57],[43,50,55,59]][i%4];
    P.forEach(m=>flaeche(a,out,hz(m),t,10.5,{g:.075,cut:850}));flaeche(a,out,hz(P[0]-12),t,10.5,{typ:'sine',g:.09,cut:400});
    const pen=[72,74,76,79,81,84];[1.5+Math.random()*2,5+Math.random()*2].forEach(d=>glocke(a,out,hz(zuf(pen)),t+d,.05,3.2))}},
  ruhe:{T:12,teil(a,out,t,i){const P=[[45,52,57,60,64],[41,48,53,57,60],[43,50,55,59,62],[40,47,52,55,59]][i%4];
    P.forEach(m=>flaeche(a,out,hz(m),t,15,{typ:'sine',g:.07,cut:650,att:4,rel:4,det:4}));
    if(i%2===0)glocke(a,out,hz(zuf([64,67,69,72,76])),t+3+Math.random()*5,.04,5)}},
  froh:{T:60/104*4,teil(a,out,t,i){const b=60/104,A=[[48,52,55],[43,47,50],[45,48,52],[41,45,48]][i%4],
    M=[[0,2,4,2,7,4,2,null],[4,null,2,0,2,4,7,null],[7,4,2,4,0,null,2,4],[2,4,7,9,7,4,2,null]][(i+Math.floor(i/4))%4],sk=[60,62,64,65,67,69,71,72,74,76];
    zupf(a,out,hz(A[0]-12),t,.3,.9);zupf(a,out,hz(A[2]-12),t+2*b,.25,.9);
    A.forEach(m=>flaeche(a,out,hz(m+12),t,4*b+.6,{g:.04,cut:1200,att:.2,rel:.5}));
    M.forEach((n,k)=>{if(n!==null)zupf(a,out,hz(sk[n]+(A[0]===41&&n===2?1:0)),t+k*b/2,.21,.55)})}},
  meer:{T:8,start(a,out,t){const q=a.createBufferSource();q.buffer=rauschen(a);q.loop=true;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=500;
    const w=a.createGain();w.gain.value=0;q.connect(lp);lp.connect(w);w.connect(out);q.start(t);this._q=q;this._lp=lp;this._w=w},
    teil(a,out,t){const d=6.5+Math.random()*3,h=.75+Math.random()*.4,w=this._w.gain,f=this._lp.frequency;
      w.setValueAtTime(.2,t);w.linearRampToValueAtTime(h,t+d*.45);w.linearRampToValueAtTime(.2,t+d);
      f.setValueAtTime(380,t);f.linearRampToValueAtTime(1300,t+d*.45);f.linearRampToValueAtTime(380,t+d);return d},
    stop(){try{this._q.stop()}catch(e){}}}
};

/* ---------- Abspielen ---------- */
let AC=null,lauf=null;const Orig=window.AudioContext||window.webkitAudioContext;
function ac(){if(!AC||AC.state==='closed')AC=new Orig();if(AC.state==='suspended')AC.resume();return AC}
/* Endsignal (20.12.): Manche Browser (v. a. Safari) spielen Töne nur aus einem Klangkanal, der beim Antippen entstanden ist.
   Das Endsignal der Timer entsteht erst am Ende der Zeit – darum bekommt es in dem Moment unseren schon freigeschalteten Kanal. */
let endeZeit=0;
if(Orig){const Geteilt=function(o){if(aktiv||Date.now()-endeZeit<4000){try{return ac()}catch(e){}}return new Orig(o)};Geteilt.prototype=Orig.prototype;
  try{window.AudioContext=Geteilt;if(window.webkitAudioContext)window.webkitAudioContext=Geteilt}catch(e){}}
document.addEventListener('pointerdown',e=>{if(e.target.closest&&e.target.closest('.wz-w [data-a=los],#bStart,.st-musik'))try{ac()}catch(_){}},true);
function zielLautst(){return .5*(VOLS.find(v=>v[0]===wahl.vol)||VOLS[1])[3]}
function start(){stopp(.3);if(wahl.art==='ohne')return;let a;try{a=ac()}catch(e){return}
  const art=Object.assign(Object.create(MUSIK[wahl.art]),{}),m=a.createGain();m.gain.setValueAtTime(0,a.currentTime);m.gain.linearRampToValueAtTime(zielLautst(),a.currentTime+2.5);m.connect(a.destination);
  const L={art,m,naechst:a.currentTime+.05,i:0};if(art.start)art.start(a,m,L.naechst);
  const plane=()=>{while(L.naechst<a.currentTime+1.5){const d=art.teil(a,m,L.naechst,L.i++);L.naechst+=d||art.T}};plane();L.iv=setInterval(plane,300);lauf=L}
function stopp(fade){if(!lauf)return;const L=lauf,a=AC;lauf=null;clearInterval(L.iv);const g=L.m.gain;g.cancelScheduledValues(a.currentTime);g.setValueAtTime(g.value,a.currentTime);g.linearRampToValueAtTime(0,a.currentTime+(fade||.6));
  setTimeout(()=>{if(L.art.stop)L.art.stop();try{L.m.disconnect()}catch(e){}},(fade||.6)*1000+200)}
function leiser(faktor){if(!lauf)return;const a=AC,g=lauf.m.gain;g.cancelScheduledValues(a.currentTime);g.setValueAtTime(g.value,a.currentTime);g.linearRampToValueAtTime(zielLautst()*faktor,a.currentTime+.4)}
let tocks=0;function tock(){tocks++;let a;try{a=ac()}catch(e){return}const t=a.currentTime+.01,s=a.createOscillator(),v=a.createGain();s.type='sine';s.frequency.setValueAtTime(200,t);s.frequency.exponentialRampToValueAtTime(115,t+.14);
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.5,t+.004);v.gain.exponentialRampToValueAtTime(.0008,t+.2);s.connect(v);v.connect(a.destination);s.start(t);s.stop(t+.22);
  const n=a.createBufferSource();n.buffer=rauschen(a);const bp=a.createBiquadFilter();bp.type='bandpass';bp.frequency.value=650;bp.Q.value=2.5;const nv=a.createGain();
  nv.gain.setValueAtTime(.5,t);nv.gain.exponentialRampToValueAtTime(.001,t+.045);n.connect(bp);bp.connect(nv);nv.connect(a.destination);n.start(t,Math.random()*2,.06)}

/* ---------- Zustand der Timer ---------- */
let quelle=null,aktiv=false,letzt=null;
function status(q,laeuft,rest,ticken){rest=Math.max(0,Math.ceil(rest||0));
  if(laeuft){quelle=q;if(!aktiv){aktiv=true;start()}
    if(rest<=3&&rest>=1){if(rest!==letzt){letzt=rest;if(ticken!==false)tock();if(rest===3)leiser(.4)}}else letzt=null}
  else if(q===quelle&&aktiv){aktiv=false;letzt=null;if(rest<=0)endeZeit=Date.now();stopp(rest<=0?2.5:.5)}}

/* ---------- Auswahl ---------- */
const css=`.st-musik{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;margin-top:10px}
.st-musik .st-ml{font-weight:700;font-size:15px;margin-right:2px;color:#3b4a48}
.st-musik button{width:46px;height:46px;padding:0;border:2px solid #e3ddd1;border-radius:13px;background:#fff;cursor:pointer;display:grid;place-items:center;font-size:24px;line-height:1;touch-action:manipulation}
.st-musik button img{width:34px;height:34px;object-fit:contain;pointer-events:none}
.st-musik button[aria-pressed=true]{border-color:#2f8a5f;background:#e1f1e8;box-shadow:0 0 0 2px #2f8a5f33}
.st-musik .st-mv{width:auto;padding:0 10px;font-size:15px;font-weight:700;gap:6px;display:flex;align-items:center}.st-musik .st-mv svg{width:40px;height:26px;pointer-events:none}.st-musik.klein .st-mv{width:auto;padding:0 6px}.st-musik.klein .st-mv svg{width:42px;height:28px}.st-musik.gross .st-mv svg{width:48px;height:32px}
.st-musik.klein{max-width:100%;margin:10px auto 0;gap:4px}.st-musik.klein button{width:38px;height:38px;font-size:20px;border-radius:11px}.st-musik.klein button img{width:28px;height:28px}.st-musik.klein .st-ml{font-size:13px}
.st-musik.gross button{width:58px;height:58px;font-size:30px}.st-musik.gross button img{width:44px;height:44px}.st-musik.gross .st-mv{width:auto;font-size:17px}`;
function cssEin(){if(document.getElementById('st-musik-css'))return;const s=document.createElement('style');s.id='st-musik-css';s.textContent=css;document.head.appendChild(s)}
const alle=new Set();
function zeichne(el){const v=VOLS.find(x=>x[0]===wahl.vol)||VOLS[1];
  el.innerHTML='<span class="st-ml">Musik:</span>'+ARTEN.map(([k,emo,name])=>`<button type="button" data-art="${k}" title="${name}" aria-label="${name}" aria-pressed="${wahl.art===k}">${BILDER?`<img src="bilder/musik/${k}.webp" alt="" onerror="this.replaceWith(document.createTextNode('${emo}'))">`:emo}</button>`).join('')
    +`<button type="button" class="st-mv" title="Lautstärke: ${v[2]} (antippen zum Ändern)" aria-label="Lautstärke: ${v[2]}">${volSvg(v[0])}${el.dataset.klein?'':'<span>'+v[2]+'</span>'}</button>`}
/* Lautstärke als Balken: so viele grüne Balken, wie laut es ist (Wunsch 20.12.) */
function volSvg(n){return `<svg viewBox="0 0 46 30" aria-hidden="true"><path d="M2 11h6l8-7v22l-8-7H2z" fill="#3b4a48"/>${[1,2,3].map(i=>`<rect x="${18+i*7}" y="${24-i*7}" width="5" height="${i*7+2}" rx="1.5" fill="${i<=n?'#2f8a5f':'#d5dcd8'}"/>`).join('')}</svg>`}
function ui(container,opt){cssEin();const el=document.createElement('div');el.className='st-musik'+(opt&&opt.gross?' gross':'')+(opt&&opt.klein?' klein':'');el.dataset.klein=opt&&opt.klein?'1':'';container.appendChild(el);alle.add(el);zeichne(el);
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
    if(b.dataset.art){wahl.art=b.dataset.art;sichern();if(aktiv){if(wahl.art==='ohne')stopp(.6);else start()}}
    else{wahl.vol=wahl.vol%3+1;sichern();if(lauf)leiser(letzt?.4:1)}
    alle.forEach(x=>document.contains(x)?zeichne(x):alle.delete(x))});
  return el}

/* ---------- Timer der Werkzeugleiste ---------- */
function werkzeugTimer(){for(const w of document.querySelectorAll('.wz-w')){if(w.__musik)continue;const tort=w.querySelector('.wz-tort'),los=w.querySelector('[data-a=los]'),tz=w.querySelector('.wz-tz');if(!tort||!los||!tz)continue;
    w.__musik=1;const reihe=los.closest('.wz-row');ui(reihe.parentNode,{klein:true});
    const pr=()=>{if(!document.contains(w))return status('wz',false,1);const m=tz.textContent.trim().match(/^(\d+):(\d\d)$/);status('wz',los.textContent.trim()==='Pause',m?+m[1]*60+ +m[2]:0)};
    new MutationObserver(pr).observe(w,{subtree:true,childList:true,characterData:true})}
  if(quelle==='wz'&&aktiv&&![...document.querySelectorAll('.wz-w')].some(w=>w.__musik))status('wz',false,1)}
new MutationObserver(werkzeugTimer).observe(document.body,{childList:true});werkzeugTimer();

window.stMusik={ui,status,arten:ARTEN,_musik:MUSIK,_wahl:()=>wahl,_info:()=>({aktiv,quelle,tocks,lauf:!!lauf}),_ac:()=>AC};
})();
