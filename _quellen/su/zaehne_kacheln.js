/* ===== Zähne – übrige Kacheln (1, 3–7, 9–13), eingesetzt an der Marke KACHELN in zaehne.js =====
   Fakten geprüft 06.12.2026 (siehe Projektnotiz): Zahnwechsel ab ca. 6 J., Schneidezähne 6–8 J., vordere Backenzähne/Eckzähne ca. 9–13 J.,
   hintere Backenzähne ohne Milchzahn-Vorgänger, Weisheitszähne 17–25 J. oder nie; Kinder 6–17 J. zweimal im Jahr zur Vorsorge,
   Fluoridlack, Versiegelung der Backenzähne; Hai: Revolvergebiss; Nage- und Stoßzähne wachsen zeitlebens; Elefanten-Stoßzähne = Schneidezähne;
   Bräuche: Zahnfee (aus England/Nordamerika), Ratoncito Pérez (Spanien, Lateinamerika; Argentinien: Glas Wasser), La Petite Souris (Frankreich),
   Japan: untere Zähne aufs Dach, Ägypten: zur Sonne werfen, Mongolei: in Fett einem Hund geben. */

/* ---------- weitere Zeichnungen (alle selbst gezeichnet) ---------- */
const EMO=(e,g=120)=>`<span class="emo" style="font-size:${g}px;line-height:1">${e}</span>`;
/* Zahnwechsel im Schnitt (Unterkiefer, Schneidezahn von vorn): 0 neuer Zahn tief im Knochen … 4 neuer Zahn gewachsen */
function zahnVorn(cx,y0,W,N,C,R,o={}){const r=f1,ny=y0+C,k=W*.2,top=`M${r(cx-W/2)} ${r(y0+k)}Q${r(cx-W/2)} ${r(y0)} ${r(cx-W/2+k)} ${r(y0)}Q${r(cx)} ${r(y0+3)} ${r(cx+W/2-k)} ${r(y0)}Q${r(cx+W/2)} ${r(y0)} ${r(cx+W/2)} ${r(y0+k)}C${r(cx+W/2+1)} ${r(y0+C*.45)} ${r(cx+N/2+3)} ${r(y0+C*.78)} ${r(cx+N/2)} ${r(ny)}`;
  const linksHoch=`C${r(cx-N/2-3)} ${r(y0+C*.78)} ${r(cx-W/2-1)} ${r(y0+C*.45)} ${r(cx-W/2)} ${r(y0+k)}Z`;
  if(R<=0)return top+`L${r(cx-N/2)} ${r(ny)}`+linksHoch;
  const yr=ny+R;
  if(!o.offen&&!o.zack)return top+`C${r(cx+N/2)} ${r(ny+R*.55)} ${r(cx+N*.18)} ${r(yr)} ${r(cx)} ${r(yr)}C${r(cx-N*.18)} ${r(yr)} ${r(cx-N/2)} ${r(ny+R*.55)} ${r(cx-N/2)} ${r(ny)}`+linksHoch;
  const rw=N/2*(1-.35*Math.min(1,R/120));let unten=`L${r(cx-rw)} ${r(yr)}`;
  if(o.zack){const n=5;unten='';for(let i=1;i<=n;i++)unten+=`L${r(cx+rw-2*rw*i/n)} ${r(yr+(i%2?-7:3))}`;}
  return top+`C${r(cx+N/2)} ${r(ny+R*.5)} ${r(cx+rw)} ${r(yr-R*.25)} ${r(cx+rw)} ${r(yr)}`+unten+`C${r(cx-rw)} ${r(yr-R*.25)} ${r(cx-N/2)} ${r(ny+R*.5)} ${r(cx-N/2)} ${r(ny)}`+linksHoch;}
const ZW_PUNKTE=[[30,200,5],[62,236,4],[40,290,6],[78,330,4],[30,370,5],[200,214,5],[236,250,6],[262,300,4],[214,350,5],[268,372,4],[190,300,3],[250,190,4],[90,380,4],[160,388,3],[52,176,3],[274,226,3]];
function zwBild(st,w=220,beschr=true){const cx=120,MW=48,MN=36,MC=70,PW=62,PN=44,PC=92;
  const ST=[{my:46,mr:100,py:262,pr:0,sack:1},{my:46,mr:48,mz:1,py:196,pr:26,sack:1},{my:46,mr:14,mz:1,wack:1,py:150,pr:56,sack:1},{py:84,pr:96},{py:34,pr:150}][st];
  let s=`<svg class="zs" viewBox="0 0 300 400" width="${w}" height="${Math.round(w*4/3)}" aria-hidden="true">`;
  s+=`<path d="M0 150L300 150L300 384Q300 400 284 400L16 400Q0 400 0 384Z" fill="#efdcb4"/>`+ZW_PUNKTE.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e0c895"/>`).join('');
  s+=`<path d="M0 124Q60 114 120 110Q180 114 300 124L300 158Q150 148 0 158Z" fill="#f4abb1"/><path d="M0 124Q60 114 120 110Q180 114 300 124" fill="none" stroke="#d98790" stroke-width="3"/>`;
  if(ST.sack)s+=`<ellipse cx="${cx}" cy="${ST.py+PC/2+ST.pr/2}" rx="${PW/2+14}" ry="${(PC+ST.pr)/2+14}" fill="#e6d0a2" stroke="#c7a96f" stroke-width="2.5" stroke-dasharray="7 5"/>`;
  s+=`<path d="${zahnVorn(cx,ST.py,PW,PN,PC,ST.pr,{offen:st<4})}" fill="#fbefc6" stroke="${LIN}" stroke-width="4.5" stroke-linejoin="round"/><path d="M${cx-PN/2} ${ST.py+PC}Q${cx} ${ST.py+PC+9} ${cx+PN/2} ${ST.py+PC}" fill="none" stroke="${LIN}" stroke-width="3"/>`;
  if(ST.my!=null){const g=`<path d="${zahnVorn(cx,ST.my,MW,MN,MC,ST.mr,{zack:ST.mz})}" fill="#ffffff" stroke="${LIN}" stroke-width="4.5" stroke-linejoin="round"/><path d="M${cx-MN/2} ${ST.my+MC}Q${cx} ${ST.my+MC+8} ${cx+MN/2} ${ST.my+MC}" fill="none" stroke="${LIN}" stroke-width="3"/><path d="M${cx-MW/2+9} ${ST.my+12}L${cx-MW/2+11} ${ST.my+40}" stroke="#dfe6ea" stroke-width="5" stroke-linecap="round"/>`;
    s+=ST.wack?`<g transform="rotate(-10 ${cx} ${ST.my+MC})">${g}</g><path d="M78 40q-10 14 0 28M68 32q-15 22 0 44M168 40q10 14 0 28M178 32q15 22 0 44" stroke="#e07b00" stroke-width="4" fill="none" stroke-linecap="round"/>`:g;}
  if(beschr){const t=(y,x2,txt)=>`<path d="M196 ${y-7}L${x2} ${y-7}" stroke="#6b6458" stroke-width="2.5"/><circle cx="${x2}" cy="${y-7}" r="4" fill="#6b6458"/><text x="200" y="${y}" font-size="21" font-weight="700" fill="#4a443a" font-family="AndikaL,Arial">${txt}</text>`;
    if(ST.my!=null)s+=t(ST.my+34,cx+MW/2+(ST.wack?14:6),'Milchzahn');
    s+=t(st===3?ST.py+60:st===4?ST.py+40:ST.py+PC/2+8,cx+PW/2+6,'neuer Zahn');}
  return s+'</svg>';}
const ZW_TEXT=['Unter dem Milchzahn wächst der neue Zahn.','Die Wurzel vom Milchzahn wird kürzer.','Der Milchzahn wackelt und fällt aus.','Der neue Zahn wächst in die Lücke.'];
/* Zahn im Schnitt bzw. von außen, mit Beschriftung oder Pfeil */
const ZS_ANK={Krone:[150,75,'r',72],Zahnhals:[154,150,'r',150],Wurzel:[138,240,'r',238],Zahnschmelz:[44,70,'l',58],Zahnbein:[60,118,'l',110],Zahnmark:[98,120,'l',162],Zahnfleisch:[14,160,'l',214],Kieferknochen:[22,290,'l',290]};
function zahnSchnitt(o={}){const P=ZP.B.p,id='zs'+(++ZID),lab=o.labels||[],seitlich=lab.length||o.pfeil;
  const vb=seitlich?[-200,0,600,340]:[0,0,200,340],w=o.w||(seitlich?560:190),h=Math.round(w*vb[3]/vb[2]);
  const K='M-20 0L220 0L220 136L152 136C124 156 80 156 50 136L-20 136Z',H='M-20 136L50 136C80 156 124 156 152 136L220 136L220 172L152 172C124 190 80 190 50 172L-20 172Z',W='M-20 340L-20 172L50 172C80 190 124 190 152 172L220 172L220 340Z';
  let s=`<svg class="zs" viewBox="${vb.join(' ')}" width="${w}" height="${h}" aria-hidden="true"><defs><clipPath id="${id}k"><path d="M0 0L200 0L200 146L152 146C124 166 80 166 50 146L0 146Z"/></clipPath><clipPath id="${id}K"><path d="${K}"/></clipPath><clipPath id="${id}H"><path d="${H}"/></clipPath><clipPath id="${id}W"><path d="${W}"/></clipPath></defs>`;
  s+=`<rect x="-8" y="166" width="216" height="174" rx="12" fill="#efdcb4"/><path d="M-10 150Q20 132 50 142L150 142Q180 132 210 150L210 190L-10 190Z" fill="#f5a9ab"/>`;
  if(o.modus==='schnitt'){s+=`<path d="${P}" fill="#f2dcaa"/><g clip-path="url(#${id}k)"><path d="${P}" fill="#ffffff"/><path d="${P}" fill="#f2dcaa" transform="translate(100 108) scale(.8) translate(-100 -108)"/></g>
      <path d="M78 100C78 86 122 86 122 100L120 138C120 160 128 200 131 276C131 283 126 283 125 276C121 214 110 182 103 172L97 172C90 182 79 214 75 276C74 283 69 283 69 276C72 200 80 160 80 138Z" fill="#ef8f8f" stroke="#b5484f" stroke-width="2.5"/>
      <path d="M100 96L100 168M100 168C92 204 80 240 72 276M100 168C108 204 120 240 128 276" stroke="#b5484f" stroke-width="2" fill="none"/>
      <path d="${P}" fill="none" stroke="${LIN}" stroke-width="4.5"/>`;}
  else{s+=`<path d="${P}" fill="${o.fill||KR}" stroke="${LIN}" stroke-width="4.5"/><path d="M50 146C80 166 124 166 152 146" fill="none" stroke="${LIN}" stroke-width="3.5"/><path d="${ZP.B.d}" fill="none" stroke="${LIN}" stroke-width="2.5"/>`;
    if(o.hl)s+=`<path d="${P}" fill="#ffd23f" opacity=".8" clip-path="url(#${id}${{Krone:'K',Zahnhals:'H',Wurzel:'W'}[o.hl]})"/><path d="${P}" fill="none" stroke="${LIN}" stroke-width="4.5"/>`;}
  if(o.modus==='versteckt')s+=`<rect x="-8" y="166" width="216" height="174" rx="12" fill="#efdcb4"/><path d="M-10 150Q20 132 50 142L150 142Q180 132 210 150L210 190L-10 190Z" fill="#f5a9ab"/><text x="100" y="292" text-anchor="middle" font-size="110" font-weight="700" fill="#b0905a" font-family="AndikaL,Arial">?</text>`;
  lab.forEach(n=>{const [ax,ay,seite,ty]=ZS_ANK[n],tx=seite==='r'?222:-22;
    s+=`<path d="M${tx+(seite==='r'?-6:6)} ${ty-8}L${ax} ${ay}" stroke="#444" stroke-width="2.5"/><circle cx="${ax}" cy="${ay}" r="5" fill="#444"/><text x="${tx}" y="${ty}" text-anchor="${seite==='r'?'start':'end'}" font-size="26" font-weight="700" fill="#2b2b2b" font-family="AndikaL,Arial">${n}</text>`;});
  if(o.pfeil){const [ax,ay,seite]=ZS_ANK[o.pfeil],sx=seite==='r'?380:-180,dir=seite==='r'?1:-1;
    s+=`<path d="M${sx} ${ay}L${ax+dir*14} ${ay}" stroke="#e0453b" stroke-width="9" stroke-linecap="round"/><path d="M${ax+dir*4} ${ay}l${dir*26} -16l0 32z" fill="#e0453b"/>`;}
  return s+'</svg>';}
/* Karies in vier Schritten (Krone eines Backenzahns) */
function zahnKaries(st,w=210){let s=`<svg class="zs" viewBox="0 14 200 152" width="${w}" height="${Math.round(w*152/200)}" style="overflow:hidden" aria-hidden="true"><path d="${ZP.B.p}" fill="${KR}" stroke="${LIN}" stroke-width="4.5"/><path d="M50 146C80 166 124 166 152 146" fill="none" stroke="${LIN}" stroke-width="3.5"/>`;
  const krumen='<circle cx="68" cy="46" r="6" fill="#c98b4a" stroke="#8a5a2a" stroke-width="1.5"/><circle cx="94" cy="44" r="5" fill="#e7c36a" stroke="#a8862a" stroke-width="1.5"/><circle cx="132" cy="42" r="6" fill="#c98b4a" stroke="#8a5a2a" stroke-width="1.5"/><rect x="104" y="36" width="10" height="8" rx="2" fill="#ff8fb3" stroke="#c45a7e" stroke-width="1.5" transform="rotate(20 109 40)"/>';
  if(st<=1)s+=krumen;
  if(st>=1)s+=KEIM(78,38,10)+KEIM(122,36,10);
  if(st>=2)s+='<path d="M146 54q6 9 0 14q-6-5 0-14zM56 62q5 8 0 12q-5-4 0-12zM104 70q5 8 0 12q-5-4 0-12z" fill="#8ad04f" stroke="#4f8a24" stroke-width="1.5"/>';
  if(st===2)s+='<ellipse cx="98" cy="60" rx="20" ry="12" fill="#efe2b8" stroke="#b89a4a" stroke-width="2" stroke-dasharray="4 3"/>';
  if(st===3)s+='<path d="M80 52C84 44 110 42 116 50C122 60 113 80 98 82C85 82 75 64 80 52Z" fill="#4a2f1a"/><path d="M88 56C92 52 106 52 108 58" stroke="#7a5534" stroke-width="3" fill="none"/>';
  return s+'</svg>';}
