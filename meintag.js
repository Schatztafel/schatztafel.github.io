/* Mein Tag und Tafelmodus (20.12.2026): gemeinsame Daten für mein-tag.html und tafelmodus.html.
   Gespeichert wird nur im Browser (localStorage, Schlüssel schatz2-meintag) und im Mein-Tag-Link,
   den die Lehrkraft selbst aufbewahrt. Nichts davon liegt auf GitHub. */
(function(){
'use strict';
const KEY='schatz2-meintag', WAHL='schatz2-meintag-wahl';
const TAGE=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag'];
const ICONS=['🐚','🦦','🌊','🐬','🐠','🐙','🦀','🐳','⭐','🌈','☀️','🍎','🌻','🦊','🐻','🦉','🐝','🚀','🎄','📅'];
const REITER=[
  {k:'heute',icon:'📌',name:'Heute',lang:'Heute dran'},
  {k:'ts',icon:'☀️',name:'Tagesstart',home:'tagesstart.html'},
  {k:'start',icon:'🏠',name:'Startseite',hash:''},
  {k:'mat',icon:'📚',name:'Material',lang:'Materialien',hash:'liste'},
  {k:'fav',icon:'⭐',name:'Favoriten',hash:'favoriten'},
  {k:'std',icon:'📋',name:'Stunde',lang:'Meine Stunde',hash:'stunde'},
  {k:'zul',icon:'↩️',name:'Zuletzt',lang:'Zuletzt geöffnet'},
  {k:'tafel',icon:'✏️',name:'Tafel',lang:'Schreibtafel',home:'tafel.html'},
  {k:'timer',icon:'⏲️',name:'Timer',home:'timer.html'}
];
const STANDARD_REITER=['heute','ts','start','mat','fav','zul','tafel'];
const FACH_ICON={mathe:'🔢',deutsch:'📖',sachunterricht:'🌍',musik:'🎵',religion:'🕊️',allgemein:'⭐',spiele:'🎲'};
const FACH_NAME={mathe:'Mathe',deutsch:'Deutsch',sachunterricht:'Sachunterricht',musik:'Musik',religion:'Religion/Ethik',allgemein:'Allgemein',spiele:'Spiele'};
const TAGKEY='schatz2-heute-tag';

function leer(){return {v:2,p:TAGE.map((t,i)=>({id:'t'+(i+1),tag:i+1,name:'',icon:'',url:''})),reiter:STANDARD_REITER.slice(),leiste:'klapp',heute:{1:[],2:[],3:[],4:[],5:[]}}}
/* „Heute dran“ (20.12.): nur Seiten der Schatztafel – als Dateiname mit optionalem #… (Direktlink zu einer Übung) */
function adresse(roh){let s=String(roh||'').trim();if(!s)return '';
  try{const u=new URL(s,location.href);if(u.protocol==='https:'||u.protocol==='http:'||u.protocol==='file:'){if(u.host&&u.host!==location.host&&u.host!=='schatztafel.github.io')return '';s=u.pathname.split('/').pop()+u.hash}}catch(e){}
  return /^[a-z0-9-]+\.html(#[^\s<>"']*)?$/i.test(s)&&!/^(mein-tag|tafelmodus|praesentation)\.html/i.test(s)?s:''}
function eintrag(e){if(!e||typeof e!=='object')return null;const u=adresse(e.u);if(!u)return null;return {u,t:txt(e.t,80)||u,f:FACH_ICON[e.f]?e.f:''}}
function sauber(d){
  const n=leer();
  if(!d||typeof d!=='object')return n;
  const ps=Array.isArray(d.p)?d.p:[];
  for(let i=0;i<5;i++){const x=ps.find(q=>q&&q.tag===i+1);if(x)Object.assign(n.p[i],{name:txt(x.name,60),icon:ICONS.includes(x.icon)?x.icon:'',url:txt(x.url,600)})}
  let z=0;
  ps.filter(q=>q&&!q.tag).forEach(q=>{z++;n.p.push({id:typeof q.id==='string'&&/^x[a-z0-9]{1,20}$/.test(q.id)?q.id:'x'+Date.now().toString(36)+z,tag:0,name:txt(q.name,60),icon:ICONS.includes(q.icon)?q.icon:'',url:txt(q.url,600)})});
  if(Array.isArray(d.reiter))n.reiter=REITER.map(r=>r.k).filter(k=>d.reiter.includes(k));
  n.leiste=d.leiste==='fest'?'fest':'klapp';
  if(d.heute&&typeof d.heute==='object')for(let t=1;t<=5;t++)n.heute[t]=(Array.isArray(d.heute[t])?d.heute[t]:[]).map(eintrag).filter(Boolean).slice(0,20);
  if((d.v||1)<2&&Array.isArray(d.reiter)&&!n.reiter.includes('heute'))n.reiter=REITER.map(r=>r.k).filter(k=>k==='heute'||n.reiter.includes(k));
  return n;
}
function txt(s,n){return typeof s==='string'?s.trim().slice(0,n):''}
function laden(){try{const s=localStorage.getItem(KEY);return s?sauber(JSON.parse(s)):leer()}catch(e){return leer()}}
function speichern(d){try{localStorage.setItem(KEY,JSON.stringify(d));return true}catch(e){return false}}
function gespeichert(){try{return !!localStorage.getItem(KEY)}catch(e){return false}}

/* Link prüfen: Canva-Link → Einbettungsadresse …/view?embed; HTML-Einbettungscode geht auch. */
function pruefe(roh){
  let s=(roh||'').trim();
  if(!s)return {status:'leer'};
  if(s.includes('<')){const c=s.match(/https:\/\/[^"'\s<>]*canva\.com\/design\/[^"'\s<>]+/i),m=s.match(/(?:src|href)\s*=\s*["']([^"']+)["']/i);if(c)s=c[0].replace(/&amp;/g,'&');else if(m)s=m[1];}
  const m2=s.match(/https?:\/\/[^\s"'<>]+/i);if(m2)s=m2[0];
  let u;try{u=new URL(s)}catch(e){return {status:'fehler',text:'Das ist kein vollständiger Link. Er muss mit https:// beginnen.'}}
  if(u.protocol!=='https:')return {status:'fehler',text:'Bitte einen Link mit https:// verwenden.'};
  const h=u.hostname.toLowerCase();
  if(h==='canva.link'||h.endsWith('.canva.link'))return {status:'fehler',text:'Das ist ein Canva-Kurzlink. Den kann der Tafelmodus nicht öffnen. Bitte in Canva unter Teilen → Einbetten den Einbettungslink kopieren.'};
  if(h==='canva.com'||h.endsWith('.canva.com')){
    const m=u.pathname.match(/^\/design\/([A-Za-z0-9_-]+)(?:\/([A-Za-z0-9_-]+))?\/(edit|view|watch|present)?/);
    if(!m)return {status:'fehler',text:'Diesen Canva-Link erkenne ich nicht. Bitte in Canva unter Teilen → Einbetten den Einbettungslink kopieren.'};
    if(m[3]==='edit')return {status:'fehler',text:'Das ist ein Bearbeitungslink. Mit ihm könnte jeder Ihre Präsentation verändern. Bitte nicht verwenden, sondern unter Teilen → Einbetten den Einbettungslink kopieren.'};
    const tok=m[2]&&!['view','watch','present','edit'].includes(m[2])?m[2]+'/':'';
    return {status:'ok',canva:true,url:'https://www.canva.com/design/'+m[1]+'/'+tok+'view?embed'};
  }
  return {status:'ok',canva:false,url:u.href};
}

function heute(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function wochentag(){const w=new Date().getDay();return w>=1&&w<=5?w:1}  /* Wochenende: Montag vorbereiten */
function anzeigename(p){return p.name||(p.tag?TAGE[p.tag-1]:'Präsentation')}
function mitLink(d){return d.p.filter(p=>pruefe(p.url).status==='ok')}
function automatisch(d){
  const ok=mitLink(d);if(!ok.length)return null;
  const w=wochentag();
  for(let i=0;i<5;i++){const t=((w-1+i)%5)+1,p=ok.find(q=>q.tag===t);if(p)return p}
  return ok[0];
}
function auswahl(d){
  try{const w=JSON.parse(localStorage.getItem(WAHL)||'null');if(w&&w.datum===heute()){const p=d.p.find(q=>q.id===w.id);if(p&&pruefe(p.url).status==='ok')return p}}catch(e){}
  return automatisch(d);
}
function waehle(id){try{localStorage.setItem(WAHL,JSON.stringify({datum:heute(),id}))}catch(e){}}

/* Mein-Tag-Link: alle Präsentationen und Reiter in der Adresse (#t=…). Der Teil hinter # wird nie an einen Server geschickt. */
function b64(s){return btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')}
function unb64(s){s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';return decodeURIComponent(escape(atob(s)))}
function packen(d){return b64(JSON.stringify({v:1,p:d.p.filter(p=>p.url||p.name||!p.tag).map(p=>[p.tag,p.name,p.icon,p.url]),r:d.reiter,l:d.leiste,h:[1,2,3,4,5].map(t=>(d.heute&&d.heute[t]||[]).map(e=>[e.u,e.t,e.f]))}))}
function auspacken(s){
  try{const o=JSON.parse(unb64(s));if(!o||!Array.isArray(o.p))return null;
    return sauber({p:o.p.map(a=>({tag:Number(a[0])||0,name:a[1],icon:a[2],url:a[3]})),reiter:o.r,leiste:o.l,v:2,heute:Array.isArray(o.h)?{1:(o.h[0]||[]).map(a=>({u:a[0],t:a[1],f:a[2]})),2:(o.h[1]||[]).map(a=>({u:a[0],t:a[1],f:a[2]})),3:(o.h[2]||[]).map(a=>({u:a[0],t:a[1],f:a[2]})),4:(o.h[3]||[]).map(a=>({u:a[0],t:a[1],f:a[2]})),5:(o.h[4]||[]).map(a=>({u:a[0],t:a[1],f:a[2]}))}:null});}catch(e){return null}
}
function meinTagLink(d){return location.href.split('#')[0].replace(/[^\/]*$/,'')+'tafelmodus.html#t='+packen(d)}
function gleich(a,b){return packen(sauber(a))===packen(sauber(b))}

/* ---------- Heute dran: Tagesliste mit Änderungen nur für heute ---------- */
function tagAenderung(){try{const x=JSON.parse(localStorage.getItem(TAGKEY)||'null');if(x&&x.datum===heute())return {plus:(x.plus||[]).map(eintrag).filter(Boolean),weg:(x.weg||[]).filter(u=>typeof u==='string')}}catch(e){}return {plus:[],weg:[]}}
function tagSpeichern(a){try{localStorage.setItem(TAGKEY,JSON.stringify({datum:heute(),plus:a.plus,weg:a.weg}))}catch(e){}}
function heuteListe(d){const w=wochentag(),a=tagAenderung(),basis=(d.heute&&d.heute[w])||[];
  return {tag:w,liste:[...basis.filter(e=>!a.weg.includes(e.u)),...a.plus.filter(e=>!a.weg.includes(e.u)).map(e=>Object.assign({nurHeute:true},e))],weg:[...basis,...a.plus].filter(e=>a.weg.includes(e.u))}}
let MAT=null;
function materialien(){if(MAT)return MAT;MAT=fetch('index.html',{cache:'no-cache'}).then(r=>r.text()).then(t=>{const i=t.indexOf('const MATERIAL = ['),j=t.indexOf('\n];',i);if(i<0||j<0)return [];
  return new Function('return '+t.slice(i+17,j+3))().map(m=>({u:m.url,t:String(m.titel).replace(/<[^>]+>/g,'').replace(/&shy;|\u00ad/g,''),f:m.fach,k:m.klasse==='alle'?(m.stufe||'Klasse 1–4'):'Klasse '+m.klasse,i:String(m.info||'').split(' · ').filter(x=>x!=='Präsentation')[0]||'',s:[m.titel,m.info,FACH_NAME[m.fach]].join(' ')}))}).catch(()=>[]);return MAT}
const norm=x=>String(x).toLowerCase().replace(/&shy;|\u00ad/g,'').replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WCSS=`dialog.mt-w{border:none;border-radius:22px;width:min(760px,94vw);height:min(680px,88vh);max-height:88vh;padding:0;overflow:hidden;box-sizing:border-box;background:#faf9f5;color:#233f3c;font:16px 'Trebuchet MS',Arial,sans-serif;display:flex;flex-direction:column}
dialog.mt-w:not([open]){display:none}dialog.mt-w::backdrop{background:#1b2a28a0}
.mw-kopf{display:flex;align-items:center;gap:10px;padding:16px 20px 8px}.mw-kopf h2{margin:0;font-size:22px;flex:1}
.mt-w button{font:inherit;cursor:pointer;border:0;border-radius:12px;touch-action:manipulation}
.mw-zu{width:44px;height:44px;background:#eef2ef;font-size:20px}
.mw-such{margin:0 20px 8px;padding:12px 14px;border-radius:12px;border:1px solid #d7e2dc;font:inherit}
.mw-such{flex:0 0 auto}.mw-kopf{flex:0 0 auto}.mw-liste{overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 20px 10px;flex:1 1 auto;min-height:0;height:0}
.mw-liste h3{font-size:15px;letter-spacing:1px;text-transform:uppercase;color:#487967;margin:14px 0 6px}
.mw-liste .mw-m{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:#fff;border:1px solid #e3e8e2;padding:10px 12px;margin:0 0 6px}
.mw-m i{font-style:normal;font-size:22px}.mw-m b{flex:1}.mw-m small{color:#6b7f7a}
.mw-f{margin:8px 0;color:#b3402c;font-size:15px;font-weight:bold}.mw-lk{border-color:#2f8a5f !important;background:#e1f1e8 !important}
.mw-liste{padding-bottom:18px}`;
function waehler(titel,fertig){if(!document.getElementById('mt-w-css')){const st=document.createElement('style');st.id='mt-w-css';st.textContent=WCSS;document.head.appendChild(st)}
  const dl=document.createElement('dialog');dl.className='mt-w';
  dl.innerHTML=`<div class="mw-kopf"><h2>${esc(titel)}</h2><button class="mw-zu" aria-label="Schließen">✕</button></div><input class="mw-such" type="search" placeholder="Namen suchen (z. B. Satz) oder 🔗 Direktlink einfügen" aria-label="Material suchen oder Direktlink einfügen" enterkeyhint="go"><div class="mw-liste">Materialien werden geladen …</div>`;
  document.body.appendChild(dl);dl.showModal();let liste=[];
  /* Ein Feld für beides (Rückmeldung 20.12.): Namen tippen filtert die Liste, ein Link zeigt „Link übernehmen“ */
  const linkVon=q=>/https?:|\.html/i.test(q)?adresse(q):null;
  const zeig=roh=>{const q=String(roh||'').trim(),L=dl.querySelector('.mw-liste');
    if(/https?:|\.html/i.test(q)){const u=adresse(q);L.innerHTML=u?`<button class="mw-m mw-lk" data-link="${esc(u)}"><i>🔗</i><b>Diesen Link übernehmen</b><small>${esc(u)}</small></button>`:'<p class="mw-f">Das ist kein Link zu einer Seite der Schatztafel. Tippen Sie einen Namen ein oder kopieren Sie den 🔗-Link aus einer Übung.</p>';return}
    if(!liste.length){L.innerHTML='<p class="mw-f">Die Materialliste konnte nicht geladen werden. Bitte die Seite neu laden.</p>';return}
    const w=norm(q).split(/\s+/).filter(Boolean),t=liste.filter(m=>{const h=norm(m.s);return w.every(x=>h.includes(x))});
    L.innerHTML=Object.keys(FACH_NAME).map(f=>{const g=t.filter(m=>m.f===f);return g.length?`<h3>${FACH_NAME[f]}</h3>`+g.map(m=>`<button class="mw-m" data-u="${esc(m.u)}"><i>${FACH_ICON[f]}</i><b>${esc(m.t)}</b><small>${esc(m.k)}</small></button>`).join(''):''}).join('')||'<p>Keine Treffer. Versuchen Sie ein anderes Wort.</p>'};
  materialien().then(l=>{liste=l;zeig(dl.querySelector('.mw-such').value)});
  const linkNehmen=u=>{const datei=u.split('#')[0],m=liste.find(x=>x.u.split('#')[0]===datei);zu();fertig({u,t:m?(u.includes('#')&&!m.u.includes('#')?m.t+' – Übung':m.t):datei.replace('.html',''),f:m?m.f:''})};
  const zu=()=>{dl.close();dl.remove()};
  dl.addEventListener('click',e=>{if(e.target===dl||e.target.closest('.mw-zu'))return zu();const b=e.target.closest('.mw-m');
    if(b&&b.dataset.link)return linkNehmen(b.dataset.link);
    if(b){const m=liste.find(x=>x.u===b.dataset.u);zu();fertig({u:m.u,t:m.t,f:m.f});return}});
  const such=dl.querySelector('.mw-such');such.addEventListener('input',e=>zeig(e.target.value));
  such.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const b=dl.querySelector('.mw-liste .mw-m');if(b)b.click()}});
  dl.addEventListener('cancel',e=>{e.preventDefault();zu()});
  setTimeout(()=>dl.querySelector('.mw-such').focus(),50)}

window.MeinTag={KEY,TAGE,ICONS,REITER,STANDARD_REITER,FACH_ICON,FACH_NAME,adresse,eintrag,tagAenderung,tagSpeichern,heuteListe,materialien,waehler,heute,leer,laden,speichern,gespeichert,pruefe,anzeigename,mitLink,automatisch,auswahl,waehle,wochentag,packen,auspacken,meinTagLink,gleich};
})();
