/* ===== Zähne – Inhalte (Sachunterricht Klasse 2) =====
   Begriffe: Schneidezähne, Eckzähne, Backenzähne (so sagt die Lehrkraft; „Mahlzähne“ nur als Zusatzwort).
   Fakten geprüft 06.12.2026: Milchgebiss 20 Zähne (je Kiefer 4 Schneide-, 2 Eck-, 4 Backenzähne),
   bleibendes Gebiss 32 (mit 4 Weisheitszähnen), erster bleibender Zahn meist der Backenzahn hinter der
   Milchzahnreihe (5–7 Jahre), Putzen ab dem ersten Zahn 2 × täglich, 2–3 Minuten, Zahnpasta mit Fluorid. */
/* Farben wie auf den Bildkarten der Klasse (Wunsch 06.12.): Schneidezahn grau, Eckzahn gelb, vorderer Backenzahn grün, hinterer Backenzahn blau */
const ZF={S:{n:'Schneidezahn',pl:'Schneidezähne',c:'#525c5a',bg:'#e4e8e7',f:'#77837f'},E:{n:'Eckzahn',pl:'Eckzähne',c:'#8a6a00',bg:'#f7efcc',f:'#e2cc78'},B:{n:'Backenzahn',pl:'Backenzähne',c:'#2a6aa3',bg:'#dcebf7',f:'#8fc0e3'}};
const ZT={S:'S',E:'E',b:'B',V:'B',M:'B',W:'B'};
const LIN='#2b2b2b',KR='#fbf6ea',VB='#8fbf96',WB='#6a9cc6';
let ZID=0;const f1=v=>Math.round(v*10)/10;
/* Seitenansicht eines Zahns (Krone oben, Wurzel unten), eigene Zeichnung im Handzeichen-Stil:
   ein Umriss, die Kronengrenze als geschwungene Linie, flache Farbe */
const ZP={
 S:{p:'M64 150C58 120 54 80 56 50C56 40 64 36 72 37C90 34 112 34 128 37C138 38 144 42 144 52C144 82 140 120 134 150C132 200 120 250 106 292C102 300 96 300 94 292C82 250 68 200 64 150Z',k:[62,144,86,162,114,162,136,144],d:'M76 45C86 42 94 42 100 45C106 42 114 42 124 45',g:'M68 58Q66 82 70 106'},
 E:{p:'M66 150C58 128 54 108 60 92C66 76 77 58 89 46C98 36 115 33 123 43C133 56 141 71 144 88C147 107 142 128 134 150C132 210 120 270 104 316C100 324 92 322 92 314C84 260 70 210 66 150Z',k:[64,144,88,160,114,160,136,144],d:'',g:'M72 98Q76 80 90 62'},
 B:{p:'M52 150C40 120 36 82 44 58C50 40 70 34 84 40C92 44 108 44 116 40C130 34 152 40 158 58C166 82 162 120 150 150C150 200 146 250 136 290C133 300 120 300 118 290C114 250 112 215 104 205C98 198 92 200 88 208C82 225 80 260 76 288C74 300 60 300 58 290C50 250 50 200 52 150Z',k:[50,146,80,166,124,166,152,146],d:'M82 47C90 55 106 55 116 47M98 53L100 62',g:'M54 74Q51 94 57 114'},
 V:{p:'M64 150C54 120 52 84 60 62C66 44 84 36 98 44C110 36 134 42 140 62C148 86 146 120 136 150C136 200 124 260 108 300C104 308 96 308 94 300C80 260 66 200 64 150Z',k:[62,146,86,162,116,162,138,146],d:'M86 51C94 57 106 57 114 51',g:'M68 74Q65 94 71 114'}};
function zahn(t,o={}){const P=ZP[t],w=o.w||150,ty=ZT[t]||t,fill=o.fill||(o.weiss?'rgba(255,255,255,.16)':o.farbe?(t==='V'?VB:ZF[ty].f):KR),st=o.weiss?'#fff':LIN;
  const vb=o.ohneW?[0,18,200,146]:[0,16,200,312],h=Math.round(w*vb[3]/vb[2]),[x1,y1,c1x,c1y,c2x,c2y,x2,y2]=P.k,kl=`M${x1} ${y1}C${c1x} ${c1y} ${c2x} ${c2y} ${x2} ${y2}`;
  let s=`<svg class="zs" viewBox="${vb.join(' ')}" width="${w}" height="${h}"${o.ohneW?' style="overflow:hidden"':''} aria-hidden="true">`;
  if(o.zf)s+='<path d="M0 150Q50 140 100 154Q150 140 200 150L200 330L0 330Z" fill="#f6b9be" opacity=".85"/>';
  s+=`<path d="${P.p}" fill="${fill}"/>`;
  if(o.wHl){const id='zc'+(++ZID);s+=`<clipPath id="${id}"><path d="M0 330L0 ${y1}L${x1} ${y1}C${c1x} ${c1y} ${c2x} ${c2y} ${x2} ${y2}L200 ${y2}L200 330Z"/></clipPath><path d="${P.p}" fill="#f4e3b9" clip-path="url(#${id})"/>`;}
  if(!o.weiss)s+=`<path d="${P.g}" stroke="#fff" stroke-width="8" stroke-linecap="round" fill="none" opacity=".75"/>`;
  s+=`<path d="${P.p}" fill="none" stroke="${st}" stroke-width="${o.weiss?7:4.5}" stroke-linejoin="round"/><path d="${kl}" fill="none" stroke="${st}" stroke-width="${o.weiss?5:3.5}" stroke-linecap="round"/>`;
  if(P.d)s+=`<path d="${P.d}" fill="none" stroke="${st}" stroke-width="${o.weiss?4:2.5}" stroke-linecap="round"/>`;
  return s+'</svg>';}
/* Gebiss von oben (Zahnbogen), Oberkiefer oben, Unterkiefer unten */
const GEO={};
const kurve=(p,zu)=>{/* Catmull-Rom durch Punkte */const n=p.length;let d=`M${f1(p[0][0])} ${f1(p[0][1])}`;
  for(let i=0;i<n-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],e=p[Math.min(n-1,i+2)];
    d+=`C${f1(b[0]+(c[0]-a[0])/6)} ${f1(b[1]+(c[1]-a[1])/6)} ${f1(c[0]-(e[0]-b[0])/6)} ${f1(c[1]-(e[1]-b[1])/6)} ${f1(c[0])} ${f1(c[1])}`;}return d;};