const KARIES_TEXT=['Nach dem Essen bleiben Reste an den Zähnen.','Bakterien im Zahnbelag fressen den Zucker.','Dabei machen sie Säure. Die Säure macht den Zahnschmelz weich.','Mit der Zeit entsteht ein Loch: Karies.'];
/* lachendes Kind mit Zahnlücke und Mund allein */
function mundG(id,luecke){const M='M86 186Q150 196 214 186Q210 268 150 268Q90 268 86 186Z';
  let z='';for(let i=0;i<6;i++){if(luecke&&i===2)continue;const x=99+i*17.5;z+=`<path d="M${x} 186L${x+16} 186L${x+16} 204Q${x+8} 211 ${x} 204Z" fill="#fff" stroke="${LIN}" stroke-width="2.5" stroke-linejoin="round"/>`;}
  return `<clipPath id="${id}"><path d="${M}"/></clipPath><path d="${M}" fill="#7a2430"/><g clip-path="url(#${id})">${z}<ellipse cx="150" cy="262" rx="42" ry="26" fill="#ee7f8b"/><path d="M150 244L150 262" stroke="#d45d6c" stroke-width="3"/></g><path d="${M}" fill="none" stroke="${LIN}" stroke-width="5" stroke-linejoin="round"/>`;}
const LACHEN=(w=300)=>{const id='lm'+(++ZID);return `<svg class="zs" viewBox="0 0 300 300" width="${w}" height="${w}" aria-hidden="true">
  <circle cx="42" cy="168" r="22" fill="#f4c9a0" stroke="${LIN}" stroke-width="5"/><circle cx="258" cy="168" r="22" fill="#f4c9a0" stroke="${LIN}" stroke-width="5"/>
  <circle cx="150" cy="160" r="112" fill="#f7d6b2" stroke="${LIN}" stroke-width="5"/>
  <path d="M40 150C34 80 80 42 150 42C220 42 266 80 260 150C246 118 222 96 196 88C176 106 128 112 92 98C70 110 52 126 40 150Z" fill="#7a4a26" stroke="${LIN}" stroke-width="5" stroke-linejoin="round"/>
  <ellipse cx="110" cy="146" rx="11" ry="14" fill="${LIN}"/><ellipse cx="190" cy="146" rx="11" ry="14" fill="${LIN}"/><circle cx="114" cy="141" r="4" fill="#fff"/><circle cx="194" cy="141" r="4" fill="#fff"/>
  <path d="M94 120Q110 112 126 120M174 120Q190 112 206 120" stroke="${LIN}" stroke-width="4" fill="none" stroke-linecap="round"/>
  <ellipse cx="78" cy="196" rx="20" ry="12" fill="#f3a3a6" opacity=".7"/><ellipse cx="222" cy="196" rx="20" ry="12" fill="#f3a3a6" opacity=".7"/>
  <path d="M144 160Q150 172 158 164" stroke="${LIN}" stroke-width="4" fill="none" stroke-linecap="round"/>
  ${mundG(id,true)}</svg>`;};
const MUND=(w=200)=>{const id='lm'+(++ZID);return `<svg class="zs" viewBox="70 166 160 116" width="${w}" height="${Math.round(w*116/160)}" aria-hidden="true"><path d="M78 184Q150 170 222 184Q222 278 150 278Q78 278 78 184Z" fill="#e36f7e" stroke="${LIN}" stroke-width="5" stroke-linejoin="round"/>${mundG(id,false)}</svg>`;};
/* Zahnarzt-Dinge */
const ZA={
 spiegel:`<svg class="zs" viewBox="0 0 200 200" width="150" height="150" aria-hidden="true"><path d="M40 172L120 84" stroke="#8a96a3" stroke-width="12" stroke-linecap="round"/><path d="M40 172L120 84" stroke="${LIN}" stroke-width="16" stroke-linecap="round" opacity=".25"/><circle cx="144" cy="58" r="32" fill="#bfe3ff" stroke="${LIN}" stroke-width="5"/><path d="M128 48q8-12 22-12" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round"/></svg>`,
 sonde:`<svg class="zs" viewBox="0 0 200 200" width="150" height="150" aria-hidden="true"><path d="M40 172L120 84" stroke="#8a96a3" stroke-width="12" stroke-linecap="round"/><path d="M120 84L156 46Q170 30 158 22" stroke="${LIN}" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`,
 sauger:`<svg class="zs" viewBox="0 0 200 200" width="150" height="150" aria-hidden="true"><path d="M26 176Q50 120 112 112L162 70" stroke="#5aa3e0" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M26 176Q50 120 112 112L162 70" stroke="${LIN}" stroke-width="3" fill="none" opacity=".4"/><circle cx="166" cy="66" r="12" fill="#e9eef3" stroke="${LIN}" stroke-width="4"/></svg>`,
 lampe:`<svg class="zs" viewBox="0 0 200 200" width="150" height="150" aria-hidden="true">${[0,1,2,3,4,5,6,7].map(k=>{const a=k*Math.PI/4;return `<path d="M${f1(100+62*Math.cos(a))} ${f1(100+62*Math.sin(a))}L${f1(100+84*Math.cos(a))} ${f1(100+84*Math.sin(a))}" stroke="#f2b600" stroke-width="7" stroke-linecap="round"/>`;}).join('')}<circle cx="100" cy="100" r="46" fill="#ffe680" stroke="${LIN}" stroke-width="5"/></svg>`,
 stuhl:`<svg class="zs" viewBox="0 0 300 220" width="300" height="220" aria-hidden="true"><rect x="110" y="182" width="80" height="18" rx="6" fill="#8a96a3"/><rect x="140" y="150" width="20" height="36" fill="#8a96a3"/><path d="M60 140L210 140Q226 140 226 154L226 158L60 158Z" fill="#4fb3c8" stroke="${LIN}" stroke-width="4" stroke-linejoin="round"/><path d="M60 150L30 70Q26 58 38 56L50 56Q58 56 62 66L84 140Z" fill="#4fb3c8" stroke="${LIN}" stroke-width="4" stroke-linejoin="round"/><rect x="18" y="30" width="44" height="26" rx="12" fill="#4fb3c8" stroke="${LIN}" stroke-width="4"/><path d="M210 140L240 158L240 172" stroke="${LIN}" stroke-width="4" fill="none"/><path d="M250 200L250 40Q250 20 230 20L150 20" stroke="#8a96a3" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M130 10L170 10L164 40L136 40Z" fill="#ffe680" stroke="${LIN}" stroke-width="4" stroke-linejoin="round"/></svg>`};
/* Zahnreihen von Tieren (Seitenansicht, schematisch) */
const NAGE='M64 150C54 100 62 46 98 22C118 10 140 22 136 46C132 80 132 120 136 150C136 210 126 260 112 300C108 308 98 308 96 300C82 260 68 210 64 150Z';
function tierReihe(art,w=360){const R={fleisch:[['S',.42],['S',.42],['E',.85],['E',.5],['E',.55]],pflanze:[['S',.42],['S',.42],[null,.5],['B',.55],['B',.55],['B',.55]],nager:[['N',.8],[null,.5],['B',.42],['B',.42]],mensch:[['S',.45],['E',.5],['V',.48],['B',.52]]}[art];
  let x=10,g='';const base=125;
  R.forEach(([t,sc])=>{const bw=130*sc;if(t){const p=t==='N'?NAGE:ZP[t].p;g+=`<g transform="translate(${f1(x+bw/2)} ${base}) scale(${sc}) translate(-100 -150)"><path d="${p}" fill="${t==='N'?'#f2b04a':KR}" stroke="${LIN}" stroke-width="${f1(4/sc)}" stroke-linejoin="round"/></g>`;}x+=bw+6;});
  const W=Math.round(x+4),H=280;
  return `<svg class="zs" viewBox="0 0 ${W} ${H}" width="${w}" height="${Math.round(w*H/W)}" aria-hidden="true"><rect x="0" y="${base-8}" width="${W}" height="${H-base+8}" rx="14" fill="#f5c6c8"/>${g}</svg>`;}

