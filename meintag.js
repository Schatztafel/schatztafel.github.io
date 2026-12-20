/* Mein Tag und Tafelmodus (20.12.2026): gemeinsame Daten für mein-tag.html und tafelmodus.html.
   Gespeichert wird nur im Browser (localStorage, Schlüssel schatz2-meintag) und im Mein-Tag-Link,
   den die Lehrkraft selbst aufbewahrt. Nichts davon liegt auf GitHub. */
(function(){
'use strict';
const KEY='schatz2-meintag', WAHL='schatz2-meintag-wahl';
const TAGE=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag'];
const ICONS=['🐚','🦦','🌊','🐬','🐠','🐙','🦀','🐳','⭐','🌈','☀️','🍎','🌻','🦊','🐻','🦉','🐝','🚀','🎄','📅'];
const REITER=[
  {k:'ts',icon:'☀️',name:'Tagesstart',home:'tagesstart.html'},
  {k:'start',icon:'🏠',name:'Startseite',hash:''},
  {k:'mat',icon:'📚',name:'Material',lang:'Materialien',hash:'liste'},
  {k:'fav',icon:'⭐',name:'Favoriten',hash:'favoriten'},
  {k:'std',icon:'📋',name:'Stunde',lang:'Meine Stunde',hash:'stunde'},
  {k:'zul',icon:'↩️',name:'Zuletzt',lang:'Zuletzt geöffnet'},
  {k:'tafel',icon:'✏️',name:'Tafel',lang:'Schreibtafel',home:'tafel.html'},
  {k:'timer',icon:'⏲️',name:'Timer',home:'timer.html'}
];
const STANDARD_REITER=['ts','start','mat','fav','zul','tafel'];

function leer(){return {v:1,p:TAGE.map((t,i)=>({id:'t'+(i+1),tag:i+1,name:'',icon:'',url:''})),reiter:STANDARD_REITER.slice(),leiste:'klapp'}}
function sauber(d){
  const n=leer();
  if(!d||typeof d!=='object')return n;
  const ps=Array.isArray(d.p)?d.p:[];
  for(let i=0;i<5;i++){const x=ps.find(q=>q&&q.tag===i+1);if(x)Object.assign(n.p[i],{name:txt(x.name,60),icon:ICONS.includes(x.icon)?x.icon:'',url:txt(x.url,600)})}
  let z=0;
  ps.filter(q=>q&&!q.tag).forEach(q=>{z++;n.p.push({id:typeof q.id==='string'&&/^x[a-z0-9]{1,20}$/.test(q.id)?q.id:'x'+Date.now().toString(36)+z,tag:0,name:txt(q.name,60),icon:ICONS.includes(q.icon)?q.icon:'',url:txt(q.url,600)})});
  if(Array.isArray(d.reiter))n.reiter=REITER.map(r=>r.k).filter(k=>d.reiter.includes(k));
  n.leiste=d.leiste==='fest'?'fest':'klapp';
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
function packen(d){return b64(JSON.stringify({v:1,p:d.p.filter(p=>p.url||p.name||!p.tag).map(p=>[p.tag,p.name,p.icon,p.url]),r:d.reiter,l:d.leiste}))}
function auspacken(s){
  try{const o=JSON.parse(unb64(s));if(!o||!Array.isArray(o.p))return null;
    return sauber({p:o.p.map(a=>({tag:Number(a[0])||0,name:a[1],icon:a[2],url:a[3]})),reiter:o.r,leiste:o.l});}catch(e){return null}
}
function meinTagLink(d){return location.href.split('#')[0].replace(/[^\/]*$/,'')+'tafelmodus.html#t='+packen(d)}
function gleich(a,b){return packen(sauber(a))===packen(sauber(b))}

window.MeinTag={KEY,TAGE,ICONS,REITER,STANDARD_REITER,leer,laden,speichern,gespeichert,pruefe,anzeigename,mitLink,automatisch,auswahl,waehle,wochentag,packen,auspacken,meinTagLink,gleich};
})();