function gebissGeo(art){if(GEO[art])return GEO[art];
  const bl=art==='bleibend',we=art==='wechsel',half=bl?['S','S','E','V','V','M','M','W']:we?['S','S','E','b','b','M']:['S','S','E','b','b'];
  const DIM={S:[30,22],E:[29,30],b:[38,37],V:[31,33],M:[42,41],W:[38,37]};
  const a=bl?140:we?118:112,b=bl?205:we?172:150,TM=1.62,N=360,pts=[];let L=0;
  for(let k=0;k<=N;k++){const th=TM*k/N,x=a*Math.sin(th),y=b*(1-Math.cos(th));if(k)L+=Math.hypot(x-pts[k-1][0],y-pts[k-1][1]);pts.push([x,y,L,th]);}
  const gap=2.5,need=half.reduce((s,t)=>s+DIM[t][0]+gap,0),sc=L/need;
  const at=s=>{let k=pts.findIndex(p=>p[2]>=s);if(k<0)k=N;const p=pts[k];return [p[0],p[1],Math.atan2(b*Math.sin(p[3]),a*Math.cos(p[3]))*180/Math.PI];};
  const dmax=Math.max(...half.map(t=>DIM[t][1]))*sc,archH=b*(1-Math.cos(TM))+dmax,top=dmax*0.7+12,gapJ=30,bul=22,H=Math.round(2*(archH+bul)+gapJ);
  const W=Math.round(2*(a*Math.sin(TM)+dmax*.85)+16),cx=W/2;
  const yF={1:top,'-1':H-top};const teeth=[];let i=0;
  [1,-1].forEach(sy=>{let s=gap/2*sc;half.forEach((t,j)=>{const w=DIM[t][0]*sc,d=DIM[t][1]*sc,c=s+w/2;s+=w+gap*sc;const [px,py,ang]=at(c);
    [-1,1].forEach(sx=>teeth.push({i:i++,t,typ:ZT[t],sx,sy,x:cx+sx*px,y:yF[sy]+sy*py,ang,w,d,j}));});});
  /* Mundraum: Fläche hinter den Zähnen, außen um die Zähne herum */
  const mund=sy=>{const zs=teeth.filter(z=>z.sy===sy).sort((p,q)=>(p.sx*(p.j+.5))-(q.sx*(q.j+.5)));
    const hinten=z=>{const r=z.ang*Math.PI/180,dx=z.sx*Math.cos(r),dy=z.sy*Math.sin(r),q=zPunkt(z,-1,6);return [q[0]+dx*(z.w/2+4),q[1]+dy*(z.w/2+4)];};
    const p=[hinten(zs[0]),...zs.map(z=>zPunkt(z,-1,6)),hinten(zs[zs.length-1])],l=p[0],r=p[p.length-1],yb=Math.max(l[1]*sy,r[1]*sy)*sy;
    return kurve(p)+`C${f1(r[0]+6)} ${f1(yb+sy*bul*1.7)} ${f1(l[0]-6)} ${f1(yb+sy*bul*1.7)} ${f1(l[0])} ${f1(l[1])}Z`;};
  return GEO[art]={art,teeth,H,W,dmax,yF,mund,half,b,cx};}
/* Punkt neben einem Zahn: seite -1 außen, +1 innen */
function zPunkt(z,seite,extra=4){const r=z.ang*Math.PI/180,nx=-Math.sin(r)*z.sx,ny=Math.cos(r)*z.sy,off=z.d/2+extra;return [z.x+nx*off*seite,z.y+ny*off*seite];}
function zForm(t,w,d,i){const x=w/2,y=d/2,q=.82;
  if(t==='S')return [`M${-x} ${-y*.45}C${-x} ${-y} ${-x*.55} ${-y} 0 ${-y}C${x*.55} ${-y} ${x} ${-y} ${x} ${-y*.45}C${x} ${y*.25} ${x*.55} ${y} 0 ${y}C${-x*.55} ${y} ${-x} ${y*.25} ${-x} ${-y*.45}Z`,''];
  if(t==='E')return [`M${-x} ${y*.1}C${-x} ${-y*.55} ${-x*.6} ${-y*.9} ${-x*.12} ${-y*1.02}Q0 ${-y*1.08} ${x*.12} ${-y*1.02}C${x*.6} ${-y*.9} ${x} ${-y*.55} ${x} ${y*.1}C${x} ${y*.75} ${x*.55} ${y} 0 ${y}C${-x*.55} ${y} ${-x} ${y*.75} ${-x} ${y*.1}Z`,''];
  const sq=`M${-x} 0C${-x} ${-y*q} ${-x*q} ${-y} 0 ${-y}C${x*q} ${-y} ${x} ${-y*q} ${x} 0C${x} ${y*q} ${x*q} ${y} 0 ${y}C${-x*q} ${y} ${-x} ${y*q} ${-x} 0Z`;
  if(t==='V')return [sq,`M${-x*.42} ${-y*.04}C${-x*.12} ${y*.16} ${x*.12} ${-y*.16} ${x*.42} ${y*.04}`];
  const k=i%2?1:-1;return [sq,`M${x*.04*k} ${-y*.46}L${x*.06*k} ${-y*.02}L${-x*.42} ${y*.34}M${x*.06*k} ${-y*.02}L${x*.44} ${y*.28}`];}