/* ---------- Spiele/Werkzeuge nur für diese Kacheln ---------- */
Object.assign(EXTRA_T,{
 zuord:s=>{const K=shuffle(s.karten.map((x,i)=>({...x,i})));let wahl=null;
  const alle=()=>[...main.querySelectorAll('.zuk')],zonen=()=>[...main.querySelectorAll('.zudrop'),$('zuP')];
  const lege=(c,z)=>{z.appendChild(c);c.classList.remove('ok','bad','wahl');wahl=null;say();};
  return {html:`<div class="prompt">${s.q}</div><div class="zupool zudrop" id="zuP" data-k="">${K.map(c=>`<button class="zuk" data-i="${c.i}">${c.t}</button>`).join('')}</div>
     <div class="zuziele">${s.ziele.map(z=>`<div class="zuziel"><div class="zufig">${z.fig}</div><div class="zudrop" data-k="${z.k}"></div></div>`).join('')}</div>`,
   mount(){const stage=main.closest('#stage')||document.body;
    alle().forEach(c=>{c.onpointerdown=e=>{e.preventDefault();const sc=stage.getBoundingClientRect().width/1600||1,x0=e.clientX,y0=e.clientY;let zieh=false;c.setPointerCapture(e.pointerId);
      c.onpointermove=ev=>{const dx=(ev.clientX-x0)/sc,dy=(ev.clientY-y0)/sc;if(!zieh&&Math.hypot(dx,dy)>8){zieh=true;c.classList.add('zieht');}if(zieh)c.style.transform=`translate(${dx}px,${dy}px)`;};
      c.onpointerup=ev=>{c.onpointermove=c.onpointerup=null;c.style.transform='';c.classList.remove('zieht');
        if(zieh){c.style.visibility='hidden';const el=document.elementFromPoint(ev.clientX,ev.clientY);c.style.visibility='';const z=el&&el.closest('.zudrop,.zuziel');if(z)lege(c,z.classList.contains('zuziel')?z.querySelector('.zudrop'):z);return;}
        if(wahl===c){c.classList.remove('wahl');wahl=null;return;}if(wahl&&c.parentElement!==wahl.parentElement){lege(wahl,c.parentElement);return;}alle().forEach(x=>x.classList.remove('wahl'));wahl=c;c.classList.add('wahl');};};});
    main.querySelectorAll('.zuziel,#zuP').forEach(z=>z.addEventListener('click',e=>{if(!wahl||e.target.closest('.zuk'))return;lege(wahl,z.id==='zuP'?z:z.querySelector('.zudrop'));}));},
   check(){const frei=$('zuP').querySelectorAll('.zuk').length;let falsch=0;
     main.querySelectorAll('.zuziele .zudrop').forEach(z=>z.querySelectorAll('.zuk').forEach(c=>{const ok=s.karten[+c.dataset.i].k===z.dataset.k;c.classList.toggle('ok',ok);c.classList.toggle('bad',!ok);if(!ok)falsch++;}));
     if(falsch)return [false,`${falsch===1?'Eine Karte passt':falsch+' Karten passen'} noch nicht.`];
     if(frei)return [false,`Es ${frei===1?'fehlt noch eine Karte':'fehlen noch '+frei+' Karten'}.`];return [true,s.lob];},
   solve(){alle().forEach(c=>{const z=main.querySelector(`.zuziele .zudrop[data-k="${s.karten[+c.dataset.i].k}"]`);z.appendChild(c);c.classList.remove('bad','wahl');c.classList.add('ok');});wahl=null;}};},
 strich:s=>{const K='su-zaehne-strich',KAT=['0','1','2','3','4','5','6','7','8+'];let D=[];try{D=JSON.parse(localStorage.getItem(K)||'[]');}catch(e){}if(!Array.isArray(D))D=[];
  const sp=()=>{try{localStorage.setItem(K,JSON.stringify(D));}catch(e){}};
  const striche=n=>{let h='';for(let g=0;g<Math.ceil(n/5);g++){const m=Math.min(5,n-g*5);h+=`<svg viewBox="0 0 60 70" width="72" height="84">${Array.from({length:Math.min(4,m)},(_,k)=>`<path d="M${10+k*12} 8L${10+k*12} 62" stroke="#2b2b2b" stroke-width="5" stroke-linecap="round"/>`).join('')}${m===5?'<path d="M2 50L56 18" stroke="#e0453b" stroke-width="5" stroke-linecap="round"/>':''}</svg>`;}return h;};
  const zeig=()=>{const z=KAT.map((k,i)=>D.filter(x=>x===i).length);
    $('stS').innerHTML=KAT.map((k,i)=>`<div class="stsp"><div class="stz">${striche(z[i])}</div><b class="stn">${z[i]||''}</b><button class="stk" data-i="${i}">${k}</button></div>`).join('');
    $('stS').querySelectorAll('.stk').forEach(b=>b.onclick=()=>{D.push(+b.dataset.i);sp();zeig();});
    $('stI').textContent=D.length?`${D.length} ${D.length===1?'Kind hat':'Kinder haben'} mitgemacht.`:'Jedes Kind tippt auf seine Zahl.';};
  let neuK=0;
  return {html:`<div class="prompt">Wie viele Zähne hast du schon verloren?</div><div class="sub" style="margin:0" id="stI"></div><div class="stw" id="stS"></div>
      <div class="schalter"><button class="btn small" id="stZ">↶ Letzten Strich weg</button><button class="btn small" id="stN">🗑 Neue Liste</button></div>`,
   mount(){zeig();$('stZ').onclick=()=>{D.pop();sp();zeig();};$('stN').onclick=()=>{if(++neuK<2){$('stN').textContent='🗑 Wirklich? Nochmal tippen';later(()=>{neuK=0;$('stN').textContent='🗑 Neue Liste';},2500);return;}D=[];sp();neuK=0;$('stN').textContent='🗑 Neue Liste';zeig();};},noCheck:true};},
 quiz:s=>{let k=0,erg=[],gesperrt=false;const F=s.fragen;
  const zeig=()=>{gesperrt=false;const f=F[k];$('qzP').innerHTML=F.map((x,i)=>`<i class="${erg[i]===true?'ok':erg[i]===false?'no':i===k?'jetzt':''}"></i>`).join('');
    if(!f){const Z={};F.forEach((x,i)=>{(Z[x.ziel]=Z[x.ziel]||[]).push(erg[i]);});const n=erg.filter(Boolean).length;
      $('qzB').innerHTML=`<div class="prompt">${n} von ${F.length} richtig! ${n>=F.length-1?'🏅':'⭐'}</div><div class="qzz">${Object.entries(Z).map(([z,r])=>`<p class="${r.every(Boolean)?'gut':'ueben'}"><span>${r.every(Boolean)?'✅':'🔁'}</span>${z}</p>`).join('')}</div><div class="sub" style="margin:0">🔁 = Dieses Thema lohnt sich noch einmal.</div>`;
      $('qzW').hidden=true;$('qzN').hidden=false;return;}
    $('qzB').innerHTML=`<div class="prompt">${f.q}</div>${f.fig?`<div class="fig">${f.fig}</div>`:''}<div class="opts">${f.opts.map((o,i)=>`<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`;
    $('qzW').hidden=true;$('qzN').hidden=true;
    $('qzB').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(gesperrt)return;gesperrt=true;const r=+b.dataset.i===f.ok;erg[k]=r;
      $('qzB').querySelectorAll('.opt').forEach(x=>{if(+x.dataset.i===f.ok)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      say(r,r?(f.lob||'Richtig!'):'Nicht ganz – die richtige Antwort ist grün.');$('qzW').hidden=false;$('qzP').querySelectorAll('i')[k].className=r?'ok':'no';});};
  return {html:`<div class="qzwrap"><div class="punkte" id="qzP"></div><div class="qzb" id="qzB"></div><div class="schalter"><button class="btn prim" id="qzW" hidden>Weiter ▶</button><button class="btn prim" id="qzN" hidden>↺ Neues Quiz</button></div></div>`,
   mount(){zeig();$('qzW').onclick=()=>{k++;say();zeig();};$('qzN').onclick=()=>{s.neu();k=0;erg=[];say();zeig();};},noCheck:true};}
});

/* ---------- Bausteine für Aufgaben ---------- */
const zahlOpts=(r,d=[-2,2])=>{const o=new Set([r]);for(const x of shuffle([r+d[0],r+d[1],r-1,r+1,r+4,r-4]))if(o.size<3&&x>=0)o.add(x);return shuffle([...o]);};
const zahlAufg=(q,r,fig,lob)=>{const opts=zahlOpts(r);return {type:'choose',q,fig,opts:opts.map(String),ok:opts.indexOf(r),lob:lob||'Richtig!',tipp:'Zählt noch einmal genau.'};};
const stimmtListe=(A,M,m,n=8)=>take(m&&M?A.concat(M):A,n).map(([satz,ok,warum])=>({satz,ok,warum}));
const ampel={g:{n:'Grün: oft',c:'#2f9e4f'},y:{n:'Gelb: ab und zu',c:'#b08900'},r:{n:'Rot: selten',c:'#d64535'}};
const tipp={zw:'Schau genau: Wie lang ist die Wurzel? Wo ist der neue Zahn?'};
/* Kacheltexte ins Quiz: Ziel-Sätze kurz */
const ZIEL_KURZ={1:'Wozu wir Zähne brauchen',2:'Zahnarten und ihre Aufgaben',3:'Das Milchgebiss',4:'Der Zahnwechsel',5:'Das bleibende Gebiss',6:'Krone, Zahnhals, Wurzel',7:'Wie ein Loch entsteht',8:'Zähne putzen',9:'Zahngesund essen',10:'Beim Zahnarzt',11:'Tierzähne',12:'Milchzahn-Bräuche'};

const KX={
/* ===== 1 Meine Zähne ===== */
1:{ziel:['Ich kann erzählen, was ich über meine Zähne schon weiß.','Ich weiß, wozu wir Zähne brauchen.'],
 impuls:{q:'Was weißt du schon über deine Zähne?',fig:`<div class="zfig" style="align-items:center">${LACHEN(280)}</div>`,sub:'Schau in den Spiegel: Wie viele Zähne siehst du? Hast du eine Lücke?'},
 info:[`<div class="prompt">Wozu brauchen wir Zähne?</div><div class="tbl">${[['🍎','Essen','abbeißen und kauen'],['🗣️','Sprechen','zum Beispiel S, Z und F'],['😁','Lachen','ein schönes Lächeln']].map(([e,a,b])=>`<div style="--k:#d2553c;min-width:330px"><p class="emo" style="font-size:96px;margin:0">${e}</p><h3 style="font-size:40px">${a}</h3><p>${b}</p></div>`).join('')}</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Zähne brauchen wir zum Essen, zum Sprechen und zum Lachen.<small>Darum pflegen wir sie gut.</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Zahnschmelz ist das Härteste an unserem Körper.<small>Er ist sogar härter als Knochen.<br>Aber: Was kaputt ist, wächst nicht wieder nach.</small></div>`}],
 mit:[{q:'Wir forschen mit dem Spiegel.',steps:['Zähl deine Zähne oben.','Zähl deine Zähne unten.','Hast du eine Lücke oder einen Wackelzahn?','Erzähl deinem Partnerkind, was du siehst.']}],
 versuch:{titel:'Zähne helfen beim Sprechen',frage:'Brauchen wir die Zähne zum Sprechen?',material:['ein Handspiegel'],
  schritte:['Sag langsam „Sssonne“ und schau in den Spiegel.','Sag „Fffisch“. Wo liegt deine Unterlippe?','Zieh die Lippen über die Zähne und sag „Zahnfee“. Wie klingt das?'],
  beob:'Bei S und Z zischt die Luft an den Zähnen vorbei. Bei F liegt die Unterlippe an den oberen Zähnen. Ohne Zähne klingen diese Laute ganz anders.'},
 woerter:[{a:'der',w:'Zahn',pl:'die Zähne',bild:zahn('S',{w:46})},{a:'der',w:'Mund',pl:'die Münder',bild:MUND(120)},{a:'die',w:'Lippe',pl:'die Lippen',bild:'👄'},{a:'die',w:'Zunge',pl:'die Zungen',bild:'👅'},
  {a:'die',w:'Zahnlücke',pl:'die Zahnlücken',bild:LACHEN(96)},{a:'der',w:'Wackelzahn',pl:'die Wackelzähne',bild:zwBild(2,84,false)},{w:'beißen',bild:'🍎'},{w:'kauen',bild:'🥕'},{w:'sprechen',bild:'🗣️'},{w:'lachen',bild:'😁'}],
 ex:[
  {b:'Unsere Zahnlücken-Liste',type:'strich',icon:'sort',txt:'Klassen-Strichliste',gen:m=>[{}]},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>stimmtListe([
    ['Babys werden meistens ohne Zähne geboren.',true,'Die ersten Milchzähne kommen mit etwa einem halben Jahr.'],['Erwachsene haben mehr Zähne als Kinder.',true,'Kinder haben 20 Milchzähne, Erwachsene bis zu 32 Zähne.'],
    ['Zähne braucht man nur zum Essen.',false,'Wir brauchen sie auch zum Sprechen und zum Lachen.'],['Wenn ein Milchzahn ausfällt, wächst ein neuer Zahn nach.',true,'Darunter wartet schon der bleibende Zahn.'],
    ['Bleibende Zähne wachsen nach, wenn sie kaputtgehen.',false,'Bleibende Zähne gibt es nur einmal. Wir müssen sie ein Leben lang pflegen.'],['Zähne haben Wurzeln.',true,'Die Wurzeln stecken im Kiefer.'],
    ['Alle Zähne sehen gleich aus.',false,'Es gibt Schneidezähne, Eckzähne und Backenzähne.'],['Haie bekommen immer wieder neue Zähne.',true,'Haie haben mehrere Zahnreihen. Neue Zähne rücken nach.']],
    [['Zahnschmelz ist härter als Knochen.',true,'Zahnschmelz ist das Härteste in unserem Körper.']],m)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Wozu brauchen wir Zähne?',satz:'Wir brauchen Zähne, damit',beispiel:'wir essen, sprechen und lachen können.',fig:LACHEN(260)},
    {frage:'Was wäre, wenn wir keine Zähne hätten?',satz:'Wenn wir keine Zähne hätten, dann',beispiel:'könnten wir nur weiches Essen essen. Manche Wörter könnten wir schlecht sprechen.',fig:EMO('🤔',170)},
    {frage:'Warum freuen sich viele Kinder über einen Wackelzahn?',satz:'Viele Kinder freuen sich, weil',beispiel:'sie größer werden und bald ein neuer Zahn kommt.',fig:zwBild(2,200,false)}])},
  {b:'Zahn-Duell: Wer hat mehr Zähne?',type:'choose',icon:'stern',game:true,n:6,gen:m=>take([
    [['👶','Baby'],['🧒','Kind'],1,'Babys haben meistens noch keine Zähne, Kinder haben 20.'],[['🧒','Kind'],['🧑','Erwachsener'],1,'Kind: 20 Zähne, Erwachsener: bis zu 32.'],
    [['🐕','Hund'],['🧑','Mensch'],0,'Ein erwachsener Hund hat 42 Zähne, ein Mensch bis zu 32.'],[['🐔','Huhn'],['🐈','Katze'],1,'Vögel haben keine Zähne. Eine Katze hat 30.'],
    [['🦈','Hai'],['🧑','Mensch'],0,'Haie haben viele Reihen Zähne – Hunderte!'],[['🐌','Schnecke'],['🐕','Hund'],0,'Schnecken haben viele tausend winzige Zähnchen auf ihrer Raspelzunge.']],6)
    .map(([A,B,ok,lob])=>({type:'choose',q:'Wer hat mehr Zähne?',opts:[A,B].map(([e,n])=>`<span class="zopt">${EMO(e,90)}${n}</span>`),ok,lob:'Richtig! '+lob,tipp:'Rate ruhig – dann erfahrt ihr die Lösung.'}))}]},

/* ===== 3 Das Milchgebiss ===== */
3:{ziel:['Ich weiß: Das Milchgebiss hat 20 Zähne.','Ich kann die Zahnarten im Milchgebiss zeigen und zählen.'],zielMehr:['Ich weiß, wann die Milchzähne kommen.'],
 impuls:{q:'Wie viele Zähne hat ein Kind?',fig:gebiss({h:390}),sub:'Schätzt zuerst – dann zählen wir!'},
 info:[`<div class="prompt">Das Milchgebiss</div><div class="zfig" style="align-items:center;gap:70px">${gebiss({h:500,farbe:true})}<div class="seitl">${legende()}<p>Oben <b>10</b> Zähne,<br>unten <b>10</b> Zähne.<br>Zusammen <b>20</b> Milchzähne.</p></div></div>`,
  `<div class="prompt">In jedem Kiefer</div><div class="zfig" style="gap:60px">${['S','E','B'].map(t=>`<figure>${zahn(t,{w:110,farbe:true})}<figcaption style="color:${ZF[t].c}">${{S:4,E:2,B:4}[t]} ${ZF[t].pl}</figcaption></figure>`).join('')}</div><div class="merk" style="font-size:46px;padding:12px 40px">4 + 2 + 4 = 10</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Milchzähne sind kleiner und heller als bleibende Zähne.<small>Sie halten den Platz frei für die neuen Zähne.</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Wann kommen die Milchzähne?<small>Die ersten kommen mit etwa einem halben Jahr.<br>Mit etwa 2 bis 3 Jahren sind alle 20 da.</small></div>`}],
 mit:[{q:'Wir zählen die Milchzähne.',fig:gebiss({h:300,farbe:true}),steps:['Oben: 4 Schneidezähne + 2 Eckzähne + 4 Backenzähne = 10','Unten genauso: 10','10 + 10 = 20 Milchzähne']}],
 woerter:[{a:'das',w:'Milchgebiss',pl:'die Milchgebisse',bild:gebiss({h:90,farbe:true,kiefer:'oben',beschr:false})},{a:'der',w:'Milchzahn',pl:'die Milchzähne',bild:zahn('S',{w:46})},
  {a:'der',w:'Oberkiefer',pl:'die Oberkiefer',bild:gebiss({h:80,kiefer:'oben',beschr:false})},{a:'der',w:'Unterkiefer',pl:'die Unterkiefer',bild:gebiss({h:80,kiefer:'unten',beschr:false})},
  {w:'oben',bild:'⬆️'},{w:'unten',bild:'⬇️'},{w:'zählen',bild:'🔢'},{w:'zwanzig',bild:'<b style="font-size:70px">20</b>'}],
 ex:[
  {b:'Zähne zählen',type:'choose',n:6,gen:m=>take([['Wie viele Zähne hat das Milchgebiss?',20],['Wie viele Zähne sind oben?',10],['Wie viele Eckzähne hat das Milchgebiss?',4],['Wie viele Schneidezähne sind unten?',4],['Wie viele Backenzähne hat das Milchgebiss?',8],['Wie viele Schneidezähne hat das Milchgebiss?',8],['Wie viele Zähne sind unten?',10]],6).map(([q,r])=>zahlAufg(q,r,gebiss({h:400,farbe:true}),`Richtig – ${r}!`))},
  {b:'Welcher Zahn fehlt?',type:'choose',n:6,gen:m=>{const G=gebissGeo('milch');return ohneDoppel(['S','E','B'],6).map(t=>{const z=pick(G.teeth.filter(x=>x.typ===t));
    return {type:'choose',q:'Hier fehlt ein Zahn. Welcher ist es?',fig:gebiss({h:420,fehlt:z.i}),opts:['Schneidezahn','Eckzahn','Backenzahn'],ok:['S','E','B'].indexOf(t),lob:`Richtig – ein ${ZF[t].n} fehlt!`,tipp:'Zähl von vorne: Schneidezähne, Eckzahn, Backenzähne.'};});}},
  {b:'Rechnen mit Zähnen',type:'choose',n:6,gen:m=>take([['Oben sind 4 Schneidezähne, unten auch 4. Wie viele zusammen?',8],['Lea hat 20 Milchzähne. 2 sind schon ausgefallen. Wie viele hat sie noch?',18],
    ['Oben 10 Zähne, unten 10 Zähne. Wie viele zusammen?',20],['Tom hat oben 3 Lücken und unten 2. Wie viele Lücken hat er?',5],['Oben 2 Eckzähne, unten 2 Eckzähne. Wie viele zusammen?',4],
    ['Mia hat 20 Milchzähne. 4 sind ausgefallen. Wie viele hat sie noch?',16],['In einem Kiefer: 4 + 2 + 4. Wie viele Zähne sind das?',10]],6).map(([q,r])=>zahlAufg(q,r,'',`Richtig – ${r}!`))},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Warum heißen sie wohl Milchzähne?',satz:'Ich glaube, sie heißen Milchzähne, weil',beispiel:'sie so hell sind wie Milch. Und weil Babys sie bekommen, wenn sie noch Milch trinken.',fig:EMO('🥛',170)},
    {frage:'Warum brauchen Kinder Milchzähne, wenn sie doch ausfallen?',satz:'Kinder brauchen Milchzähne, weil',beispiel:'sie damit essen und sprechen. Und sie halten den Platz für die neuen Zähne frei.',fig:gebiss({h:300,farbe:true})},
    {frage:'Warum hat ein Kind weniger Zähne als ein Erwachsener?',satz:'Ein Kind hat weniger Zähne, weil',beispiel:'sein Kiefer noch klein ist. Es ist noch kein Platz für mehr Zähne.',fig:EMO('🧒',170)}])},
  {b:'Wo bin ich? – Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const G=gebissGeo('milch'),L={S:{n:'Schneidezahn',c:ZF.S.c,emo:'✂️',bew:'Hände wie eine Schere zuklappen'},E:{n:'Eckzahn',c:ZF.E.c,emo:'🍴',bew:'Finger spitz machen und festhalten'},B:{n:'Backenzahn',c:ZF.B.c,emo:'✊',bew:'Fäuste aufeinander reiben'}};
    const s={L,frage:'Welcher Zahn leuchtet? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['S','E','B'],10).map(k=>{const z=pick(G.teeth.filter(z=>z.typ===k));return {k,fig:gebiss({h:205,kiefer:z.sy>0?'oben':'unten',mark:z.i,beschr:false})};});};s.neu();return [s];}}]},

/* ===== 4 Der Zahnwechsel ===== */
4:{ziel:['Ich kann erklären, wie ein Milchzahn ausfällt und ein neuer Zahn kommt.','Ich weiß, dass hinten neue Backenzähne dazukommen.'],zielMehr:['Ich kenne die Reihenfolge beim Zahnwechsel.'],
 impuls:{q:'Hattest du schon einen Wackelzahn? Was ist da passiert?',fig:zwBild(2,190),sub:'Erzählt: Wie hat es sich angefühlt?'},
 info:[`<div class="prompt">So kommt ein neuer Zahn</div><div class="zfig" style="gap:22px">${[0,1,2,3].map(i=>`<figure style="width:340px">${zwBild(i,270)}<figcaption style="font-size:24px;font-weight:700"><span class="kbuch" style="background:#b86f00">${i+1}</span>${ZW_TEXT[i]}</figcaption></figure>`).join('')}</div>`,
  `<div class="prompt">Wann wechseln die Zähne?</div><div class="tbl">${[['🧒','ab etwa 6 Jahren','Der Zahnwechsel beginnt.'],['✂️','zuerst vorne','Meistens wackeln zuerst die Schneidezähne.'],['🧑','bis etwa 12 Jahre','Dann sind fast alle bleibenden Zähne da.']].map(([e,a,b])=>`<div style="--k:#b86f00;min-width:300px;max-width:420px"><p class="emo" style="font-size:80px;margin:0">${e}</p><h3 style="font-size:34px">${a}</h3><p>${b}</p></div>`).join('')}</div>`,
  `<div class="prompt">Ein besonderer Backenzahn</div><div class="zfig" style="align-items:center;gap:60px">${gebiss({art:'wechsel',h:470,farbe:true,markT:'M'})}<div class="seitl" style="max-width:620px"><p>Mit etwa 6 Jahren kommt <b>hinten ein neuer großer Backenzahn</b> dazu (gelb).</p><p>Dafür fällt kein Milchzahn aus. Er ist schon ein <b>bleibender Zahn</b> – putz ihn gut!</p></div></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Die Reihenfolge beim Zahnwechsel<small>6 bis 8 Jahre: der große Backenzahn hinten und die Schneidezähne vorne.<br>Etwa 9 bis 13 Jahre: die vorderen Backenzähne und die Eckzähne.<br>Bei jedem Kind ist das ein bisschen anders.</small></div>`}],
 mit:[{q:'Was passiert beim Wackelzahn?',fig:'',steps:ZW_TEXT.map((t,i)=>`${i+1}. ${t}`)}],
 woerter:[{a:'der',w:'Wackelzahn',pl:'die Wackelzähne',bild:zwBild(2,84,false)},{a:'die',w:'Zahnlücke',pl:'die Zahnlücken',bild:zwBild(3,84,false)},{a:'der',w:'Milchzahn',pl:'die Milchzähne',bild:zahn('S',{w:46})},
  {a:'der',w:'bleibende Zahn',pl:'die bleibenden Zähne',bild:zahn('S',{w:54,fill:'#fbf1d6'})},{a:'die',w:'Wurzel',pl:'die Wurzeln',bild:zahn('S',{w:46,wHl:true})},{w:'wackeln',bild:'〰️'},{w:'ausfallen',bild:zwBild(3,84,false)},{w:'wachsen',bild:'🌱'}],
 ex:[
  {b:'Was kommt zuerst?',type:'reihe',icon:'build',n:1,gen:m=>[{q:'Bring die Bilder in die richtige Reihenfolge.',cards:[0,1,2,3].map(i=>`${zwBild(i,64,false)}<span style="font-size:26px">${ZW_TEXT[i]}</span>`),lob:'Richtig – so kommt ein neuer Zahn!'}]},
  {b:'Welches Bild passt?',type:'choose',n:4,gen:m=>shuffle([0,1,2,3]).map(i=>({type:'choose',q:ZW_TEXT[i],opts:[0,1,2,3].map(j=>zwBild(j,180,false)),ok:i,lob:'Richtig!',tipp:tipp.zw}))},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>stimmtListe([
    ['Unter dem Milchzahn wächst schon der neue Zahn.',true,'Er schiebt sich langsam nach oben.'],['Ein Wackelzahn tut immer sehr weh.',false,'Meistens tut er kaum weh. Manchmal blutet es ein kleines bisschen.'],
    ['Der Zahnwechsel beginnt mit etwa 6 Jahren.',true,'Bei manchen Kindern etwas früher, bei anderen etwas später.'],['Wenn ein bleibender Zahn ausfällt, kommt noch ein neuer.',false,'Bleibende Zähne gibt es nur einmal.'],
    ['Der große Backenzahn hinten ist ein Milchzahn.',false,'Er ist schon ein bleibender Zahn – und kommt mit etwa 6 Jahren.'],['Die Wurzel vom Milchzahn wird kürzer, bevor er ausfällt.',true,'Darum wackelt er.'],
    ['Alle Kinder verlieren ihre Zähne gleich schnell.',false,'Bei jedem Kind ist das anders. Das ist ganz normal.'],['In die Lücke wächst ein neuer Zahn.',true,'Das dauert ein paar Wochen.']],
    [['Die Eckzähne wechseln als Erstes.',false,'Meistens wechseln zuerst die Schneidezähne vorne.']],m)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Warum wackelt ein Milchzahn?',satz:'Ein Milchzahn wackelt, weil',beispiel:'seine Wurzel immer kürzer wird. Der neue Zahn schiebt von unten.',fig:zwBild(2,200,false)},
    {frage:'Warum musst du den großen Backenzahn hinten besonders gut putzen?',satz:'Ich muss ihn gut putzen, weil',beispiel:'er schon ein bleibender Zahn ist. Er bleibt ein Leben lang.',fig:gebiss({art:'wechsel',h:300,farbe:true,markT:'M',beschr:false})},
    {frage:'Warum ist eine Zahnlücke nicht schlimm?',satz:'Eine Zahnlücke ist nicht schlimm, weil',beispiel:'bald ein neuer Zahn hineinwächst.',fig:LACHEN(260)}])},
  {b:'Milchzahn oder bleibender Zahn?',type:'sort',icon:'sort',game:true,gen:m=>[{q:'Was passt? Sortiere!',cats:[{k:'m',n:'Milchzahn',c:'#7b4fc4'},{k:'b',n:'bleibender Zahn',c:'#14806f'}],
    items:shuffle([['fällt aus','m'],['Davon gibt es 20.','m'],['Babys bekommen ihn.','m'],['klein und hell','m'],['bleibt ein Leben lang','b'],['Davon gibt es bis zu 32.','b'],['wächst nicht nach','b'],['Der Weisheitszahn','b']]).map(([t,k])=>({t,k,h:'Überlege: Fällt er aus oder bleibt er?'}))}]}]},

/* ===== 5 Das bleibende Gebiss ===== */
5:{ziel:['Ich weiß: Das bleibende Gebiss hat 32 Zähne.','Ich kenne vordere und hintere Backenzähne.'],zielMehr:['Ich weiß, was Weisheitszähne sind.'],
 impuls:{q:'Erwachsene haben mehr Zähne.<br>Wie viele mehr?',fig:`<div class="zfig" style="align-items:center;gap:50px">${gebiss({h:230})}${gebiss({art:'bleibend',h:300})}</div>`,sub:'Vergleicht: Wo sind Zähne dazugekommen?'},
 info:[`<div class="prompt">Das bleibende Gebiss</div><div class="zfig" style="align-items:center;gap:60px">${gebiss({art:'bleibend',h:530,farbe:true})}<div class="seitl"><div class="legende">${[['S','Schneidezähne'],['E','Eckzähne'],['V','vordere Backenzähne'],['B','hintere Backenzähne']].map(([t,n])=>`<span style="--k:${t==='V'?'#3b7a47':ZF[t==='V'?'B':t].c};--kb:${t==='V'?VB:ZF[t].f}"><i></i>${n}</span>`).join('')}</div><p>Oben <b>16</b>, unten <b>16</b>:<br>zusammen <b>32</b> Zähne.</p></div></div>`,
  `<div class="prompt">In jedem Kiefer</div><div class="zfig" style="gap:46px">${[['S',4,'Schneidezähne'],['E',2,'Eckzähne'],['V',4,'vordere Backenzähne'],['B',6,'hintere Backenzähne']].map(([t,n,name])=>`<figure>${zahn(t,{w:100,farbe:true})}<figcaption>${n} ${name}</figcaption></figure>`).join('')}</div><div class="merk" style="font-size:46px;padding:12px 40px">4 + 2 + 4 + 6 = 16</div>`,
  `<div class="prompt">Was ist neu?</div><div class="zfig" style="align-items:center;gap:50px">${gebiss({h:330,farbe:true})}<span class="emo" style="font-size:80px">➜</span>${gebiss({art:'bleibend',h:420,farbe:true})}</div><div class="sub" style="margin:0;max-width:1300px">Die vorderen Backenzähne wachsen dort, wo vorher die Milch-Backenzähne waren. Die hinteren Backenzähne kommen ganz neu dazu – ohne Milchzahn davor.</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Bleibende Zähne bleiben ein Leben lang.<small>Sie wachsen nicht nach – darum pflegen wir sie gut.</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Die Weisheitszähne<small>Ganz hinten wachsen bei vielen Erwachsenen die Weisheitszähne –<br>oft erst mit 17 bis 25 Jahren. Bei manchen Menschen kommen sie nie.</small></div>`}],
 mit:[{q:'Wir zählen das bleibende Gebiss.',fig:gebiss({art:'bleibend',h:300,farbe:true}),steps:['In einem Kiefer: 4 + 2 + 4 + 6 = 16','Oben 16, unten 16: 16 + 16 = 32','32 − 20 = 12: Erwachsene haben 12 Zähne mehr als Kinder.']}],
 woerter:[{a:'das',w:'bleibende Gebiss',pl:'die bleibenden Gebisse',bild:gebiss({art:'bleibend',h:90,farbe:true,kiefer:'oben',beschr:false})},{a:'der',w:'vordere Backenzahn',pl:'die vorderen Backenzähne',bild:zahn('V',{w:50,farbe:true})},
  {a:'der',w:'hintere Backenzahn',pl:'die hinteren Backenzähne',bild:zahn('B',{w:54,farbe:true})},{a:'der',w:'Weisheitszahn',pl:'die Weisheitszähne',bild:zahn('B',{w:54,fill:WB})},
  {a:'der',w:'Erwachsene',pl:'die Erwachsenen',bild:'🧑'},{w:'zweiunddreißig',bild:'<b style="font-size:70px">32</b>'},{w:'ein Leben lang',bild:'⏳'},{w:'zerkleinern',bild:'🥜'}],
 ex:[
  {b:'Im Gebiss finden',type:'gtap',icon:'tap',n:4,gen:m=>shuffle(['S','E','V','H']).map(t=>{const n={S:8,E:4,V:8,H:12}[t],wort=t==='V'?'<b style="color:#3b7a47">vorderen Backenzähne</b>':t==='H'?`<b style="color:${ZF.B.c}">hinteren Backenzähne</b>`:farbWort(t),pl=t==='V'?'vordere Backenzähne':t==='H'?'hintere Backenzähne':ZF[t].pl;
    return {q:`Tippe alle ${wort} an.`,ziel:t,art:'bleibend',lob:`Richtig! Das bleibende Gebiss hat ${n} ${pl}${t==='H'?' – mit den 4 Weisheitszähnen':''}.`};})},
  {b:'Zählen und rechnen',type:'choose',n:6,gen:m=>take([['Wie viele Zähne hat das bleibende Gebiss?',32],['Wie viele Zähne sind oben?',16],['Wie viele hintere Backenzähne sind in einem Kiefer?',6],['32 Zähne und 20 Milchzähne: Wie viele mehr hat ein Erwachsener?',12],
    ['Wie viele Weisheitszähne kann ein Mensch haben?',4],['Wie viele vordere Backenzähne hat das ganze Gebiss?',8],['Wie viele Eckzähne hat das bleibende Gebiss?',4]],6).map(([q,r])=>zahlAufg(q,r,gebiss({art:'bleibend',h:380,farbe:true}),`Richtig – ${r}!`))},
  {b:'Welches Gebiss ist das?',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>[{q:'Schiebe die Wortkarten zum passenden Gebiss.',
    ziele:[{k:'m',fig:gebiss({h:230,farbe:true,beschr:false})},{k:'b',fig:gebiss({art:'bleibend',h:250,farbe:true,beschr:false})}],
    karten:[['Milchgebiss','m'],['bleibendes Gebiss','b'],['20 Zähne','m'],['32 Zähne','b'],['Kinder','m'],['Erwachsene','b'],['Die Zähne fallen aus.','m'],['Die Zähne bleiben ein Leben lang.','b']].concat(m?[['mit Weisheitszähnen','b']]:[]).map(([t,k])=>({t,k})),
    lob:'Richtig zugeordnet!'}]},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>{const F=[
    {frage:'Warum haben Erwachsene mehr Zähne als Kinder?',satz:'Erwachsene haben mehr Zähne, weil',beispiel:'ihr Kiefer größer ist. Hinten ist Platz für mehr Backenzähne.',fig:gebiss({art:'bleibend',h:300,farbe:true,beschr:false})},
    {frage:'Warum muss man bleibende Zähne besonders gut pflegen?',satz:'Man muss bleibende Zähne gut pflegen, weil',beispiel:'sie nicht nachwachsen. Sie müssen ein Leben lang halten.',fig:EMO('✨',160)},
    {frage:'Warum gibt es vordere und hintere Backenzähne?',satz:'Es gibt vordere und hintere Backenzähne, weil',beispiel:'die vorderen das Essen zerkleinern und die hinteren es zermahlen.',fig:`<div class="zfig">${zahn('V',{w:110,farbe:true})}${zahn('B',{w:130,farbe:true})}</div>`}];
    if(m)F.push({frage:'Warum heißen sie wohl Weisheitszähne?',satz:'Ich glaube, sie heißen Weisheitszähne, weil',beispiel:'sie erst kommen, wenn man schon erwachsen und klug ist.',fig:zahn('B',{w:150,fill:WB})});return shuffle(F);}},
  {b:'Gebiss-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const G=gebissGeo('bleibend'),L={S:{n:'Schneidezahn',c:ZF.S.c,emo:'✂️',bew:'Hände wie eine Schere zuklappen'},E:{n:'Eckzahn',c:ZF.E.c,emo:'🍴',bew:'Finger spitz machen und festhalten'},V:{n:'vorderer Backenzahn',c:'#3b7a47',emo:'👊',bew:'Fäuste aufeinander drücken'},H:{n:'hinterer Backenzahn',c:ZF.B.c,emo:'✊',bew:'Fäuste aufeinander reiben'}};
    const passt=(z,k)=>k==='V'?z.t==='V':k==='H'?(z.t==='M'||z.t==='W'):z.typ===k;
    const s={L,frage:'Welcher Zahn leuchtet? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['S','E','V','H'],10).map(k=>{const z=pick(G.teeth.filter(z=>passt(z,k)));return {k,fig:gebiss({art:'bleibend',h:205,kiefer:z.sy>0?'oben':'unten',mark:z.i,beschr:false})};});};s.neu();return [s];}}]},

/* ===== 6 So ist ein Zahn gebaut ===== */
6:{ziel:['Ich kann Krone, Zahnhals und Wurzel zeigen und benennen.'],zielMehr:['Ich kenne Zahnschmelz, Zahnbein und Zahnmark.'],
 impuls:{q:'Wir sehen nur einen Teil vom Zahn.<br>Was ist wohl unter dem Zahnfleisch?',fig:zahnSchnitt({modus:'versteckt',w:170}),sub:'Vermutet zuerst!'},
 info:[`<div class="prompt">Krone, Zahnhals und Wurzel</div><div class="zfig" style="align-items:center;gap:40px">${zahnSchnitt({labels:['Krone','Zahnhals','Wurzel'],w:860})}<div class="seitl" style="max-width:520px"><p>Die <b>Krone</b> sehen wir.</p><p>Der <b>Zahnhals</b> ist am Zahnfleisch.</p><p>Die <b>Wurzel</b> steckt im Kiefer.</p></div></div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Die Wurzel hält den Zahn fest im Kiefer –<small>so wie die Wurzel einen Baum im Boden festhält. 🌳</small></div>`,
  {mehr:true,html:`<div class="prompt">Ein Zahn von innen</div><div class="zfig" style="align-items:center;gap:30px">${zahnSchnitt({modus:'schnitt',labels:['Zahnschmelz','Zahnbein','Zahnmark','Zahnfleisch','Kieferknochen','Krone','Wurzel'],w:880})}<div class="seitl" style="max-width:460px;font-size:28px"><p><b>Zahnschmelz:</b> außen, ganz hart</p><p><b>Zahnbein:</b> darunter</p><p><b>Zahnmark:</b> innen, mit Nerven und Blut</p></div></div>`},
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Zahnschmelz ist das Härteste in unserem Körper.<small>Im Zahnmark sind Nerven. Darum spüren wir Kälte –<br>und darum tut ein tiefes Loch weh.</small></div>`}],
 mit:[{q:'Wir zeigen am eigenen Zahn.',steps:['Zeig auf die Krone: der weiße Teil, den du siehst.','Fahr mit der Zunge dorthin, wo das Zahnfleisch anfängt: Dort ist der Zahnhals.','Die Wurzel kannst du nicht sehen – sie steckt im Kiefer.']}],
 woerter:[{a:'die',w:'Krone',pl:'die Kronen',bild:zahnSchnitt({hl:'Krone',w:56})},{a:'der',w:'Zahnhals',pl:'die Zahnhälse',bild:zahnSchnitt({hl:'Zahnhals',w:56})},{a:'die',w:'Wurzel',pl:'die Wurzeln',bild:zahnSchnitt({hl:'Wurzel',w:56})},
  {a:'das',w:'Zahnfleisch',bild:'<span style="display:inline-block;width:90px;height:40px;border-radius:20px;background:#f5a9ab"></span>'},{a:'der',w:'Kiefer',pl:'die Kiefer',bild:'<span style="display:inline-block;width:90px;height:50px;border-radius:12px;background:#efdcb4"></span>'},
  {a:'der',w:'Zahnschmelz',bild:zahnSchnitt({modus:'schnitt',w:56}),mehr:true},{a:'das',w:'Zahnbein',bild:zahnSchnitt({modus:'schnitt',w:56}),mehr:true},{a:'das',w:'Zahnmark',bild:zahnSchnitt({modus:'schnitt',w:56}),mehr:true},{a:'der',w:'Nerv',pl:'die Nerven',bild:'⚡',mehr:true}],
 ex:[
  {b:'Was zeigt der Pfeil?',type:'choose',n:6,gen:m=>{const T=m?['Krone','Zahnhals','Wurzel','Zahnschmelz','Zahnbein','Zahnmark']:['Krone','Zahnhals','Wurzel'];
    return ohneDoppel(T,6).map(t=>({type:'choose',q:'Was zeigt der Pfeil?',fig:zahnSchnitt({modus:m?'schnitt':'aussen',pfeil:t,w:m?440:540}),opts:T,ok:T.indexOf(t),lob:`Richtig – ${t==='Zahnbein'||t==='Zahnmark'?'das':t==='Zahnhals'||t==='Zahnschmelz'?'der':'die'} ${t}!`,tipp:'Oben die Krone, in der Mitte der Zahnhals, unten die Wurzel.'}));}},
  {b:'Von oben nach unten',type:'reihe',icon:'build',n:1,txt:'mit „Mehr wissen“ 2 Aufgaben',gen:m=>{const L=[{q:'Was kommt von oben nach unten?',cards:['Krone','Zahnhals','Wurzel'],lob:'Richtig: Krone, Zahnhals, Wurzel.'}];
    if(m)L.push({q:'Was kommt von außen nach innen?',cards:['Zahnschmelz','Zahnbein','Zahnmark'],lob:'Richtig: Zahnschmelz, Zahnbein, Zahnmark.'});return L;}},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>stimmtListe([
    ['Die Krone ist der Teil, den wir sehen.',true,'Die Krone schaut aus dem Zahnfleisch heraus.'],['Die Wurzel sieht man, wenn man lacht.',false,'Die Wurzel steckt unsichtbar im Kiefer.'],
    ['Backenzähne können mehrere Wurzeln haben.',true,'Große Backenzähne haben zwei oder drei Wurzeln.'],['Der Zahnhals ist dort, wo das Zahnfleisch anfängt.',true,''],
    ['Zahnschmelz ist weich.',false,'Zahnschmelz ist das Härteste im Körper.'],['Die Wurzel hält den Zahn fest.',true,'So wie die Wurzel einen Baum.'],
    ['Ein Zahn besteht nur aus der Krone.',false,'Er hat Krone, Zahnhals und Wurzel.'],['Das Zahnfleisch umschließt den Zahnhals.',true,'Es schützt die Wurzel.']],
    [['Im Zahnmark sind Nerven.',true,'Darum spüren wir Kälte oder Schmerzen.'],['Das Zahnbein liegt außen.',false,'Außen liegt der Zahnschmelz, darunter das Zahnbein.']],m)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>{const F=[
    {frage:'Warum hat ein Zahn eine Wurzel?',satz:'Ein Zahn hat eine Wurzel, damit',beispiel:'er fest im Kiefer sitzt und nicht wackelt.',fig:zahnSchnitt({hl:'Wurzel',w:180})},
    {frage:'Warum ist der Zahnschmelz so hart?',satz:'Der Zahnschmelz ist hart, damit',beispiel:'wir auch harte Sachen beißen können, ohne dass der Zahn kaputtgeht.',fig:EMO('🥜',160)},
    {frage:'Warum sehen wir die Wurzel nicht?',satz:'Wir sehen die Wurzel nicht, weil',beispiel:'sie im Kiefer steckt. Das Zahnfleisch deckt sie zu.',fig:zahnSchnitt({modus:'versteckt',w:180})}];
    if(m)F.push({frage:'Warum tut ein Zahn bei Eis manchmal weh?',satz:'Ein Zahn tut bei Eis weh, weil',beispiel:'innen im Zahnmark Nerven sind. Sie spüren die Kälte.',fig:EMO('🍦',160)});return shuffle(F);}},
  {b:'Zahn-Teile-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={Krone:{n:'Krone',c:'#c2407e',emo:'👑',bew:'Hände auf den Kopf'},Zahnhals:{n:'Zahnhals',c:'#7b4fc4',emo:'🧣',bew:'Hände an den Hals'},Wurzel:{n:'Wurzel',c:'#8a6a00',emo:'🌳',bew:'Hände auf die Füße'}};
    const s={L,frage:'Welcher Teil leuchtet? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['Krone','Zahnhals','Wurzel'],10).map(k=>({k,fig:zahnSchnitt({hl:k,w:150})}));};s.neu();return [s];}}]},

/* ===== 7 Wie entsteht ein Loch? ===== */
7:{ziel:['Ich kann erklären, wie ein Loch im Zahn entsteht.','Ich weiß, wie ich meine Zähne davor schütze.'],zielMehr:['Ich weiß, wie Fluorid die Zähne schützt.'],
 impuls:{q:'Wie kommt ein Loch in den Zahn?',fig:`<div class="zfig" style="align-items:center;gap:40px">${zahnKaries(3,300)}${EMO('🍬',130)}</div>`,sub:'Vermutet: Was hat das mit Zucker zu tun?'},
 info:[`<div class="prompt">So entsteht ein Loch</div><div class="zfig" style="gap:20px;align-items:flex-start">${[0,1,2,3].map(i=>`<figure style="width:340px">${zahnKaries(i,310)}<figcaption style="font-size:24px;font-weight:700"><span class="kbuch" style="background:#5a6b7a">${i+1}</span>${KARIES_TEXT[i]}</figcaption></figure>`).join('')}</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Zucker + Bakterien ➜ Säure ➜ Loch<small>Das Loch heißt <b>Karies</b>.<br>Schutz: Zähne putzen, wenig Süßes, zur Zahnärztin gehen.</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Wenn das Loch tief wird<small>kommt es bis zum Zahnmark mit den Nerven. Dann tut es weh.<br>Die Zahnärztin macht das Loch sauber und füllt es: eine <b>Füllung</b>.</small></div>`},
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Fluorid macht den Zahnschmelz härter.<small>Dann kann die Säure ihm weniger anhaben.<br>Darum ist Fluorid in der Zahnpasta.</small></div>`}],
 mit:[{q:'Wir erzählen die Geschichte vom Loch.',steps:KARIES_TEXT.map((t,i)=>`${i+1}. ${t}`)}],
 versuch:{titel:'Das Ei im Essig',frage:'Was macht Säure mit einer Eierschale?',material:['ein gekochtes Ei','ein Glas mit Essig (Essig ist eine Säure)'],
  schritte:['Legt das Ei in das Glas mit Essig.','Beobachtet sofort: Was seht ihr an der Schale?','Schaut am nächsten Tag noch einmal.'],
  beob:'An der Schale steigen kleine Bläschen auf. Die Säure löst die Schale langsam auf – sie wird dünn und weich. So ähnlich greift Säure im Mund den Zahnschmelz an.',tipp:'Tipp für die Lehrkraft: Essig nicht trinken, das Ei danach nicht essen.'},
 woerter:[{a:'das',w:'Loch',pl:'die Löcher',bild:zahnKaries(3,90)},{a:'die',w:'Karies',bild:zahnKaries(3,90)},{a:'der',w:'Zucker',bild:'🍬'},{a:'die',w:'Bakterie',pl:'die Bakterien',bild:`<svg viewBox="-20 -20 40 40" width="70" height="70">${KEIM(0,0,15)}</svg>`},
  {a:'die',w:'Säure',pl:'die Säuren',bild:'🍋'},{a:'der',w:'Zahnbelag',bild:zahnKaries(1,90)},{a:'die',w:'Füllung',pl:'die Füllungen',bild:zahn('B',{w:50}),mehr:true},{a:'das',w:'Fluorid',bild:TUBE(130),mehr:true},{w:'naschen',bild:'🍭'},{w:'schützen',bild:'🛡️'}],
 ex:[
  {b:'Was kommt zuerst?',type:'reihe',icon:'build',n:1,gen:m=>[{q:'Bring die Geschichte vom Loch in die richtige Reihenfolge.',cards:[0,1,2,3].map(i=>`${zahnKaries(i,80)}<span style="font-size:25px">${KARIES_TEXT[i]}</span>`),lob:'Richtig – so entsteht ein Loch!'}]},
  {b:'Was passiert hier?',type:'choose',n:4,gen:m=>{const K=['Essensreste bleiben am Zahn','Bakterien fressen Zucker','Säure macht den Schmelz weich','Ein Loch ist entstanden'];return shuffle([0,1,2,3]).map(i=>({type:'choose',q:'Was passiert hier?',fig:`<div class="fig">${zahnKaries(i,330)}</div>`,opts:K,ok:i,lob:'Richtig!',tipp:'Schaut genau: Krümel, Bakterien, Säure-Tropfen oder ein Loch?'}));}},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>stimmtListe([
    ['Bakterien im Mund mögen Zucker.',true,'Sie fressen Zucker und machen daraus Säure.'],['Säure macht den Zahnschmelz härter.',false,'Säure macht den Zahnschmelz weich.'],
    ['Ein Loch im Zahn heißt Karies.',true,''],['Ein Loch im Zahn geht von allein wieder weg.',false,'Die Zahnärztin muss es behandeln.'],
    ['Zähneputzen entfernt den Zahnbelag.',true,'Mit dem Belag putzen wir auch die Bakterien weg.'],['Auch in Saft steckt Zucker.',true,'Saft hat viel Zucker – auch wenn er aus Obst ist.'],
    ['Den ganzen Tag naschen ist gut für die Zähne.',false,'Dann machen die Bakterien immer wieder Säure.'],['Wer gar nichts Süßes isst, muss nicht putzen.',false,'Auch andere Essensreste bleiben an den Zähnen.']],
    [['Fluorid hilft, die Zähne zu schützen.',true,'Es macht den Zahnschmelz härter.'],['Ein tiefes Loch kann wehtun.',true,'Dann ist es nah am Zahnmark mit den Nerven.']],m)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>{const F=[
    {frage:'Warum macht Zucker Löcher in die Zähne?',satz:'Zucker macht Löcher, weil',beispiel:'die Bakterien Zucker fressen und dabei Säure machen. Die Säure macht ein Loch.',fig:zahnKaries(2,260)},
    {frage:'Warum hilft Zähneputzen gegen Löcher?',satz:'Zähneputzen hilft, weil',beispiel:'es die Bakterien und die Essensreste wegputzt.',fig:BUERSTE(300)},
    {frage:'Warum soll man nicht den ganzen Tag naschen?',satz:'Man soll nicht den ganzen Tag naschen, weil',beispiel:'die Bakterien dann immer wieder Säure machen. Die Zähne haben keine Pause.',fig:EMO('🍭',160)}];
    if(m)F.push({frage:'Warum ist Fluorid in der Zahnpasta?',satz:'Fluorid ist in der Zahnpasta, weil',beispiel:'es den Zahnschmelz härter macht. Dann schadet die Säure weniger.',fig:TUBE(260)});return shuffle(F);}},
  {b:'Karies-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={a:{n:'Säure-Alarm!',c:'#d64535',emo:'🚨',bew:'Hände an die Wangen und „Oh nein!“'},g:{n:'Der Zahn freut sich',c:'#2f9e4f',emo:'👍',bew:'Daumen hoch'},p:{n:'Putzen!',c:'#2f6fd0',emo:'✨',bew:'In der Luft Zähne putzen'}};
    const I={a:['🍬','🍭','🍫','🥤','🍩','🍰'],g:['💧','🥕','🧀','🍎','🥒','🥦'],p:[BUERSTE(260),TUBE(220)]};
    const s={L,frage:'Was passiert? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['a','g','p'],12).map(k=>{const x=pick(I[k]);return {k,fig:/^</.test(x)?x:EMO(x,170)};});};s.neu();return [s];}}]},

/* ===== 9 Zahngesund essen ===== */
9:{ziel:['Ich kann zahngesundes Essen und Zuckerfallen unterscheiden.','Ich weiß: Wasser ist das beste Getränk für die Zähne.'],zielMehr:['Ich finde versteckten Zucker.'],
 impuls:{q:'Was mögen deine Zähne –<br>und was eher nicht?',fig:`<div class="zfig" style="align-items:center;gap:12px">${['🍎','🥕','🧀','💧'].map(e=>EMO(e,72)).join('')}<span style="width:24px"></span>${['🍬','🍭','🥤','🍩'].map(e=>EMO(e,72)).join('')}</div>`,sub:'Sortiert zuerst im Kopf: zahngesund oder Zuckerfalle?'},
 info:[`<div class="prompt">Die Zahn-Ampel</div><div class="tbl">${[['g','💧 🥕 🧀 🍎','Wasser, Gemüse, Käse, Obst, Brot'],['y','🍊 🍓 ☕','Saft mit Wasser, Fruchtjoghurt, Kakao'],['r','🍬 🍭 🍫 🥤','Bonbons, Lutscher, Schokolade, Limo']].map(([k,e,t])=>`<div style="--k:${ampel[k].c};min-width:420px;max-width:440px"><h3 style="font-size:36px">${ampel[k].n}</h3><p class="emo" style="font-size:50px;margin:6px 0;white-space:nowrap">${e}</p><p style="font-size:28px">${t}</p></div>`).join('')}</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Wasser ist das beste Getränk für die Zähne.<small>Süßes lieber selten und auf einmal –<br>nicht den ganzen Tag über.</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Versteckter Zucker<small>Auch in Ketchup, Fruchtjoghurt, Eistee und Müsliriegeln<br>steckt oft viel Zucker. Detektive lesen die Packung!</small></div>`},
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Kauen hilft den Zähnen.<small>Beim Kauen von Möhren oder Äpfeln macht der Mund viel Spucke.<br>Spucke spült die Zähne und schützt sie.</small></div>`}],
 mit:[{q:'Wir packen eine zahngesunde Brotdose.',fig:EMO('🍱',120),steps:['Was kommt hinein? Brot, Käse, Gurke, Apfel …','Ist das zahngesund? – Ja!','Und was trinken wir dazu? – Am besten Wasser.']}],
 versuch:{titel:'Zucker-Detektive',frage:'Wie viel Zucker steckt in Getränken und Joghurt?',material:['leere Verpackungen (Saft, Limo, Fruchtjoghurt, Milch)','Würfelzucker'],
  schritte:['Sucht auf der Packung die Zeile „davon Zucker“.','Die Lehrkraft liest die Zahl vor.','Legt für etwa 3 Gramm Zucker einen Würfelzucker hin.'],
  beob:'In manchen Getränken und Joghurts steckt sehr viel Zucker – oft mehr, als man denkt. Wasser hat gar keinen.',tipp:'Tipp für die Lehrkraft: Ein Stück Würfelzucker wiegt ungefähr 3 Gramm. Die Angaben gelten meist für 100 g oder 100 ml.'},
 woerter:[{a:'der',w:'Zucker',bild:'🍬'},{a:'das',w:'Wasser',bild:'💧'},{a:'das',w:'Gemüse',bild:'🥕'},{a:'das',w:'Obst',bild:'🍎'},{a:'der',w:'Käse',pl:'die Käse',bild:'🧀'},{a:'die',w:'Süßigkeit',pl:'die Süßigkeiten',bild:'🍭'},
  {a:'die',w:'Zuckerfalle',pl:'die Zuckerfallen',bild:'🥤'},{a:'die',w:'Brotdose',pl:'die Brotdosen',bild:'🍱'},{w:'zahngesund',bild:'😁'},{w:'naschen',bild:'🍫'},{a:'die',w:'Packung',pl:'die Packungen',bild:'📦',mehr:true}],
 ex:[
  {b:'Die Zahn-Ampel',type:'sort',icon:'ampel',txt:'Sortieren · immer neu',gen:m=>{const I={g:['💧 Wasser','🥕 Möhre','🧀 Käse','🍎 Apfel','🥒 Gurke','🍞 Vollkornbrot','🥛 Milch'],y:['🍊 Saft mit Wasser','🍓 Fruchtjoghurt','☕ Kakao','🍌 Bananenchips'],r:['🍬 Bonbons','🍭 Lutscher','🍫 Schokolade','🥤 Limo','🍩 Donut','🧸 Gummibärchen']};
    return [{q:'Wie oft ist das gut für die Zähne?',cats:['g','y','r'].map(k=>({k,n:ampel[k].n,c:ampel[k].c})),items:['g','y','r'].flatMap(k=>take(I[k],k==='y'?2:3).map(t=>({t,k,h:'Überlege: Wie viel Zucker ist darin?'})))}];}},
  {b:'Was ist zahngesünder?',type:'choose',n:6,gen:m=>take([[['💧','Wasser'],['🥤','Limo']],[['🍎','Apfel'],['🍬','Bonbons']],[['🧀','Käse'],['🍩','Donut']],[['🥕','Möhre'],['🍫','Schokolade']],[['🍊','Saft mit Wasser'],['🥤','Cola']],[['🥒','Gurke'],['🍭','Lutscher']],[['🍞','Brot mit Käse'],['🍰','Kuchen']]],6)
    .map(([A,B])=>{const r=rnd(2),o=r?[B,A]:[A,B];return {type:'choose',q:'Was ist besser für die Zähne?',opts:o.map(([e,n])=>`<span class="zopt">${EMO(e,90)}${n}</span>`),ok:r?1:0,lob:`Richtig – ${A[1]}!`,tipp:'Wo ist weniger Zucker drin?'};})},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>stimmtListe([
    ['Wasser ist das beste Getränk für die Zähne.',true,'Es hat keinen Zucker.'],['Saft ist gut für die Zähne, weil er aus Obst ist.',false,'Saft hat viel Zucker und Säure. Am besten mit Wasser mischen.'],
    ['Käse ist zahngesund.',true,''],['Süßes ist verboten.',false,'Süßes darf sein – am besten selten und danach Wasser trinken oder Zähne putzen.'],
    ['Den ganzen Tag naschen ist schlecht für die Zähne.',true,'Dann machen die Bakterien immer wieder Säure.'],['Möhren kauen ist gut für die Zähne.',true,'Beim Kauen entsteht viel Spucke.'],
    ['Gummibärchen kleben lange an den Zähnen.',true,'Darum sind sie für die Zähne besonders ungünstig.'],['Limo hat keinen Zucker.',false,'In Limo steckt sehr viel Zucker.']],
    [['In Ketchup steckt Zucker.',true,'Das ist versteckter Zucker.'],['Fruchtjoghurt hat oft viel Zucker.',true,'Naturjoghurt mit frischem Obst hat weniger.']],m)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>{const F=[
    {frage:'Warum ist Wasser das beste Getränk für die Zähne?',satz:'Wasser ist das beste Getränk, weil',beispiel:'es keinen Zucker hat. Es spült die Zähne sogar sauber.',fig:EMO('💧',170)},
    {frage:'Warum sind Gummibärchen besonders schlecht für die Zähne?',satz:'Gummibärchen sind schlecht für die Zähne, weil',beispiel:'sie lange an den Zähnen kleben. Die Bakterien haben dann lange Futter.',fig:EMO('🧸',170)},
    {frage:'Was packst du in deine Brotdose?',satz:'In meine Brotdose packe ich',beispiel:'… zum Beispiel Brot mit Käse, Gurke und einen Apfel. Dazu trinke ich Wasser.',fig:EMO('🍱',170)}];
    if(m)F.push({frage:'Warum ist Süßes auf einmal besser als den ganzen Tag?',satz:'Süßes auf einmal ist besser, weil',beispiel:'die Zähne dann dazwischen Pause haben. Die Bakterien machen nicht die ganze Zeit Säure.',fig:EMO('⏰',160)});return shuffle(F);}},
  {b:'Ampel-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={g:{n:'Grün: oft',c:'#2f9e4f',emo:'👍',bew:'Daumen hoch'},y:{n:'Gelb: ab und zu',c:'#b08900',emo:'🤏',bew:'Hand hin und her wackeln'},r:{n:'Rot: selten',c:'#d64535',emo:'🙅',bew:'Arme vor der Brust kreuzen'}};
    const I={g:['💧','🥕','🧀','🍎','🥒','🥦'],y:['🍊','🍓','☕'],r:['🍬','🍭','🍫','🥤','🍩','🍰']};
    const s={L,frage:'Grün, gelb oder rot? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['g','y','r'],12).map(k=>({k,fig:EMO(pick(I[k]),170)}));};s.neu();return [s];}}]},

/* ===== 10 Beim Zahnarzt ===== */
10:{ziel:['Ich weiß, was beim Zahnarzt passiert.','Ich weiß: Kinder gehen zweimal im Jahr zur Kontrolle.'],zielMehr:['Ich weiß, wie die Zahnärztin die Zähne schützen kann.'],
 impuls:{q:'Wer war schon beim Zahnarzt?<br>Was ist da passiert?',fig:`<div class="zfig" style="align-items:center">${ZA.stuhl}</div>`,sub:'Erzählt – es gibt kein Richtig oder Falsch.'},
 info:[`<div class="prompt">Das passiert bei der Kontrolle</div><div class="vs" style="max-width:1200px"><div class="vbox"><ol style="font-size:32px;line-height:1.5"><li>Du setzt dich auf den Behandlungsstuhl. Er fährt hoch.</li><li>Eine helle Lampe leuchtet in den Mund.</li><li>Mit einem kleinen Spiegel schaut die Zahnärztin alle Zähne an.</li><li>Mit der Sonde tastet sie die Zähne vorsichtig ab.</li><li>Manchmal putzt sie die Zähne oder streicht Schutz-Lack darauf.</li></ol></div></div>`,
  `<div class="prompt">Werkzeuge beim Zahnarzt</div><div class="zfig" style="gap:50px">${[['spiegel','der Spiegel','schaut auch hinter die Zähne'],['sonde','die Sonde','tastet die Zähne ab'],['sauger','der Sauger','saugt die Spucke weg'],['lampe','die Lampe','macht es hell im Mund']].map(([k,n,t])=>`<figure>${ZA[k].replace('width="150" height="150"','width="220" height="220"')}<figcaption>${n}<small>${t}</small></figcaption></figure>`).join('')}</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Kinder gehen zweimal im Jahr zur Kontrolle.<small>So findet die Zahnärztin kleine Löcher früh –<br>dann ist die Behandlung leichter.</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">MEHR WISSEN</span>Die Zahnärztin kann Zähne schützen.<small>Mit Fluorid-Lack wird der Zahnschmelz härter.<br>Die Rillen der Backenzähne kann sie mit Schutz-Lack verschließen.<br>Stehen Zähne schief, hilft eine Zahnspange.</small></div>`}],
 mit:[{q:'Wir spielen den Besuch beim Zahnarzt.',steps:['Im Wartezimmer warten wir.','Wir setzen uns auf den Stuhl – er fährt hoch.','Mund weit auf: Die Zahnärztin schaut mit dem Spiegel.','Sie zählt die Zähne und tastet sie ab.','Zum Schluss: ausspülen – fertig!']}],
 woerter:[{a:'die',w:'Zahnärztin',pl:'die Zahnärztinnen',bild:'👩‍⚕️'},{a:'der',w:'Zahnarzt',pl:'die Zahnärzte',bild:'👨‍⚕️'},{a:'der',w:'Behandlungsstuhl',pl:'die Behandlungsstühle',bild:ZA.stuhl.replace('width="300" height="220"','width="120" height="88"')},
  {a:'der',w:'Spiegel',pl:'die Spiegel',bild:ZA.spiegel.replace('width="150" height="150"','width="90" height="90"')},{a:'die',w:'Sonde',pl:'die Sonden',bild:ZA.sonde.replace('width="150" height="150"','width="90" height="90"')},
  {a:'der',w:'Sauger',pl:'die Sauger',bild:ZA.sauger.replace('width="150" height="150"','width="90" height="90"')},{a:'die',w:'Kontrolle',pl:'die Kontrollen',bild:'🔍'},{a:'die',w:'Zahnspange',pl:'die Zahnspangen',bild:'😬',mehr:true},{w:'untersuchen',bild:'🔍'},{w:'ausspülen',bild:'💦'}],
 ex:[
  {b:'Was kommt zuerst?',type:'reihe',icon:'build',n:1,gen:m=>[{q:'Bring den Zahnarztbesuch in die richtige Reihenfolge.',cards:['<span class="emo">⏳</span> im Wartezimmer warten','<span class="emo">💺</span> auf den Stuhl setzen','<span class="emo">😮</span> Mund weit auf','<span class="emo">🔍</span> Zähne werden angeschaut','<span class="emo">💦</span> ausspülen'],lob:'Richtig – genau so!'}]},
  {b:'Welches Werkzeug ist das?',type:'choose',n:4,gen:m=>{const W=[['spiegel','Spiegel'],['sonde','Sonde'],['sauger','Sauger'],['lampe','Lampe']];return shuffle(W).map(([k,n])=>({type:'choose',q:'Welches Werkzeug ist das?',fig:`<div class="fig">${ZA[k].replace('width="150" height="150"','width="260" height="260"')}</div>`,opts:W.map(x=>x[1]),ok:W.findIndex(x=>x[0]===k),lob:`Richtig – ${{spiegel:'der Spiegel',sonde:'die Sonde',sauger:'der Sauger',lampe:'die Lampe'}[k]}!`,tipp:'Schau auf die Form.'}));}},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:7,gen:m=>stimmtListe([
    ['Kinder gehen zweimal im Jahr zur Kontrolle.',true,'So werden kleine Löcher früh entdeckt.'],['Beim Zahnarzt wird immer gebohrt.',false,'Meistens wird nur geschaut.'],
    ['Mit dem kleinen Spiegel sieht die Zahnärztin auch hinter die Zähne.',true,''],['Man geht nur zum Zahnarzt, wenn etwas wehtut.',false,'Zur Kontrolle geht man auch, wenn nichts wehtut.'],
    ['Vor dem Zahnarzt putzt man sich die Zähne.',true,'Dann sieht die Zahnärztin alles gut.'],['Du darfst Fragen stellen.',true,'Die Zahnärztin erklärt dir gern, was sie macht.'],
    ['Der Sauger saugt die Spucke weg.',true,'Dann ist der Mund trocken und man sieht besser.']],
    [['Eine Zahnspange hilft bei schiefen Zähnen.',true,''],['Fluorid-Lack macht die Zähne weich.',false,'Fluorid-Lack macht den Zahnschmelz härter.']],m,7)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Warum geht man zur Kontrolle, auch wenn nichts wehtut?',satz:'Man geht zur Kontrolle, damit',beispiel:'kleine Löcher früh entdeckt werden – bevor sie wehtun.',fig:EMO('🔍',160)},
    {frage:'Was kann helfen, wenn man ein bisschen Angst hat?',satz:'Wenn ich Angst habe, hilft mir',beispiel:'… ein Kuscheltier, eine Hand zum Festhalten oder ein Zeichen für „Pause“.',fig:EMO('🧸',160)},
    {frage:'Wozu braucht die Zahnärztin einen Spiegel?',satz:'Die Zahnärztin braucht einen Spiegel, damit',beispiel:'sie auch die Rückseite der Zähne sehen kann.',fig:ZA.spiegel.replace('width="150" height="150"','width="220" height="220"')}])},
  {b:'Die Zahnärztin sagt …',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={auf:{n:'Mund weit auf!',c:'#3c8fb8',emo:'😮',bew:'Mund ganz weit auf – Aaah!'},hell:{n:'Augen zu!',c:'#b08900',emo:'😌',bew:'Augen zukneifen – die Lampe ist hell'},sp:{n:'Ausspülen!',c:'#2f9e4f',emo:'💦',bew:'Wangen aufpusten und spülen'}};
    const gross=x=>x.replace('width="150" height="150"','width="220" height="220"'),I={auf:[gross(ZA.spiegel),gross(ZA.sonde)],hell:[gross(ZA.lampe)],sp:[BECHER(150)]};
    const s={L,frage:'Was sagt die Zahnärztin? Macht es nach!',items:[]};s.neu=()=>{s.items=ohneDoppel(['auf','hell','sp'],10).map(k=>({k,fig:pick(I[k])}));};s.neu();return [s];}}]},

/* ===== 11 Tierzähne ===== */
11:{ziel:['Ich kann erklären, warum Tiere verschiedene Zähne haben.'],zielMehr:['Ich kenne Tiere mit besonderen Zähnen.'],
 impuls:{q:'Ein Löwe und eine Kuh –<br>wer hat welche Zähne?',fig:`<div class="zfig" style="align-items:center;gap:40px">${EMO('🦁',150)}<div>${tierReihe('fleisch',260)}<br>${tierReihe('pflanze',260)}</div>${EMO('🐄',150)}</div>`,sub:'Denkt an das Futter!'},
 info:[`<div class="prompt">Die Zähne passen zum Futter.</div><div class="zfig" style="gap:30px;align-items:flex-start">${[['fleisch','🦁 🐕','Fleischfresser','lange spitze Fangzähne'],['pflanze','🐄 🐎','Pflanzenfresser','breite Backenzähne zum Mahlen'],['nager','🐭 🐿️','Nagetiere','große Nagezähne – sie wachsen immer nach']].map(([k,e,n,t])=>`<figure style="width:440px;background:var(--paper);border-radius:24px;padding:16px"><span class="emo" style="font-size:64px">${e}</span>${tierReihe(k,330)}<figcaption>${n}<small>${t}</small></figcaption></figure>`).join('')}</div>`,
  `<div class="prompt">Und wir Menschen?</div><div class="zfig" style="align-items:center;gap:50px">${EMO('🧒 🐖 🐻',100)}${tierReihe('mensch',380)}</div><div class="sub" style="margin:0">Wir sind <b>Allesfresser</b>: Wir haben Schneidezähne, Eckzähne und Backenzähne – für alles ein bisschen.</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Die Zähne passen zum Futter.<small>Fleisch festhalten: spitze Zähne. Gras mahlen: breite Zähne.<br>Nagen: große Nagezähne.</small></div>`,
  {mehr:true,html:`<div class="prompt">Besondere Zähne</div><div class="tbl">${[['🦈','Hai','Viele Zahnreihen. Fällt ein Zahn aus, rückt ein neuer nach.'],['🐘','Elefant','Die Stoßzähne sind riesige Schneidezähne.'],['🐌','Schnecke','Auf der Raspelzunge sitzen viele tausend winzige Zähnchen.'],['🐦','Vögel','Vögel haben keine Zähne – sie haben einen Schnabel.']].map(([e,n,t])=>`<div style="--k:#a8661f;min-width:300px;max-width:330px"><p class="emo" style="font-size:80px;margin:0">${e}</p><h3 style="font-size:34px">${n}</h3><p style="font-size:26px">${t}</p></div>`).join('')}</div>`}],
 mit:[{q:'Welches Tier frisst was?',steps:['🦁 Der Löwe frisst Fleisch: spitze Fangzähne.','🐄 Die Kuh frisst Gras: breite Mahlzähne.','🐭 Die Maus nagt: große Nagezähne.','🧒 Wir essen fast alles: alle drei Zahnarten.']}],
 woerter:[{a:'der',w:'Fleischfresser',pl:'die Fleischfresser',bild:'🦁'},{a:'der',w:'Pflanzenfresser',pl:'die Pflanzenfresser',bild:'🐄'},{a:'der',w:'Allesfresser',pl:'die Allesfresser',bild:'🐻'},{a:'das',w:'Nagetier',pl:'die Nagetiere',bild:'🐭'},
  {a:'der',w:'Fangzahn',pl:'die Fangzähne',bild:zahn('E',{w:46})},{a:'der',w:'Nagezahn',pl:'die Nagezähne',bild:tierReihe('nager',130)},{a:'das',w:'Futter',bild:'🌾'},{w:'nagen',bild:'🐿️'},{a:'der',w:'Stoßzahn',pl:'die Stoßzähne',bild:'🐘',mehr:true},{a:'der',w:'Schnabel',pl:'die Schnäbel',bild:'🐦',mehr:true}],
 ex:[
  {b:'Wer frisst was?',type:'sort',icon:'sort',gen:m=>{const I={f:['🦁 Löwe','🐯 Tiger','🐺 Wolf','🐈 Katze'],p:['🐄 Kuh','🐎 Pferd','🐑 Schaf','🐐 Ziege','🐰 Hase'],a:['🐖 Schwein','🐻 Bär','🧒 Mensch']};
    return [{q:'Sortiere die Tiere!',cats:[{k:'f',n:'Fleischfresser',c:'#d64535'},{k:'p',n:'Pflanzenfresser',c:'#2f9e4f'},{k:'a',n:'Allesfresser',c:'#a8661f'}],items:['f','p','a'].flatMap(k=>take(I[k],3).map(t=>({t,k,h:'Was frisst dieses Tier?'})))}];}},
  {b:'Wessen Zähne sind das?',type:'choose',n:4,gen:m=>{const A=[['fleisch','🦁','Löwe'],['pflanze','🐄','Kuh'],['nager','🐭','Maus'],['mensch','🧒','Mensch']];
    return shuffle(A).map(([k])=>({type:'choose',q:'Wessen Zähne sind das?',fig:`<div class="fig">${tierReihe(k,420)}</div>`,opts:A.map(([,e,n])=>`<span class="zopt">${EMO(e,80)}${n}</span>`),ok:A.findIndex(x=>x[0]===k),lob:'Richtig!',tipp:'Spitz, breit, große Nagezähne – oder von allem etwas?'}));}},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:8,gen:m=>stimmtListe([
    ['Ein Löwe hat lange, spitze Eckzähne.',true,'Damit hält er seine Beute fest.'],['Kühe haben breite Backenzähne zum Mahlen.',true,'Damit zermahlen sie Gras.'],
    ['Die Nagezähne von Mäusen wachsen immer weiter.',true,'Darum müssen Mäuse viel nagen.'],['Vögel haben viele Zähne.',false,'Vögel haben keine Zähne. Sie haben einen Schnabel.'],
    ['Haie bekommen immer wieder neue Zähne.',true,'Neue Zähne rücken von hinten nach.'],['Wir Menschen haben nur Backenzähne.',false,'Wir haben alle drei Zahnarten.'],
    ['Ein Pferd frisst Fleisch.',false,'Ein Pferd ist ein Pflanzenfresser.'],['Ein Bär frisst Fleisch und Pflanzen.',true,'Er ist ein Allesfresser – wie wir.']],
    [['Die Stoßzähne vom Elefanten sind Schneidezähne.',true,''],['Schnecken haben viele tausend winzige Zähnchen.',true,'Sie sitzen auf ihrer Raspelzunge.']],m)},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Warum hat ein Löwe spitze Eckzähne?',satz:'Ein Löwe hat spitze Eckzähne, damit',beispiel:'er seine Beute festhalten kann.',fig:EMO('🦁',170)},
    {frage:'Warum hat eine Kuh breite Backenzähne?',satz:'Eine Kuh hat breite Backenzähne, weil',beispiel:'sie Gras zermahlen muss.',fig:EMO('🐄',170)},
    {frage:'Warum müssen Mäuse viel nagen?',satz:'Mäuse müssen viel nagen, weil',beispiel:'ihre Nagezähne immer weiterwachsen. Beim Nagen werden sie wieder kürzer.',fig:EMO('🐭',170)},
    {frage:'Warum haben wir Menschen alle drei Zahnarten?',satz:'Wir haben alle drei Zahnarten, weil',beispiel:'wir Fleisch, Gemüse, Brot und vieles andere essen.',fig:tierReihe('mensch',300)}])},
  {b:'Tier-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={f:{n:'Fleischfresser',c:'#d64535',emo:'🦁',bew:'Krallen zeigen und brüllen'},p:{n:'Pflanzenfresser',c:'#2f9e4f',emo:'🐄',bew:'Fäuste reiben – mahlen'},n:{n:'Nagetier',c:'#a8661f',emo:'🐭',bew:'Mit den Zähnen klappern – nagen'}};
    const I={f:['🦁','🐯','🐺','🐈'],p:['🐄','🐎','🐑','🐐'],n:['🐭','🐿️','🐹']};
    const s={L,frage:'Welche Zähne hat das Tier? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['f','p','n'],12).map(k=>({k,fig:EMO(pick(I[k]),170)}));};s.neu();return [s];}}]},

/* ===== 12 Milchzahn-Bräuche ===== */
12:{ziel:['Ich kann von Milchzahn-Bräuchen aus verschiedenen Ländern erzählen.'],
 impuls:{q:'Dein Milchzahn ist ausgefallen.<br>Was machst du mit ihm?',fig:`<div class="zfig" style="align-items:center;gap:40px">${zahn('S',{w:110})}${EMO('🌍',150)}</div>`,sub:'Jede Familie macht es anders – erzählt!'},
 info:[`<div class="prompt">Milchzahn-Bräuche auf der Welt</div><div class="brauch">${[['🧚','Deutschland','Der Zahn kommt unters Kopfkissen. Morgens liegt dort eine Münze oder ein kleines Geschenk – von der Zahnfee.'],
   ['🐭','Spanien und Lateinamerika','Eine kleine Maus holt den Zahn: Ratoncito Pérez. In Argentinien kommt der Zahn in ein Glas Wasser.'],['🐭','Frankreich','Auch hier kommt eine kleine Maus: La Petite Souris.'],
   ['🏠','Japan','Die unteren Zähne werden aufs Dach geworfen.'],['☀️','Ägypten','Der Zahn wird in Richtung Sonne geworfen.'],['🐕','Mongolei','Der Zahn wird in Fett gewickelt und einem Hund gegeben.']].map(([e,l,t])=>`<div><span class="emo">${e}</span><b>${l}</b><p>${t}</p></div>`).join('')}</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Überall freuen sich Familien, wenn ein Kind einen Zahn verliert:<small>Das Kind wird größer!<br>Manche Familien machen auch nichts Besonderes – das ist auch in Ordnung.</small></div>`],
 mit:[{q:'Wir sammeln: Was machen eure Familien?',steps:['Wer legt den Zahn unters Kissen?','Wer bewahrt ihn in einer Dose auf?','Wer kennt einen anderen Brauch?','Erzählt: Woher kommt euer Brauch?']}],
 woerter:[{a:'der',w:'Brauch',pl:'die Bräuche',bild:'🎉'},{a:'die',w:'Zahnfee',pl:'die Zahnfeen',bild:'🧚'},{a:'die',w:'Maus',pl:'die Mäuse',bild:'🐭'},{a:'das',w:'Kopfkissen',pl:'die Kopfkissen',bild:'🛏️'},
  {a:'die',w:'Münze',pl:'die Münzen',bild:'💰'},{a:'das',w:'Land',pl:'die Länder',bild:'🗺️'},{a:'die',w:'Welt',bild:'🌍'},{w:'werfen',bild:'⚾'}],
 ex:[
  {b:'Wer holt den Zahn?',type:'choose',n:5,gen:m=>{const O=['eine kleine Maus','die Zahnfee','niemand – er wird geworfen'];
    return shuffle([['In Spanien …',0],['In Deutschland …',1],['In Frankreich …',0],['In Japan …',2],['In Ägypten …',2]]).map(([q,ok])=>({type:'choose',q:`Wer holt den Zahn? ${q}`,opts:O,ok,col:true,lob:'Richtig!',tipp:'Schaut noch einmal in die Erklärung.'}));}},
  {b:'Stimmt das?',type:'stimmt',icon:'daumen',n:6,gen:m=>stimmtListe([
    ['In Spanien kommt eine kleine Maus.',true,'Sie heißt Ratoncito Pérez.'],['In Japan werfen Kinder die unteren Zähne aufs Dach.',true,''],
    ['Die Zahnfee kommt aus Frankreich.',false,'In Frankreich kommt eine kleine Maus. Die Zahnfee kommt aus England und Amerika.'],['In Ägypten wirft man den Zahn in Richtung Sonne.',true,''],
    ['Alle Familien machen das Gleiche.',false,'Jede Familie hat ihren eigenen Brauch.'],['In Argentinien kommt der Zahn in ein Glas Wasser.',true,'Die Maus trinkt das Wasser und lässt ein Geschenk da.']],null,m,6)},
  {b:'Erzähl mal!',type:'sprechen',icon:'mit',txt:'Erzählen mit Satzanfängen',gen:m=>shuffle([
    {frage:'Was machst du mit deinen Milchzähnen?',satz:'Mit meinem Milchzahn',beispiel:'… lege ich ihn unters Kopfkissen. / … bewahre ich ihn in einer Dose auf.',fig:zahn('S',{w:120})},
    {frage:'Welcher Brauch gefällt dir am besten? Warum?',satz:'Mir gefällt … am besten, weil',beispiel:'… ich Mäuse mag. / … ich gern etwas aufs Dach werfen würde.',fig:EMO('🌍',170)},
    {frage:'Warum gibt es wohl solche Bräuche?',satz:'Ich glaube, es gibt solche Bräuche, weil',beispiel:'sich alle freuen, wenn ein Kind größer wird. Und weil es dann nicht so traurig ist, einen Zahn zu verlieren.',fig:EMO('🎉',170)}])},
  {b:'Brauch-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={maus:{n:'Die Maus kommt',c:'#7b4fc4',emo:'🐭',bew:'Wie eine Maus trippeln'},fee:{n:'Die Zahnfee kommt',c:'#c2407e',emo:'🧚',bew:'Mit den Armen fliegen'},wurf:{n:'Der Zahn wird geworfen',c:'#3c8fb8',emo:'🏠',bew:'Einen Zahn hoch werfen'}};
    const I={maus:['Spanien','Frankreich','Argentinien'],fee:['Deutschland','England'],wurf:['Japan','Ägypten']};
    const s={L,frage:'Was passiert in diesem Land? Macht die Bewegung!',items:[]};s.neu=()=>{s.items=ohneDoppel(['maus','fee','wurf'],9).map(k=>({k,fig:`<b style="font-size:72px">${pick(I[k])}</b>`}));};s.neu();return [s];}}]},

/* ===== 13 Das weiß ich jetzt ===== */
13:{ziel:['Ich kann zeigen, was ich über Zähne weiß.'],
 impuls:{q:'Zahn-Expertinnen und Zahn-Experten gesucht!',fig:`<div class="zfig" style="align-items:center;gap:40px">${EMO('🏅',150)}${gebiss({h:300,farbe:true})}</div>`,sub:'Das Quiz fragt die Ziele aller Themen ab.'},
 info:[`<div class="prompt">Das kann ich jetzt</div><div class="kannjetzt">${[1,2,3,4,5,6,7,8,9].map(n=>`<p><span>${['','😁','✂️','👶','🔄','🧑','👑','🍬','✨','🍎'][n]}</span>${ZIEL_KURZ[n]}</p>`).join('')}</div><div class="sub" style="margin:0">Das Zahn-Quiz zeigt: ✅ kann ich schon – 🔁 noch einmal üben.</div>`],
 ex:[
  {b:'Großes Zahn-Quiz',type:'quiz',icon:'stern',txt:'12 Fragen · Auswertung nach Themen',gen:m=>{const s={};s.neu=()=>{s.fragen=quizFragen(m);};s.neu();return [s];}},
  {b:'Stimmt das? – Gemischt',type:'stimmt',icon:'daumen',n:8,gen:m=>shuffle([1,2,3,4,5,6,7,8,9,10,11].flatMap(n=>{const th=ZTHEMEN[n-1],x=th.ex.find(e=>e.type==='stimmt');return x?x.gen(m).slice(0,1):[];})).slice(0,8)},
  {b:'Warum ist das so? – Gemischt',type:'sprechen',icon:'mit',txt:'Fragen aus allen Themen',gen:m=>shuffle([1,2,3,4,5,6,7,8,9].flatMap(n=>{const th=ZTHEMEN[n-1],x=th.ex.find(e=>e.type==='sprechen');return x?x.gen(m).slice(0,1):[];})).slice(0,6)}]}
};
/* Quizfragen: je Thema 1–2 Fragen, mit Ziel-Zuordnung */
function quizFragen(m){const Q=[],add=(n,q,opts,ok,fig)=>Q.push({ziel:ZIEL_KURZ[n],q,opts,ok,fig});
  add(1,'Wozu brauchen wir Zähne?',['nur zum Essen','zum Essen, Sprechen und Lachen','zum Hören'],1);
  const t=pick(['S','E','B']);add(2,'Welche Zahnart ist das?',['Schneidezahn','Eckzahn','Backenzahn'],['S','E','B'].indexOf(t),zahn(t,{w:150}));
  const w2=pick([['Welche Zähne zermahlen das Essen?',2],['Welche Zähne beißen ab?',0],['Welche Zähne halten fest?',1]]);add(2,w2[0],['Schneidezähne','Eckzähne','Backenzähne'],w2[1]);
  add(3,'Wie viele Zähne hat das Milchgebiss?',['10','20','32'],1);
  add(4,'Warum wackelt ein Milchzahn?',['Die Wurzel wird kürzer.','Er ist kaputt.','Er wächst.'],0,zwBild(2,150,false));
  add(4,'Der große Backenzahn hinten kommt mit 6 Jahren. Was ist er?',['ein Milchzahn','ein bleibender Zahn'],1);
  add(5,'Wie viele Zähne hat das bleibende Gebiss?',['20','28','32'],2);
  add(6,'Was zeigt der Pfeil?',['Krone','Zahnhals','Wurzel'],2,zahnSchnitt({pfeil:'Wurzel',w:380}));
  add(7,'Was machen Bakterien aus Zucker?',['Säure','Zahnpasta','Wasser'],0);
  add(8,'Wofür steht K bei der KAI-Regel?',['Kauflächen','Krone','Kopf'],0);
  add(8,'Wie lange putzt man die Zähne?',['eine halbe Minute','2 Minuten','10 Minuten'],1);
  add(9,'Was ist das beste Getränk für die Zähne?',['Limo','Saft','Wasser'],2);
  if(m){add(10,'Wie oft gehen Kinder zur Kontrolle?',['einmal im Jahr','zweimal im Jahr','nie'],1);add(11,'Welches Tier hat breite Backenzähne zum Mahlen?',['Löwe','Kuh','Hai'],1);}
  return shuffle(Q).slice(0,m?14:12);}