function gebiss(o={}){const G=gebissGeo(o.art||'milch'),hl=o.hl,hj=o.hlJ||'beide',inJ=sy=>hj==='beide'||(hj==='oben'?sy===1:sy===-1);
  const jaws=o.kiefer==='oben'?[1]:o.kiefer==='unten'?[-1]:[1,-1];
  const vh=jaws.length===1?Math.round(G.H/2):G.H,y0=o.kiefer==='unten'?G.H-vh:0;let w=o.w||600,h=Math.round(w*vh/G.W);if(o.h){h=o.h;w=Math.round(h*G.W/vh);}
  let s=`<svg class="gb${o.tap?' tap':''}" ${o.id?`id="${o.id}"`:''} viewBox="0 ${f1(y0)} ${G.W} ${vh}" width="${w}" height="${h}" aria-hidden="true">`;
  jaws.forEach(sy=>{s+=`<path d="${G.mund(sy)}" fill="#f5a9ab"/>`;});
  if(hl==='A'||hl==='I')jaws.filter(inJ).forEach(sy=>{const zs=G.teeth.filter(z=>z.sy===sy).sort((p,q)=>(p.sx*(p.j+.5))-(q.sx*(q.j+.5)));
    s+=`<path d="${kurve(zs.map(z=>zPunkt(z,hl==='A'?-1:1,6)))}" stroke="#ffd000" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;});
  G.teeth.filter(z=>jaws.includes(z.sy)&&z.i===o.fehlt).forEach(z=>{s+=`<g transform="translate(${f1(z.x)} ${f1(z.y)}) scale(${z.sx} ${z.sy}) rotate(${f1(z.ang)})"><path d="${zForm(z.t,z.w,z.d,z.i)[0]}" fill="rgba(255,255,255,.5)" stroke="#6b6155" stroke-width="3" stroke-dasharray="6 4"/></g>`;});
  G.teeth.filter(z=>jaws.includes(z.sy)&&z.i!==o.fehlt).forEach(z=>{const [d,fis]=zForm(z.t,z.w,z.d,z.i),gelb=(hl==='K'&&z.typ==='B'&&inJ(z.sy))||z.i===o.mark||(o.markT&&z.t===o.markT);
    const fill=gelb?'#ffe14d':o.farbe?(z.t==='V'?VB:z.t==='W'?WB:ZF[z.typ].f):KR;
    s+=`<g class="zn" data-i="${z.i}" data-t="${z.typ}" data-s="${z.t}" transform="translate(${f1(z.x)} ${f1(z.y)}) scale(${z.sx} ${z.sy}) rotate(${f1(z.ang)})"><path class="zk" d="${d}" fill="${fill}" stroke="${LIN}" stroke-width="${gelb&&hl!=='K'?4:2.6}"${z.t==='W'?' stroke-dasharray="5 4"':''}/>${fis?`<path d="${fis}" stroke="${LIN}" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`:''}</g>`;});
  if(o.beschr!==false)jaws.forEach(sy=>{s+=`<text x="${f1(G.cx)}" y="${f1(G.yF[sy]+sy*G.b*.55+7)}" text-anchor="middle" font-size="${G.art==='milch'?19:22}" font-weight="700" fill="#9c3f4a" opacity=".8" font-family="AndikaL,Arial">${sy===1?'Oberkiefer':'Unterkiefer'}</text>`;});
  return s+(o.extra||'')+'</svg>';}
/* kleine Zeichnungen */
const BUERSTE=(w=260,c='#2f9e4f')=>`<svg class="zs" viewBox="0 0 260 96" width="${w}" height="${Math.round(w*96/260)}" aria-hidden="true"><path d="M10 58C10 52 14 50 20 50L82 50C90 50 96 52 104 54L240 56C250 56 254 60 254 64C254 69 250 72 240 72L104 74C96 76 90 78 82 78L20 78C14 78 10 74 10 68Z" fill="${c}" stroke="${LIN}" stroke-width="3.5" stroke-linejoin="round"/><path d="M118 62L232 63" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5"/>${Array.from({length:10},(_,k)=>`<path d="M${17+k*6.4} 50L${16+k*6.4} 22Q${19+k*6.4} 18 ${22+k*6.4} 22L${21.5+k*6.4} 50" fill="${k%3===1?'#9fd3ff':'#ffffff'}" stroke="${LIN}" stroke-width="1.8" stroke-linejoin="round"/>`).join('')}<path d="M14 22Q46 14 80 22" stroke="${LIN}" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`;
const TUBE=(w=200)=>`<svg class="zs" viewBox="0 0 220 110" width="${w}" height="${Math.round(w*110/220)}" aria-hidden="true"><path d="M34 22C80 22 130 28 168 34C176 35 180 38 180 44L180 66C180 72 176 75 168 76C130 82 80 88 34 88Z" fill="#fff" stroke="${LIN}" stroke-width="3.5" stroke-linejoin="round"/><path d="M14 18L36 22L36 88L14 92Z" fill="#dfe4ea" stroke="${LIN}" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 28L20 82M27 26L27 85" stroke="${LIN}" stroke-width="2" stroke-linecap="round" opacity=".6"/><path d="M180 44L206 46C210 46 212 48 212 52L212 58C212 62 210 64 206 64L180 66Z" fill="#2f6fd0" stroke="${LIN}" stroke-width="3.5" stroke-linejoin="round"/><path d="M62 44C92 44 126 47 156 50M62 66C92 66 126 63 156 60" stroke="#2f6fd0" stroke-width="7" stroke-linecap="round"/><path d="M60 55C92 55 126 55 158 55" stroke="#e0453b" stroke-width="7" stroke-linecap="round"/></svg>`;
const BECHER=(w=110)=>`<svg class="zs" viewBox="0 0 110 134" width="${w}" height="${Math.round(w*134/110)}" aria-hidden="true"><path d="M14 22L96 22L86 120C85 126 82 128 76 128L34 128C28 128 25 126 24 120Z" fill="#ffd23f" stroke="${LIN}" stroke-width="3.5" stroke-linejoin="round"/><path d="M12 22L98 22" stroke="${LIN}" stroke-width="5" stroke-linecap="round"/><path d="M30 40L36 112" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".55"/></svg>`;
const KEIM=(x,y,r=13,id='')=>`<g class="bl"${id!==''?` data-b="${id}"`:''} transform="translate(${f1(x)} ${f1(y)})"><path d="M0 ${-r}C${r*.7} ${-r} ${r} ${-r*.5} ${r} 0C${r*1.05} ${r*.7} ${r*.5} ${r} 0 ${r}C${-r*.6} ${r*1.05} ${-r} ${r*.6} ${-r} 0C${-r*1.05} ${-r*.6} ${-r*.6} ${-r} 0 ${-r}Z" fill="#d6c04f" stroke="#9a8524" stroke-width="2"/><circle cx="${-r*.32}" cy="${-r*.2}" r="${r*.17}" fill="#3d3214"/><circle cx="${r*.32}" cy="${-r*.2}" r="${r*.17}" fill="#3d3214"/><path d="M${-r*.3} ${r*.3}Q0 ${r*.55} ${r*.3} ${r*.3}" stroke="#3d3214" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`;
const KAI={K:{n:'Kauflächen',wie:'hin und her schrubben',c:'#2f6fd0'},A:{n:'Außenflächen',wie:'Zähne aufeinander – kleine Kreise',c:'#cf5d16'},I:{n:'Innenflächen',wie:'von Rot nach Weiß auswischen',c:'#14806f'}};
const farbWort=t=>`<b style="color:${ZF[t].c}">${ZF[t].pl}</b>`;
const legende=()=>`<div class="legende">${['S','E','B'].map(t=>`<span style="--k:${ZF[t].c};--kb:${ZF[t].bg}"><i></i>${ZF[t].pl}</span>`).join('')}</div>`;
const ohneDoppel=(a,n)=>{let r=[];while(r.length<n){const x=shuffle(a);r=r.concat(x[0]===r[r.length-1]?x.reverse():x);}return r.slice(0,n);};

/* ---------- Spiele und Übungen nur für dieses Thema ---------- */
const EXTRA_T={
 gtap:s=>{const sel=new Set();const zs=()=>[...main.querySelectorAll('#gt .zn')];const passt=g=>s.ziel==='V'?g.dataset.s==='V':s.ziel==='H'?(g.dataset.s==='M'||g.dataset.s==='W'):g.dataset.t===s.ziel;
  return {html:`<div class="prompt">${s.q}</div><div class="gbw">${gebiss({art:s.art,h:540,id:'gt',tap:true})}</div>`,
   mount(){zs().forEach(g=>g.onclick=()=>{const i=+g.dataset.i;sel.has(i)?sel.delete(i):sel.add(i);g.classList.toggle('sel',sel.has(i));zs().forEach(x=>x.classList.remove('bad','ok'));say();});},
   check(){const soll=zs().filter(passt).map(g=>+g.dataset.i);if(!sel.size)return [false,'Tippe die Zähne an.'];
     const fehl=soll.filter(i=>!sel.has(i)),zuviel=[...sel].filter(i=>!soll.includes(i));
     if(!fehl.length&&!zuviel.length){zs().forEach(g=>{if(sel.has(+g.dataset.i))g.classList.add('ok');});return [true,s.lob];}
     zs().forEach(g=>{if(zuviel.includes(+g.dataset.i))g.classList.add('bad');});
     return [false,zuviel.length?`${zuviel.length===1?'Ein Zahn passt':'Einige Zähne passen'} nicht.${fehl.length?' Und es fehlen noch welche.':''}`:`Es ${fehl.length===1?'fehlt noch ein Zahn':'fehlen noch '+fehl.length+' Zähne'}.`];},
   solve(){sel.clear();zs().forEach(g=>{g.classList.remove('sel','bad','ok');if(passt(g)){sel.add(+g.dataset.i);g.classList.add('ok');}});}};},
 putz:s=>{const G=gebissGeo('milch'),PH=['K','A','I'];let ph=0,blobs=[],t0=0,fertig=false,unten=false,warte=false;
  const neu=()=>{blobs=[];ph=0;fertig=false;t0=Date.now();PH.forEach((k,pi)=>{const c=k==='K'?G.teeth.filter(z=>z.typ==='B'):take(G.teeth,12);
    c.forEach(z=>{const p=k==='K'?[z.x,z.y]:zPunkt(z,k==='A'?-1:1,3);blobs.push({ph:pi,x:p[0],y:p[1],hp:1});});});};
  const zeichne=()=>{warte=false;const k=PH[ph];$('pG').innerHTML=gebiss({art:'milch',h:590,hl:fertig?null:k,id:'pS',extra:fertig?'':blobs.map((b,i)=>b.ph===ph&&b.hp>0?KEIM(b.x,b.y,13,i):'').join('')});
    main.querySelectorAll('.pph').forEach((r,j)=>{r.classList.toggle('an',j===ph&&!fertig);r.classList.toggle('ok',j<ph||fertig);});
    const svg=$('pS');svg.style.touchAction='none';
    svg.onpointerdown=e=>{unten=true;try{svg.setPointerCapture(e.pointerId);}catch(x){}wisch(e,svg,null);};
    svg.onpointermove=e=>{if(unten)wisch(e,svg,e);};svg.onpointerup=svg.onpointercancel=()=>{unten=false;letzt=null;};};
  let letzt=null;
  const wisch=(e,svg)=>{if(fertig||warte)return;const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(svg.getScreenCTM().inverse());
    const weg=letzt?Math.hypot(q.x-letzt.x,q.y-letzt.y):22;letzt=q;
    blobs.forEach((b,i)=>{if(b.ph!==ph||b.hp<=0)return;if(Math.hypot(q.x-b.x,q.y-b.y)<40){b.hp-=Math.min(weg,45)/50;const el=svg.querySelector(`[data-b="${i}"]`);
      if(b.hp<=0){if(el){el.style.transition='opacity .25s, transform .25s';el.style.opacity='0';}}else if(el)el.style.opacity=String(.35+.65*b.hp);}});
    if(blobs.every(b=>b.ph!==ph||b.hp<=0)){unten=false;warte=true;if(ph<2){say(true,`${KAI[PH[ph]].n} sind sauber! Weiter mit ${KAI[PH[ph+1]].n}.`);ph++;later(zeichne,900);}
      else{fertig=true;const sek=Math.round((Date.now()-t0)/1000);say(true,`Alles sauber! ✨ Super geputzt! Zeit: ${Math.floor(sek/60)}:${String(sek%60).padStart(2,'0')}`);later(zeichne,500);}}};
  return {html:`<div class="putz"><div id="pG"></div><div class="prechts"><div class="prompt" style="font-size:34px">Putz die Keime weg!<br><small style="font-size:24px;color:var(--soft);font-weight:400">Mit dem Finger hin und her wischen.</small></div>
      ${PH.map((k,j)=>`<div class="pph" style="--k:${KAI[k].c}"><b>${k}</b><span>${KAI[k].n}<small>${KAI[k].wie}</small></span><i>✓</i></div>`).join('')}
      <div class="sub" style="margin:0;font-size:24px">Die Klasse putzt in der Luft mit!</div><button class="btn small" id="pN">↺ Neu</button></div></div>`,
   mount(){neu();zeichne();$('pN').onclick=()=>{neu();zeichne();say();};},noCheck:true};},
 putzuhr:s=>{const ST=[{k:'K',j:'oben',t:20,n:'Kauflächen oben'},{k:'K',j:'unten',t:20,n:'Kauflächen unten'},{k:'A',j:'beide',t:30,n:'Außenflächen'},{k:'I',j:'oben',t:25,n:'Innenflächen oben'},{k:'I',j:'unten',t:25,n:'Innenflächen unten'}];
  const GES=ST.reduce((a,x)=>a+x.t,0);let rest=GES,lauf=false,iv=null,schritt=-1,ton=true,ac=null;
  const pling=()=>{if(!ton)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.setValueAtTime(.0001,ac.currentTime);g.gain.exponentialRampToValueAtTime(.25,ac.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.6);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.65);}catch(e){}};
  const welcher=()=>{let t=GES-rest;for(let i=0;i<ST.length;i++){if(t<ST[i].t)return i;t-=ST[i].t;}return ST.length;};
  const zeig=()=>{const i=welcher(),R=150,U=2*Math.PI*R,f=rest/GES;
    $('uR').setAttribute('stroke-dashoffset',String(U*(1-f)));const m=Math.ceil(rest);$('uT').textContent=`${Math.floor(m/60)}:${String(m%60).padStart(2,'0')}`;
    if(i!==schritt){if(schritt>=0&&i<=ST.length)pling();schritt=i;
      if(i>=ST.length){$('uG').innerHTML=gebiss({art:'milch',h:420});$('uS').innerHTML='<b style="font-size:46px">Fertig! 🎉</b><small>2 Minuten geschafft – super geputzt!</small>';}
      else{const x=ST[i];$('uG').innerHTML=gebiss({art:'milch',h:420,hl:x.k,hlJ:x.j});$('uS').innerHTML=`<b style="color:${KAI[x.k].c}"><span class="kbuch" style="background:${KAI[x.k].c}">${x.k}</span>${x.n}</b><small>${KAI[x.k].wie}</small>`;}
      main.querySelectorAll('.ust').forEach((r,j)=>{r.classList.toggle('an',j===i);r.classList.toggle('ok',j<i);});}};
  const knopf=()=>{$('uL').textContent=rest<=0?'↺ Nochmal':lauf?'⏸ Pause':rest<GES?'▶ Weiter':'▶ Los geht’s';};
  const stopp=()=>{if(iv){clearInterval(iv);IV.delete(iv);iv=null;}lauf=false;};
  return {html:`<div class="puhr"><div class="ulinks"><svg viewBox="0 0 340 340" width="250" height="250" aria-hidden="true"><circle cx="170" cy="170" r="150" fill="#fff8dc" stroke="#efe6c8" stroke-width="26"/><circle id="uR" cx="170" cy="170" r="150" fill="none" stroke="#ffcf1f" stroke-width="26" stroke-dasharray="${(2*Math.PI*150).toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 170 170)" stroke-linecap="round"/><text id="uT" x="170" y="196" text-anchor="middle" font-size="78" font-weight="700" font-family="AndikaL,Arial" fill="#22252a">2:00</text></svg>
      <div class="ulist">${ST.map((x,j)=>`<div class="ust"><span class="kbuch" style="background:${KAI[x.k].c}">${x.k}</span>${x.n}<small>${x.t} s</small></div>`).join('')}</div>
      <div class="schalter"><button class="btn prim" id="uL">▶ Los geht’s</button><button class="btn small" id="uZ">↺</button><button class="btn small" id="uTon" aria-pressed="true">🔔 an</button></div></div>
      <div class="urechts"><div class="uschritt" id="uS"></div><div id="uG"></div><div class="sub" style="margin:0;font-size:24px">Alle putzen mit – mit Zahnbürste oder mit dem Finger in der Luft.</div></div></div>`,
   mount(){zeig();knopf();
     $('uL').onclick=()=>{if(ton&&!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(rest<=0){rest=GES;schritt=-1;zeig();}if(lauf){stopp();}else{lauf=true;let t=Date.now();iv=setInterval(()=>{const n=Date.now();rest=Math.max(0,rest-(n-t)/1000);t=n;zeig();if(rest<=0){stopp();knopf();say(true,'2 Minuten geschafft! 🎉');}},100);IV.add(iv);}knopf();};
     $('uZ').onclick=()=>{stopp();rest=GES;schritt=-1;zeig();knopf();say();};
     $('uTon').onclick=()=>{ton=!ton;$('uTon').setAttribute('aria-pressed',String(ton));$('uTon').textContent=ton?'🔔 an':'🔕 aus';};},noCheck:true};}
};

/* ---------- Kacheln ---------- */
const symZahnarten=`<svg viewBox="0 0 300 160" width="132" height="70">${['S','E','B'].map((t,i)=>`<g transform="translate(${i*100} 0) scale(.5)">${zahn(t,{weiss:true,ohneW:true}).replace(/<\/?svg[^>]*>/g,'')}</g>`).join('')}</svg>`;
const symBuerste=`<svg viewBox="0 0 260 90" width="120" height="42"><path d="M78 52Q90 46 110 48L246 52Q254 53 254 60Q254 67 246 68L110 70Q90 72 78 66Z" fill="#fff"/><rect x="8" y="52" width="80" height="16" rx="8" fill="#fff"/>${Array.from({length:11},(_,k)=>`<rect x="${13+k*6.6}" y="20" width="4.6" height="33" rx="2" fill="#fff" opacity=".8"/>`).join('')}</svg>`;
const symZahn=(t,x='')=>`<svg viewBox="0 0 200 330" width="54" height="89">${zahn(t,{weiss:true}).replace(/<\/?svg[^>]*>/g,'')}${x}</svg>`;

/*KACHELN*/
const ZTHEMEN=[
 {t:'Meine Zähne',ziel:['Ich kann erzählen, was ich über meine Zähne schon weiß.'],kurz:'Was wissen wir schon?',c:'#d2553c',sym:'<span class="emo">😁</span>',bald:true},
 {t:'Zahnarten',kurz:'Aussehen und Aufgabe',c:'#2f6fd0',sym:symZahnarten,ziel:['Ich kann die drei Zahnarten nennen und sagen, was sie tun.','Ich kann erklären, warum ihre Form zur Aufgabe passt.'],zielMehr:['Ich kenne vordere und hintere Backenzähne.'],
  impuls:{q:'Drei Zähne – drei Formen.<br>Was kann welcher Zahn wohl gut?',fig:`<div class="zfig">${zahn('S',{w:180})}${zahn('E',{w:180})}${zahn('B',{w:180})}</div>`,sub:'Fühlt mit der Zunge: Wo sind eure Zähne flach, spitz oder breit?'},
  info:[
   `<div class="prompt">Wir haben drei Zahnarten.</div><div class="zfig" style="gap:70px">${['S','E','B'].map(t=>`<figure>${zahn(t,{w:150,farbe:true})}<figcaption style="color:${ZF[t].c}">${ZF[t].pl}<small>${{S:'flach und scharf',E:'spitz',B:'breit mit Höckern'}[t]}</small></figcaption><div class="job" style="--k:${ZF[t].c}"><span class="emo">${{S:'🍎',E:'🍗',B:'🥜'}[t]}</span> ${{S:'beißen ab',E:'halten fest',B:'zermahlen'}[t]}</div></figure>`).join('')}</div>`,
   `<div class="prompt">Wo sitzen die Zähne?</div><div class="zfig" style="align-items:center;gap:70px">${gebiss({h:530,farbe:true})}<div class="seitl">${legende()}<p>Vorne die <b style="color:${ZF.S.c}">Schneidezähne</b>,<br>daneben die <b style="color:${ZF.E.c}">Eckzähne</b>,<br>hinten die <b style="color:${ZF.B.c}">Backenzähne</b>.</p></div></div>`,
   `<div class="merk"><span class="lbl">MERKE</span>Die Form passt zur Aufgabe.<small>${farbWort('S')} schneiden wie eine Schere.<br>${farbWort('E')} halten fest wie eine Gabel.<br>${farbWort('B')} mahlen wie eine Mühle.</small></div>`,
   {mehr:true,html:`<div class="prompt">Unter dem Zahnfleisch steckt die Wurzel.</div><div class="zfig">${['S','E','B'].map(t=>`<figure>${zahn(t,{w:150,farbe:true,zf:true,wHl:true})}<figcaption style="color:${ZF[t].c}">${ZF[t].n}<small>${{S:'eine Wurzel',E:'eine lange Wurzel',B:'große: zwei oder drei Wurzeln'}[t]}</small></figcaption></figure>`).join('')}</div><div class="sub" style="margin:0">Der Eckzahn hat die längste Wurzel – er sitzt besonders fest.</div>`},
   {mehr:true,html:`<div class="prompt">Das bleibende Gebiss: zwei Sorten Backenzähne</div><div class="zfig" style="align-items:center;gap:60px">${gebiss({art:'bleibend',h:540,farbe:true})}<div class="sub seitl" style="margin:0;max-width:720px;text-align:left"><p>Vorne die grünen <b style="color:#3b7a47">vorderen Backenzähne</b>, dahinter die blauen <b style="color:#2a6aa3">hinteren Backenzähne</b> – manche sagen auch Mahlzähne. Ganz hinten wachsen bei vielen Erwachsenen die <b>Weisheitszähne</b> (dunkelblau, gestrichelt).</p></div></div>`}],
  mit:[
   {q:'Mund zu – wir fühlen mit der Zunge.',steps:[`Ganz vorne: flach und scharf – die ${farbWort('S')}.`,`Daneben: spitz – die ${farbWort('E')}.`,`Ganz hinten: breit mit Hügeln – die ${farbWort('B')}.`,'Die Form passt zur Aufgabe!']},
   {q:'Stell dir vor: Du isst einen Apfel. 🍎',steps:[`Die ${farbWort('S')} beißen ein Stück ab.`,'Die Zunge schiebt das Stück nach hinten.',`Die ${farbWort('B')} zermahlen es zu Brei.`,'Jetzt kannst du schlucken.']}],
  versuch:{titel:'Bissprobe',frage:'Welche Zähne beißen ab – und welche kauen?',material:['Apfelschnitze (vorher nach Allergien fragen)','ein Handspiegel für zwei Kinder'],
   schritte:['Beiß ein Stück ab. Dein Partnerkind schaut genau zu.','Schau dir die Bissspur im Apfel an.','Kau langsam. Wohin schiebt deine Zunge das Stück?'],
   beob:'Vorne beißen die Schneidezähne ab – die Bissspur hat ihre Form. Zum Kauen schiebt die Zunge das Stück nach hinten zu den Backenzähnen.'},
  woerter:[{a:'der',w:'Schneidezahn',pl:'die Schneidezähne',bild:zahn('S',{w:62,farbe:true})},{a:'der',w:'Eckzahn',pl:'die Eckzähne',bild:zahn('E',{w:62,farbe:true})},{a:'der',w:'Backenzahn',pl:'die Backenzähne',bild:zahn('B',{w:62,farbe:true})},
   {a:'das',w:'Gebiss',pl:'die Gebisse',bild:gebiss({h:80,farbe:true,kiefer:'oben',beschr:false})},{w:'flach',bild:zahn('S',{w:80,ohneW:true})},{w:'spitz',bild:zahn('E',{w:80,ohneW:true})},{w:'breit',bild:zahn('B',{w:80,ohneW:true})},
   {w:'abbeißen',bild:'🍎'},{w:'festhalten',bild:'🍗'},{w:'zermahlen',bild:'🥜'},{a:'die',w:'Zunge',pl:'die Zungen',bild:'👅'},{a:'die',w:'Wurzel',pl:'die Wurzeln',bild:zahn('E',{w:58,wHl:true}),mehr:true},{a:'der',w:'vordere Backenzahn',pl:'die vorderen Backenzähne',bild:zahn('V',{w:60,farbe:true}),mehr:true},{a:'der',w:'hintere Backenzahn',pl:'die hinteren Backenzähne',bild:zahn('B',{w:62,farbe:true}),mehr:true},{a:'der',w:'Weisheitszahn',pl:'die Weisheitszähne',bild:zahn('B',{w:62,fill:WB}),mehr:true}],
  ex:[
   {b:'Welche Zahnart ist das?',type:'choose',n:8,gen:m=>{const T4=m?['S','E','V','B']:['S','E','B'],N={S:'Schneidezahn',E:'Eckzahn',V:'vorderer Backenzahn',B:m?'hinterer Backenzahn':'Backenzahn'};
     const L={S:'Richtig! Flach und scharf – zum Abbeißen.',E:'Richtig! Spitz – zum Festhalten.',V:'Richtig! Klein und breit mit einer Wurzel – ein vorderer Backenzahn.',B:m?'Richtig! Groß und breit mit zwei Wurzeln – ein hinterer Backenzahn.':'Richtig! Breit mit Höckern – zum Zermahlen.'};
     return ohneDoppel(T4,8).map(t=>({q:'Welche Zahnart ist das?',fig:`<div class="fig">${zahn(t,{w:m?190:170})}</div>`,opts:T4.map(x=>N[x]),ok:T4.indexOf(t),lob:L[t],tipp:m?'Schau auf die Form und auf die Wurzeln.':'Schau auf die Form: flach, spitz oder breit?'}));}},
   {b:'Wer bin ich?',type:'choose',n:6,gen:m=>{const R={S:['Ich bin vorne im Mund. Ich bin flach und scharf. Ich beiße ab.','Ich schneide wie eine Schere. Ich beiße ein Stück vom Apfel ab.','Wir sind ganz vorne: oben vier und unten vier.'],
      E:['Ich bin spitz. Ich halte das Essen fest.','Ich stehe gleich neben den Schneidezähnen. Ich bin spitz.','Ich helfe, ein zähes Stück Fleisch abzureißen.'],
      B:['Ich bin hinten im Mund. Ich bin breit und habe Höcker.','Ich zermahle das Essen wie eine Mühle.','Die Zunge schiebt das Essen zu mir. Dann kaue ich es klein.']};
     if(m){R.E.push('Ich habe die längste Wurzel von allen Zähnen.');R.B.push('Ich habe oft zwei oder drei Wurzeln.','Bei Erwachsenen wachse ich ganz hinten oft erst spät. Man nennt mich Weisheitszahn.');}
     const used={S:shuffle(R.S),E:shuffle(R.E),B:shuffle(R.B)};
     return ohneDoppel(['S','E','B'],6).map(t=>({q:'Wer bin ich?',fig:`<div class="blase" style="font-size:42px">${used[t].pop()||pick(R[t])}</div>`,
      opts:['S','E','B'].map(x=>`<span class="zopt">${zahn(x,{w:70})}${ZF[x].n}</span>`),ok:['S','E','B'].indexOf(t),lob:`Richtig – der ${ZF[t].n}!`,tipp:'Lies noch einmal: Wo? Welche Form? Was macht der Zahn?'}));}},
   {b:'Im Gebiss finden',type:'gtap',icon:'tap',n:3,txt:'3 Aufgaben · mit „Mehr wissen“ 4',gen:m=>shuffle(m?['S','E','V','H']:['S','E','B']).map(t=>{const art=m?'bleibend':'milch',n={milch:{S:8,E:4,B:8},bleibend:{S:8,E:4,V:8,H:12}}[art][t];
     const wort=t==='V'?'<b style="color:#3b7a47">vorderen Backenzähne</b>':t==='H'?`<b style="color:${ZF.B.c}">hinteren Backenzähne</b>`:farbWort(t),pl=t==='V'?'vordere Backenzähne':t==='H'?'hintere Backenzähne':ZF[t].pl;
     return {q:`Tippe alle ${wort} an.`,ziel:t,art,lob:`Richtig! Das ${art==='milch'?'Milchgebiss':'bleibende Gebiss'} hat ${n} ${pl}${t==='H'?' – mit den 4 Weisheitszähnen':''}.`};})},
   {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>{const F=[
      {frage:'Warum ist der Backenzahn so breit?',satz:'Der Backenzahn ist breit, weil',beispiel:'er das Essen zermahlen muss. Auf der breiten Fläche hat viel Essen Platz.',fig:zahn('B',{w:170,farbe:true})},
      {frage:'Warum ist der Eckzahn spitz?',satz:'Der Eckzahn ist spitz, damit',beispiel:'er das Essen gut festhalten kann.',fig:zahn('E',{w:150,farbe:true})},
      {frage:'Warum sind die Schneidezähne vorne?',satz:'Die Schneidezähne sind vorne, weil',beispiel:'wir mit ihnen zuerst abbeißen.',fig:gebiss({h:300,farbe:true,kiefer:'oben',beschr:false})},
      {frage:'Was wäre, wenn wir nur Schneidezähne hätten?',satz:'Wenn wir nur Schneidezähne hätten, dann',beispiel:'könnten wir das Essen nicht gut zermahlen.',fig:zahn('S',{w:150,farbe:true})}];
     if(m)F.push({frage:'Warum hat der Eckzahn so eine lange Wurzel?',satz:'Der Eckzahn hat eine lange Wurzel, damit',beispiel:'er beim Festhalten nicht wackelt.',fig:zahn('E',{w:140,farbe:true,zf:true,wHl:true})});
     return shuffle(F);}},
   {b:'Wer arbeitet hier?',type:'sort',icon:'sort',game:true,gen:m=>{const I={S:['🍎 ein Stück vom Apfel abbeißen','🍞 vom Brot abbeißen','🍉 in die Melone beißen','🍌 ein Stück Banane abbeißen'],
      E:['🍗 die Hähnchenkeule festhalten','🍖 Fleisch vom Knochen reißen','🥩 ein zähes Stück Fleisch festhalten'],B:['🥜 Nüsse zerkauen','🥕 die Möhre klein kauen','🍪 einen Keks zermahlen','🧀 Käse kauen']};
     const items=['S','E','B'].flatMap(t=>take(I[t],3).map(x=>({t:x,k:t,h:'Überlege: abbeißen, festhalten oder zermahlen?'})));
     return [{q:'Welche Zähne arbeiten hier am meisten?',cats:['S','E','B'].map(t=>({k:t,n:ZF[t].pl,c:ZF[t].c})),items}];}},
   {b:'Zahnarten-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={S:{n:'Schneidezahn',c:ZF.S.c,emo:'✂️',bew:'Hände wie eine Schere zuklappen'},E:{n:'Eckzahn',c:ZF.E.c,emo:'🍴',bew:'Finger spitz machen und festhalten'},B:{n:'Backenzahn',c:ZF.B.c,emo:'✊',bew:'Fäuste aufeinander reiben'}};
     const s={L,frage:'Welcher Zahn? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['S','E','B'],10).map(k=>({k,fig:zahn(k,{w:m&&rnd(2)?230:170,ohneW:m&&rnd(3)===0})}));};s.neu();return [s];}}]},
 {t:'Das Milchgebiss',ziel:['Ich weiß, wie viele Milchzähne ich habe und welche Zahnarten es gibt.'],kurz:'20 Zähne',c:'#7b4fc4',sym:'<span class="emo">👶</span>',bald:true},
 {t:'Der Zahnwechsel',ziel:['Ich kann erklären, wie ein Milchzahn ausfällt und ein neuer Zahn kommt.'],kurz:'Wackelzahn und neuer Zahn',c:'#b86f00',sym:symZahn('S'),bald:true},
 {t:'Das bleibende Gebiss',ziel:['Ich kenne das bleibende Gebiss mit seinen 32 Zähnen.'],kurz:'32 Zähne',c:'#14806f',sym:symZahn('B'),bald:true},
 {t:'So ist ein Zahn gebaut',ziel:['Ich kann die Teile eines Zahns benennen.'],kurz:'Krone, Hals, Wurzel',c:'#c2407e',sym:symZahn('E'),bald:true},
 {t:'Wie entsteht ein Loch?',ziel:['Ich kann erklären, wie ein Loch im Zahn entsteht.'],kurz:'Zucker, Bakterien, Säure',c:'#5a6b7a',sym:'<span class="emo">🍬</span>',bald:true},
 {t:'Zähne putzen',kurz:'KAI · 2 × am Tag · 2 Minuten',c:'#2f9e4f',sym:symBuerste,ziel:['Ich kann die KAI-Regel erklären und zeigen.','Ich weiß, wie oft und wie lange ich putze.'],zielMehr:['Ich kann erklären, warum Putzen am Abend so wichtig ist.'],
  impuls:{q:'Wie putzt du deine Zähne?<br>Zeig es uns – ohne Zahnbürste!',fig:`<div class="zfig" style="align-items:center">${BUERSTE(300)}${TUBE(190)}<span class="emo" style="font-size:120px">⏳</span></div>`,sub:'Womit fängst du an? Wie lange putzt du?'},
  info:[
   `<div class="prompt">Die KAI-Regel</div><div class="zfig" style="align-items:stretch;gap:28px">${['K','A','I'].map(k=>`<figure style="background:var(--paper);border-radius:26px;padding:18px 22px;width:420px"><b style="font-size:64px;color:#fff;background:${KAI[k].c};border-radius:50%;width:92px;height:92px;display:grid;place-items:center">${k}</b>${gebiss({h:190,hl:k,kiefer:'oben',beschr:false})}<figcaption style="color:${KAI[k].c}">${KAI[k].n}<small>${KAI[k].wie}</small></figcaption></figure>`).join('')}</div>`,
   `<div class="prompt">Wie oft? Wie lange?</div><div class="tbl">${[['☀️','morgens','nach dem Frühstück'],['🌙','abends','vor dem Schlafen'],['⏳','2 Minuten','so lange wie die Sanduhr']].map(([e,a,b])=>`<div style="--k:#2f9e4f;min-width:340px"><p class="emo" style="font-size:90px;margin:0">${e}</p><h3 style="font-size:40px">${a}</h3><p>${b}</p></div>`).join('')}</div><div class="sub" style="margin:0">Mit Zahnpasta mit Fluorid – sie macht die Zähne stark.</div>`,
   `<div class="merk"><span class="lbl">MERKE</span>Sanft putzen – nicht fest drücken.<small>Jedes Kind hat seine eigene Zahnbürste.<br>Stehen die Borsten ab, braucht man eine neue.</small></div>`,
   {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Abends ist Putzen besonders wichtig.<small>In der Nacht machen wir wenig Spucke.<br>Spucke spült die Zähne und schützt sie.<br>Nach dem Putzen am Abend: nur noch Wasser trinken.</small></div>`},
   {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Fluorid macht den Zahnschmelz härter.<small>Darum ist Fluorid in der Zahnpasta.<br>Schulkinder nehmen Junior-Zahnpasta oder Zahnpasta für Erwachsene.</small></div>`}],
  mit:[{q:'Wir putzen zusammen – mit dem Finger in der Luft.',steps:[`<b style="color:${KAI.K.c}">K</b> – Kauflächen oben und unten: hin und her.`,`<b style="color:${KAI.A.c}">A</b> – Zähne aufeinander, kleine Kreise auf den Außenflächen.`,`<b style="color:${KAI.I.c}">I</b> – Mund weit auf: von Rot nach Weiß auswischen.`,'So lange, wie die Sanduhr läuft: 2 Minuten.']}],
  versuch:{titel:'Das Putz-Ei',frage:'Kann Zähneputzen Flecken wegmachen?',material:['ein hart gekochtes Ei','ein Glas mit Cola','eine alte Zahnbürste und Zahnpasta'],
   schritte:['Legt das Ei über Nacht in die Cola.','Am nächsten Tag: Wie sieht die Schale aus?','Putzt eine Hälfte mit Zahnbürste und Zahnpasta. Die andere Hälfte bleibt so.'],
   beob:'Die Schale ist braun geworden. Die geputzte Hälfte wird wieder heller. Die Eierschale steht für unseren Zahnschmelz: Putzen macht ihn sauber.',tipp:'Tipp für die Lehrkraft: Das Ei schon am Vortag einlegen.'},
  woerter:[{a:'die',w:'Zahnbürste',pl:'die Zahnbürsten',bild:BUERSTE(170)},{a:'die',w:'Zahnpasta',pl:'die Zahnpasten',bild:TUBE(150)},{a:'der',w:'Zahnbecher',pl:'die Zahnbecher',bild:BECHER(70)},{a:'die',w:'Sanduhr',pl:'die Sanduhren',bild:'⏳'},
   {a:'die',w:'Kaufläche',pl:'die Kauflächen',bild:gebiss({h:80,hl:'K',kiefer:'oben',beschr:false})},{a:'die',w:'Außenfläche',pl:'die Außenflächen',bild:gebiss({h:80,hl:'A',kiefer:'oben',beschr:false})},{a:'die',w:'Innenfläche',pl:'die Innenflächen',bild:gebiss({h:80,hl:'I',kiefer:'oben',beschr:false})},
   {a:'das',w:'Zahnfleisch',bild:zahn('S',{w:60,zf:true})},{w:'putzen',bild:BUERSTE(150,'#2f6fd0')},{w:'ausspucken',bild:'💦'},{w:'morgens',bild:'☀️'},{w:'abends',bild:'🌙'},{a:'das',w:'Fluorid',bild:TUBE(130),mehr:true}],
  ex:[
   {b:'Welche Flächen sind markiert?',type:'choose',n:6,gen:m=>ohneDoppel(['K','A','I'],6).map(k=>({q:'Welche Flächen sind gelb markiert?',fig:gebiss({h:380,hl:k,art:m&&rnd(2)?'bleibend':'milch'}),
     opts:['Kauflächen','Außenflächen','Innenflächen'],ok:['K','A','I'].indexOf(k),lob:`Richtig: ${KAI[k].n} – ${KAI[k].wie}.`,tipp:'Kauflächen sind oben auf den Backenzähnen. Außen ist bei den Lippen, innen bei der Zunge.'}))},
   {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>{const A=[['Man putzt die Zähne zweimal am Tag.',true,'Morgens und abends.'],['Eine halbe Minute putzen reicht.',false,'Man putzt 2 Minuten lang.'],['Abends vor dem Schlafen putzt man die Zähne.',true,'Dann sind sie in der Nacht sauber.'],
      ['Die Innenflächen muss man nicht putzen.',false,'K-A-I: Auch innen muss man putzen.'],['KAI heißt: Kauflächen, Außenflächen, Innenflächen.',true,'Das ist die Reihenfolge beim Putzen.'],['Milchzähne muss man nicht putzen. Sie fallen ja sowieso aus.',false,'Milchzähne braucht man viele Jahre. Sie halten den Platz für die neuen Zähne frei.'],
      ['Man putzt am besten mit ganz viel Kraft.',false,'Sanft putzen – sonst tut das Zahnfleisch weh.'],['Jeder hat seine eigene Zahnbürste.',true,'Zahnbürsten teilt man nicht.'],['Wenn die Borsten abstehen, braucht man eine neue Zahnbürste.',true,'Abstehende Borsten putzen nicht mehr gut.'],
      ['Nach dem Putzen am Abend isst man noch Süßes.',false,'Nach dem Abendputzen gibt es nur noch Wasser.'],['Zahnpasta mit Fluorid macht die Zähne stark.',true,'Fluorid macht den Zahnschmelz härter.']];
     const M=[['Nachts machen wir viel Spucke.',false,'Nachts machen wir wenig Spucke. Darum ist das Putzen am Abend so wichtig.'],['Der erste große Backenzahn ist ein Milchzahn.',false,'Er ist schon ein bleibender Zahn! Er wächst mit etwa 6 Jahren hinter den Milchzähnen.']];
     return take(m?A.concat(M):A,8).map(([satz,ok,warum])=>({satz,ok,warum}));}},
   {b:'Was kommt zuerst?',type:'reihe',icon:'build',n:3,gen:m=>{const L=[{q:'Bring die KAI-Regel in die richtige Reihenfolge.',cards:['<b style="color:#2f6fd0">K</b> Kauflächen','<b style="color:#cf5d16">A</b> Außenflächen','<b style="color:#14806f">I</b> Innenflächen']},
      {q:'Was machst du am Morgen?',cards:['<span class="emo">⏰</span> aufstehen','<span class="emo">🥣</span> frühstücken','<span class="emo">✨</span> Zähne putzen','<span class="emo">🎒</span> zur Schule gehen']},
      {q:'So putzt du deine Zähne.',cards:['Zahnpasta auf die Bürste','Kauflächen putzen','Außenflächen putzen','Innenflächen putzen','Zahnpasta ausspucken','Zahnbürste ausspülen']}];
     if(m)L.push({q:'Was machst du am Abend?',cards:['<span class="emo">🍽️</span> Abendessen','<span class="emo">✨</span> Zähne putzen','<span class="emo">💧</span> nur noch Wasser trinken','<span class="emo">🛏️</span> schlafen gehen']});
     return L.map(x=>Object.assign({lob:'Richtig – genau so!'},x));}},
   {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>{const F=[
      {frage:'Warum putzen wir auch die Innenflächen?',satz:'Wir putzen auch innen, weil',beispiel:'dort auch Essensreste und Beläge sind.',fig:gebiss({h:300,hl:'I',kiefer:'oben',beschr:false})},
      {frage:'Warum muss man Milchzähne putzen, obwohl sie ausfallen?',satz:'Milchzähne muss man putzen, weil',beispiel:'wir sie noch viele Jahre brauchen. Sie halten den Platz für die neuen Zähne frei.',fig:zahn('B',{w:150})},
      {frage:'Warum putzen wir 2 Minuten und nicht nur ganz kurz?',satz:'Wir putzen 2 Minuten, damit',beispiel:'alle Flächen sauber werden.',fig:'<span class="emo" style="font-size:180px">⏳</span>'},
      {frage:'Warum hat jeder seine eigene Zahnbürste?',satz:'Jeder hat eine eigene Zahnbürste, weil',beispiel:'sonst Keime von einem Mund in den anderen kommen.',fig:BUERSTE(300)},
      {frage:'Warum putzen wir abends vor dem Schlafen?',satz:'Wir putzen abends, damit',beispiel:'die Zähne in der Nacht sauber sind.',fig:'<span class="emo" style="font-size:180px">🌙</span>'}];
     if(m)F.push({frage:'Warum ist Putzen am Abend besonders wichtig?',satz:'Am Abend ist Putzen besonders wichtig, weil',beispiel:'wir nachts wenig Spucke machen. Spucke schützt die Zähne.',fig:'<span class="emo" style="font-size:180px">😴</span>'});
     return shuffle(F);}},
   {b:'Putz-Profi',type:'putz',icon:'stern',game:true,gen:m=>[{}]},
   {b:'2-Minuten-Putzuhr',type:'putzuhr',icon:'uhr',game:true,gen:m=>[{}]}]},
 {t:'Zahngesund essen',ziel:['Ich kann zahngesundes Essen und Zuckerfallen unterscheiden.'],kurz:'Zahnfreundlich oder Zuckerfalle?',c:'#d64535',sym:'<span class="emo">🍎</span>',bald:true},
 {t:'Beim Zahnarzt',ziel:['Ich weiß, was beim Zahnarzt passiert.'],kurz:'Was passiert da?',c:'#3c8fb8',sym:'<span class="emo">😬</span>',bald:true,zusatz:true},
 {t:'Tierzähne',ziel:['Ich kann erklären, warum Tiere verschiedene Zähne haben.'],kurz:'Wessen Gebiss ist das?',c:'#a8661f',sym:'<span class="emo">🦁</span>',bald:true,zusatz:true},
 {t:'Milchzahn-Bräuche',ziel:['Ich kann von Milchzahn-Bräuchen erzählen.'],kurz:'aus aller Welt',c:'#7b4fc4',sym:'<span class="emo">🌍</span>',bald:true,zusatz:true},
 {t:'Das weiß ich jetzt',ziel:['Ich kann zeigen, was ich über Zähne weiß.'],kurz:'Quiz zu allen Themen',c:'#a87400',sym:'<span class="emo">⭐</span>',bald:true,zusatz:true}];
ZTHEMEN.forEach((t,i)=>{const k=typeof KX==='object'&&KX[i+1];if(k){Object.assign(t,k);delete t.bald;}});
const PR={titel:'Zähne',untertitel:'Sachunterricht Klasse 2',farbe:'#1f7fae',key:'su-zaehne',wahl:[],
 wahlText:'Was ist heute dran?',mehrHinweis:'„Mehr wissen“ zeigt in Erklärungen und Übungen Zusatzwissen – zum Beispiel für Klasse 3 oder für schnelle Kinder.',
 themen:ZTHEMEN};
