/* ===== Merkwörter – Deutsch Klasse 2 (Wunsch 09.12.) =====
   Kacheln: Was sind Merkwörter? · aa/ee/oo · ie · V · Alles gemischt.
   „Mehr wissen“ blendet schwierigere Wörter und Zusatzseiten ein. Die Lehrkraft spricht die Wörter vor (keine Vorlesestimme).
   Wörter: Merkstelle in [ ]. */
/*BASIS*/
const MF={start:'#b8730a',doppel:'#c2407e',ie:'#2563a8',v:'#7b4fc4',mix:'#56657a'};
const mk=(w,g=110)=>`<div class="lw" style="font-size:${g}px">${w.replace(/\[([^\]]+)\]/g,'<b class="mkw">$1</b>')}</div>`;
const luecke=w=>w.replace(/\[[^\]]+\]/,'_');
const stelle=w=>(w.match(/\[([^\]]+)\]/)||[])[1]||'';
const bild=(e,g=110)=>e?EMO(e,g):'';

/* ---------- Wörter: [Wort mit [Merkstelle], Bild, mehr] ---------- */
const DOP={aa:[['H[aa]r','💇'],['P[aa]r','🧦'],['[Aa]l',''],['S[aa]l',''],['W[aa]ge','⚖️'],['S[aa]t','',1],['St[aa]t','',1]],
 ee:[['M[ee]r','🌊'],['T[ee]','🍵'],['S[ee]','🏞️'],['Schn[ee]','❄️'],['F[ee]','🧚'],['Erdb[ee]re','🍓'],['B[ee]t','🌷'],['l[ee]r',''],['Kl[ee]','☘️'],['Kaff[ee]','☕',1],['Id[ee]','💡',1],['All[ee]','',1],['T[ee]r','',1]],
 oo:[['B[oo]t','⛵'],['Z[oo]','🦒'],['M[oo]s','🌿'],['d[oo]f',''],['M[oo]r','',1]]};
const DOPALLE=m=>[...mitM(DOP.aa,m),...mitM(DOP.ee,m),...mitM(DOP.oo,m)];
/* lange Selbstlaute mit nur einem Buchstaben (zum Unterscheiden) */
const EIN=[['H[a]se','🐰'],['N[a]se','👃'],['R[o]se','🌹'],['H[o]se','👖'],['Br[o]t','🍞'],['Sch[a]f','🐑'],['B[e]sen','🧹'],['R[e]gen','🌧️'],['M[o]nd','🌙'],['N[a]me',''],['Z[e]bra','🦓'],['T[o]r','🥅'],['Sch[e]re','✂️']];
const UML=[['H[ä]rchen','aa','Haar'],['B[ö]tchen','oo','Boot'],['P[ä]rchen','aa','Paar'],['S[ä]le','aa','Saal']];
const IE={lang:[['B[ie]ne','🐝'],['Br[ie]f','✉️'],['W[ie]se','🌼'],['Z[ie]ge','🐐'],['Fl[ie]ge',''],['R[ie]se',''],['T[ie]r','🐾'],['L[ie]d','🎵'],['Kn[ie]',''],['Pap[ie]r','📄'],['s[ie]ben','7️⃣'],['v[ie]r','4️⃣'],['Sp[ie]gel',''],['St[ie]fel','👢'],['D[ie]b',''],['sp[ie]len',''],['fl[ie]gen',''],['l[ie]gen','']],
 kurz:[['F[i]sch','🐟'],['T[i]sch',''],['K[i]nd','🧒'],['W[i]nd','🌬️'],['R[i]ng','💍'],['K[i]ste','📦'],['M[i]lch','🥛'],['P[i]lz','🍄'],['K[i]rsche','🍒'],['H[i]mmel',''],['B[i]ld','🖼️'],['L[i]cht','🕯️']],
 aus:[['[I]gel','🦔'],['T[i]ger','🐯'],['K[i]no','🎬'],['m[i]r',''],['d[i]r',''],['w[i]r',''],['Krokod[i]l','🐊',1],['Masch[i]ne','',1],['Benz[i]n','⛽',1],['K[i]lo','',1]]};
const IESATZ=[['Die','Biene','fliegt','über','die','Wiese.'],['Sieben','Ziegen','spielen','im','Garten.'],['Der','Riese','schreibt','einen','Brief.'],['Wir','sehen','viele','Tiere','im','Zoo.'],['Lies','das','Lied','vier','Mal.'],['Die','Fliege','sitzt','auf','dem','Spiegel.'],['Wie','viele','Stiefel','liegen','hier?'],['Der','Dieb','versteckt','sich','im','Kino.']];
const V={f:[['[V]ogel','🐦'],['[V]ater','👨'],['[v]ier','4️⃣'],['[v]iel',''],['[v]oll',''],['[v]on',''],['[v]or',''],['[V]orsicht','⚠️'],['[v]erlieren',''],['[v]ergessen',''],['[v]erstecken',''],['[v]orlesen','📖'],['[V]eilchen','',1],['[V]ieh','',1],['[V]olk','',1]],
 w:[['[V]ase','🏺'],['[V]ulkan','🌋'],['Kla[v]ier','🎹'],['Pullo[v]er',''],['[V]ideo','',1],['[V]ampir','🧛',1],['[V]illa','',1]],
 F:[['[F]isch','🐟'],['[F]rosch','🐸'],['[F]ahrrad','🚲'],['[F]uß','🦶'],['[F]euer','🔥'],['[F]inger',''],['[F]erien',''],['[f]allen','']],
 W:[['[W]al','🐳'],['[W]asser','💧'],['[W]olke','☁️'],['[W]olf','🐺'],['[W]agen','']]};
/* Memory: nur Wörter mit eindeutigem Bild */
const MEMO=[['B[oo]t','⛵'],['Z[oo]','🦒'],['T[ee]','🍵'],['M[ee]r','🌊'],['Schn[ee]','❄️'],['F[ee]','🧚'],['Erdb[ee]re','🍓'],['Kl[ee]','☘️'],['M[oo]s','🌿'],['B[ie]ne','🐝'],['Br[ie]f','✉️'],['Z[ie]ge','🐐'],['St[ie]fel','👢'],['[V]ogel','🐦'],['[V]ase','🏺'],['[V]ulkan','🌋'],['Kla[v][ie]r','🎹'],['[I]gel','🦔'],['T[i]ger','🐯'],['Kaff[ee]','☕',1],['Id[ee]','💡',1],['Krokod[i]l','🐊',1]];
const ALLEMERK=m=>[...DOPALLE(m).map(([w,e])=>[w,e,'d']),...mitM(IE.lang,m).map(([w,e])=>[w,e,'ie']),...mitM(V.f,m).concat(mitM(V.w,m)).map(([w,e])=>[w.replace(/ie(?![^\[]*\])/,'[ie]'),e,'v'])];

/* ---------- Aufgaben-Bausteine ---------- */
/* Lückenwort mit Bild: richtige Merkstelle und Ablenker */
const lueckeBild=(w,e,alt,lob,tipp,q)=>{const l=stelle(w),o=shuffle([l,...alt]);return {type:'choose',q:q||'Was fehlt?',fig:`<div class="zfig" style="align-items:center;gap:28px">${bild(e,110)}${gap(luecke(w),110)}</div>`,opts:o,ok:o.indexOf(l),lob,tipp};};
const doppeltAufg=([w,e])=>{const l=stelle(w),einf=l[0];return lueckeBild(w,e,[einf],`Richtig: ${roh(w)} – Merkwort mit ${l.toLowerCase()}.`,'Gehört das Wort zur Familie mit aa, ee, oo? Wenn nicht: nur ein Buchstabe.','Doppelt oder einfach?');};
const einfachAufg=([w,e])=>{const l=stelle(w);return lueckeBild(w,e,[l+l],`Richtig: ${roh(w)} – nur ein ${l}.`,'Ist das ein Wort aus der Merkwort-Familie? Wenn nicht: nur ein Buchstabe.','Doppelt oder einfach?');};
const ieAufg=(art)=>([w,e])=>{const l=stelle(w),alt=l.toLowerCase()==='ie'?[l[0]]:[l+'e'];
  const tipp={lang:'Sprich das Wort langsam: Ist das i lang? Dann meistens ie.',kurz:'Ist das i kurz? Dann schreibst du nur i.',aus:'Achtung, Merkwort: langes i – aber ohne e!'}[art];
  const lob={lang:`Richtig: ${roh(w)} – langes i, also ie.`,kurz:`Richtig: ${roh(w)} – kurzes i, also nur i.`,aus:`Richtig: ${roh(w)} – ein Merkwort ohne e!`}[art];
  return lueckeBild(w,e,alt,lob,tipp,'ie oder i?');};
const vAufg=(gegen,frage)=>([w,e])=>{const l=stelle(w),kl=l===l.toLowerCase(),alt=(kl?gegen.toLowerCase():gegen);return lueckeBild(w,e,[alt],`Richtig: ${roh(w)}`,
  /v/i.test(l)?(frage==='V oder W?'?'Das klingt wie w – aber es ist ein Merkwort mit V.':'Das klingt wie f – aber es ist ein Merkwort mit V.'):'Ist das ein Merkwort mit V? Wenn nicht: so schreiben, wie man es hört.',frage);};
const blitzItem=(w,e,k)=>({k,fig:`<div class="zfig" style="align-items:center;gap:24px">${bild(e,96)}${gap(luecke(w),110)}</div>`,loes:`<div class="zfig" style="align-items:center;gap:24px">${bild(e,96)}${mk(w,110)}</div>`});
const zuordAufg=(L,q)=>{const W4=take(L.filter(x=>x[1]),4);return [{q:q||'Schiebe die Wortkarten zum passenden Bild.',karten:W4.map(([w],i)=>({t:roh(w),k:'z'+i})),ziele:W4.map(([w,e],i)=>({k:'z'+i,fig:EMO(e,150)})),lob:'Richtig – alle Wörter passen!'}];};
const msAufg=(w,e)=>{const st=[...w.matchAll(/\[([^\]]+)\]/g)].map(x=>x[1]);return {type:'merkstelle',w,fig:bild(e,90),lob:st.length>1?`Richtig: ${st.join(' und ')} sind besonders.`:`Richtig: Die Merkstelle ist ${st[0]}.`};};

/* ---------- Kacheln ---------- */
const MTHEMEN=[
/* ===== 1 Was sind Merkwörter? ===== */
{t:'Was sind Merkwörter?',kurz:'Anschauen – merken – schreiben',c:MF.start,sym:sym('merk',70),
 ziel:['Ich weiß, was Merkwörter sind.','Ich übe Merkwörter mit dem Merk-Trick.'],
 impuls:{q:'Warum schreibt man Boot mit oo?',fig:`<div class="zfig" style="align-items:center;gap:30px">${EMO('⛵',130)}${mk('B[oo]t',130)}</div>`,sub:'Kann man das hören? Hilft Schwingen, Verlängern oder Ableiten?'},
 info:[kasten(MF.start,sym('merk',92),'Merkwort','Manche Wörter muss man sich merken.',`<div class="vbsp"><div>B<b class="lf">oo</b>t</div><div>B<b class="lf">ie</b>ne</div><div><b class="lf">V</b>ogel</div></div><div class="sub" style="margin:0">Man hört die besondere Stelle nicht. Keine Strategie hilft. Man muss sie sich <b>merken</b>.</div>`),
  kasten(MF.start,sym('merk',92),'Merkwort','Der Merk-Trick',sowie(['Anschauen: Wo ist die Merkstelle?','Die Merkstelle farbig markieren.','Das Wort abdecken.','Das Wort aufschreiben.','Aufdecken und Buchstabe für Buchstabe vergleichen.'])),
  `<div class="prompt">Unsere Merkwörter-Familien</div>${tabelle(MF.start,[['aa · ee · oo','Haar, Tee, Boot'],['ie','Biene, Tier, vier'],['V / v','Vogel, Vater, von']])}`,
  {mehr:true,html:`<div class="prompt">So merkst du dir Merkwörter noch besser</div>${sowie(['Sammle sie in Familien: alle Wörter mit oo zusammen.','Denk dir einen lustigen Merksatz aus: Die Fee trinkt Tee am See.','Lege eine Merkwörter-Kartei an und übe jeden Tag ein paar Karten.'])}`}],
 mit:[{q:'Wir üben den Merk-Trick: Fee',fig:`<div class="zfig" style="align-items:center;gap:30px">${EMO('🧚',120)}${mk('F[ee]',120)}</div>`,steps:['Anschauen: F – e – e.','Die Merkstelle ist ee: Man hört ein langes e, aber man schreibt zwei.','Abdecken – und aufschreiben.','Aufdecken und vergleichen: Stimmt jeder Buchstabe?']}],
 ex:[
  {b:'Merkstelle antippen',type:'merkstelle',icon:'tap',n:6,gen:m=>take(ALLEMERK(m),6).map(([w,e])=>msAufg(w,e))},
  {b:'Merkwort-Blitz',type:'merkblitz',icon:'uhr',txt:'Anschauen – abdecken – schreiben',gen:m=>{const s={};s.neu=()=>{s.items=take(ALLEMERK(m),8).map(x=>x[0]);};s.neu();return [s];}}]},

/* ===== 2 aa · ee · oo ===== */
{t:'aa · ee · oo',kurz:'Doppelte Selbstlaute',c:MF.doppel,sym:symTxt('aa'),
 ziel:['Ich kenne Merkwörter mit aa, ee und oo.','Ich weiß: Es gibt nur wenige – die merke ich mir.'],zielMehr:['Ich weiß: Aus aa und oo wird ä und ö – nie doppelt.'],
 impuls:{q:'Was ist hier besonders?',fig:`<div class="zfig" style="align-items:flex-end;gap:46px">${['B[oo]t:⛵','T[ee]:🍵','H[aa]r:💇'].map(x=>{const [w,e]=x.split(':');return `<div style="text-align:center">${EMO(e,100)}${mk(w,80)}</div>`;}).join('')}</div>`,sub:'Man hört einen langen Laut – aber man schreibt zwei gleiche Buchstaben.'},
 info:[kasten(MF.doppel,symTxt('aa',92,24),'Merkwörter','aa, ee, oo – doppelt geschrieben',tabelle(MF.doppel,[['aa','Haar, Paar, Aal, Saal, Waage'],['ee','Meer, Tee, See, Schnee, Fee, Beere'],['oo','Boot, Zoo, Moos, doof']])),
  merkBox('Es gibt nur wenige Wörter mit aa, ee und oo. Lerne sie wie eine Familie.','Alle anderen Wörter schreibst du mit einem Buchstaben: Hase, Rose, Regen.'),
  `<div class="prompt">Merksätze</div><div class="sowie" style="font-size:44px;line-height:1.5;list-style:none">🧚 Die F<b class="mkw">ee</b> trinkt T<b class="mkw">ee</b> am S<b class="mkw">ee</b>.<br>🦒 Im Z<b class="mkw">oo</b> fährt ein B<b class="mkw">oo</b>t.<br>🐍 Der <b class="mkw">Aa</b>l hat kein H<b class="mkw">aa</b>r.</div>`,
  {mehr:true,html:kasten(MF.doppel,symTxt('ä',92,30),'Merkwörter','Aus aa wird ä, aus oo wird ö – nie doppelt!',`<div class="vbsp" style="font-size:64px;gap:24px"><div>H<b class="lf">aa</b>r</div><span class="pfeil">→</span><div>H<b class="lf">ä</b>rchen</div></div><div class="vbsp" style="font-size:64px;gap:24px"><div>B<b class="lf">oo</b>t</div><span class="pfeil">→</span><div>B<b class="lf">ö</b>tchen</div></div>`)}],
 mit:[{q:'Doppelt oder einfach?',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('🐰',110)}${gap('H_se',110)}</div>`,steps:['Wir sprechen: Hase. Das a ist lang.','Gehört Hase zur Familie mit aa? – Nein.','Also schreiben wir nur ein a: Hase.']},
  {q:'Und hier?',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('⛵',110)}${gap('B_t',110)}</div>`,steps:['Wir sprechen: Boot. Das o ist lang.','Boot ist ein Merkwort mit oo.','Also schreiben wir zwei o: Boot.']}],
 ex:[
  {b:'Doppelt oder einfach?',type:'choose',n:8,gen:m=>shuffle([...take(DOPALLE(m).filter(x=>x[1]),5).map(doppeltAufg),...take(EIN.filter(x=>x[1]),3).map(einfachAufg)])},
  {b:'aa, ee oder oo?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Lies das Wort. Zu welcher Familie gehört es?',cats:[{k:'aa',n:'aa',c:'#c2407e'},{k:'ee',n:'ee',c:'#7b4fc4'},{k:'oo',n:'oo',c:'#1f5fbf'}],
    items:shuffle([...take(mitM(DOP.aa,m),3).map(x=>({t:roh(x[0]),k:'aa'})),...take(mitM(DOP.ee,m),4).map(x=>({t:roh(x[0]),k:'ee'})),...take(mitM(DOP.oo,m),3).map(x=>({t:roh(x[0]),k:'oo'}))]).map(x=>({...x,h:'Schau genau: Welche zwei Buchstaben sind gleich?'}))}]},
  {b:'Wort und Bild',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>zuordAufg(DOPALLE(m))},
  {b:'Merkwort-Blitz',type:'merkblitz',icon:'uhr',txt:'Anschauen – abdecken – schreiben',gen:m=>{const s={};s.neu=()=>{s.items=take(DOPALLE(m),8).map(x=>x[0]);};s.neu();return [s];}},
  {b:'Aus aa wird ä',type:'choose',n:4,mehr:true,gen:m=>shuffle(UML).map(([w,dd,basis])=>{const l=stelle(w),o=shuffle([l,l+l]);return {type:'choose',q:'Ein Buchstabe oder zwei?',fig:`<div class="zfig" style="align-items:center;gap:24px">${mk(basis.replace(dd,'['+dd+']'),80)}<span class="pfeil" style="font-size:60px">→</span>${gap(luecke(w),100)}</div>`,opts:o,ok:o.indexOf(l),lob:`Richtig: ${roh(w)} – nie doppelt mit Pünktchen.`,tipp:'Aus aa wird ä, aus oo wird ö – immer nur ein Buchstabe.'};})},
  {b:'Doppelt-Hüpf-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={d:{n:'doppelt',c:MF.doppel,emo:'🦘',bew:'zweimal hüpfen'},e:{n:'einfach',c:'#56657a',emo:'👟',bew:'einmal hüpfen'}};
    const s={L,frage:'Sprecht das Wort. Doppelt oder einfach? Hüpft!',items:[]};s.neu=()=>{const D=shuffle(DOPALLE(m).filter(x=>x[1])),E=shuffle(EIN.filter(x=>x[1]));s.items=ohneDoppel(['d','e'],10).map(k=>{const [w,e]=(k==='d'?D:E).shift()||(k==='d'?DOP.oo[0]:EIN[0]);return blitzItem(w,e,k);});};s.neu();return [s];}}]},

/* ===== 3 ie ===== */
{t:'Wörter mit ie',kurz:'Langes i',c:MF.ie,sym:symTxt('ie'),
 ziel:['Ich höre, ob das i lang oder kurz ist.','Ein langes i schreibe ich meistens ie.','Ich kenne die Ausnahmen: Igel, Tiger, Kino, mir, dir, wir.'],zielMehr:['Ich kenne noch mehr Ausnahmen: Krokodil, Maschine, Benzin.'],
 impuls:{q:'Biene oder Fisch – was hörst du?',fig:`<div class="zfig" style="align-items:flex-end;gap:60px">${['B[ie]ne:🐝','F[i]sch:🐟'].map(x=>{const [w,e]=x.split(':');return `<div style="text-align:center">${EMO(e,110)}${mk(w,86)}</div>`;}).join('')}</div>`,sub:'Sprecht beide Wörter langsam. Wie klingt das i?'},
 info:[kasten(MF.ie,symTxt('ie',92,24),'Langes i','Langes i: meistens ie',`<div class="vbsp"><div>B<b class="lf">ie</b>ne</div><div>T<b class="lf">ie</b>r</div><div>v<b class="lf">ie</b>r</div></div>${sowie(['Sprich das Wort langsam.','Hörst du ein langes i? Dann schreibst du meistens ie.','Hörst du ein kurzes i? Dann schreibst du nur i: Fisch, Kind.'])}`),
  kasten(MF.ie,sym('kurz',92),'Hör genau','Kurzes i: nur i',`<div class="vbsp"><div>F<b class="lf">i</b>sch</div><div>K<b class="lf">i</b>nd</div><div>R<b class="lf">i</b>ng</div></div><div class="sub" style="margin:0">Wie bei der Strategie „Kurzer Selbstlaut“: kurz gesprochen – kurz geschrieben.</div>`),
  kasten(MF.ie,sym('merk',92),'Merkwörter','Achtung, Ausnahmen!',`<div class="vbsp" style="font-size:62px;flex-wrap:wrap;gap:18px 40px"><div>🦔 <b class="lf">I</b>gel</div><div>🐯 T<b class="lf">i</b>ger</div><div>🎬 K<b class="lf">i</b>no</div><div>m<b class="lf">i</b>r · d<b class="lf">i</b>r · w<b class="lf">i</b>r</div></div><div class="sub" style="margin:0">Langes i – aber ohne e. Merksatz: <b>Der Tiger und der Igel gehen mit mir ins Kino.</b></div>`),
  {mehr:true,html:kasten(MF.ie,sym('merk',92),'Merkwörter','Noch mehr Ausnahmen',`<div class="vbsp" style="font-size:62px;flex-wrap:wrap;gap:18px 40px"><div>🐊 Krokod<b class="lf">i</b>l</div><div>Masch<b class="lf">i</b>ne</div><div>⛽ Benz<b class="lf">i</b>n</div><div>K<b class="lf">i</b>lo</div></div><div class="sub" style="margin:0">Viele dieser Wörter kommen aus anderen Sprachen.</div>`)}],
 mit:[{q:'Lang oder kurz?',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('🐝',110)}${gap('B_ne',110)}</div>`,steps:['Wir sprechen langsam: Bie – ne.','Das i ist lang.','Langes i schreiben wir meistens ie: Biene.']},
  {q:'Und hier?',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('🐟',110)}${gap('F_sch',110)}</div>`,steps:['Wir sprechen: Fisch.','Das i ist kurz.','Kurzes i: nur i. Fisch.']},
  {q:'Und hier?',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('🐯',110)}${gap('T_ger',110)}</div>`,steps:['Wir sprechen: Ti – ger. Das i ist lang.','Aber Tiger ist ein Merkwort!','Tiger schreibt man ohne e.']}],
 ex:[
  {b:'ie oder i?',type:'choose',n:8,gen:m=>shuffle([...take(IE.lang.filter(x=>x[1]),4).map(ieAufg('lang')),...take(IE.kurz.filter(x=>x[1]),3).map(ieAufg('kurz')),...take(mitM(IE.aus,m).filter(x=>x[1]),1).map(ieAufg('aus'))])},
  {b:'Lang oder kurz?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Sprich das Wort. Ist das i lang oder kurz?',cats:[{k:'l',n:'langes i: ie',c:MF.ie},{k:'k',n:'kurzes i: i',c:'#56657a'}],
    items:shuffle([...take(IE.lang,5).map(x=>({t:roh(x[0]),k:'l'})),...take(IE.kurz,5).map(x=>({t:roh(x[0]),k:'k'}))]).map(x=>({...x,h:'Sprich das Wort langsam und hör auf das i.'}))}]},
  {b:'Wörter mit ie finden',type:'tap',icon:'tap',n:5,gen:m=>take(IESATZ,5).map(ws=>{const letzt=ws[ws.length-1],end=letzt.slice(-1);const toks=ws.map((w,i)=>{const t=i===ws.length-1?w.slice(0,-1):w;return {w:t,k:'',hit:/ie/i.test(t)};});
    return {type:'tap',q:'Tippe alle Wörter mit ie an.',toks,end,farbe:MF.ie,lob:'Richtig – alle Wörter mit ie gefunden!'};})},
  {b:'Ausnahmen merken',type:'merkblitz',icon:'uhr',txt:'Anschauen – abdecken – schreiben',gen:m=>{const s={};s.neu=()=>{s.items=shuffle(mitM(IE.aus,m)).map(x=>x[0]);};s.neu();return [s];}},
  {b:'Lang-oder-kurz-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={l:{n:'lang',c:MF.ie,emo:'☝️',bew:'ganz lang strecken'},k:{n:'kurz',c:'#56657a',emo:'👇',bew:'schnell in die Hocke'}};
    const s={L,frage:'Sprecht das Wort: Ist das i lang oder kurz? Macht die Bewegung!',items:[]};s.neu=()=>{const A=shuffle(IE.lang.filter(x=>x[1])),B=shuffle(IE.kurz.filter(x=>x[1]));s.items=ohneDoppel(['l','k'],10).map(k=>{const [w,e]=(k==='l'?A:B).shift()||(k==='l'?IE.lang[0]:IE.kurz[0]);return blitzItem(w,e,k);});};s.neu();return [s];}}]},

/* ===== 4 V ===== */
{t:'Merkwörter mit V',kurz:'Klingt wie f – oder wie w',c:MF.v,sym:symTxt('V',70,30),
 ziel:['Ich kenne Merkwörter mit V.','Ich weiß: ver- und vor- schreibe ich immer mit v.'],zielMehr:['Ich kenne Wörter, in denen V wie w klingt.'],
 impuls:{q:'Vogel oder Fogel?',fig:`<div class="zfig" style="align-items:center;gap:30px">${EMO('🐦',130)}${gap('_ogel',130)}</div>`,sub:'Man hört ein f – aber man schreibt ein V.'},
 info:[kasten(MF.v,symTxt('V',92,34),'Merkwörter','V klingt meistens wie f.',`<div class="vbsp"><div><b class="lf">V</b>ogel</div><div><b class="lf">V</b>ater</div><div><b class="lf">v</b>ier</div><div><b class="lf">v</b>on</div></div><div class="sub" style="margin:0">Man hört es nicht – man muss es sich merken. Merksatz: <b>Vier Vögel fliegen vor dem Vater davon.</b></div>`),
  kasten(MF.v,symTxt('V',92,34),'Der Trick','ver- und vor- immer mit v',`<div class="vbsp" style="font-size:58px;flex-wrap:wrap;gap:16px 36px"><div><b class="lf">ver</b>lieren</div><div><b class="lf">ver</b>stecken</div><div><b class="lf">vor</b>lesen</div><div><b class="lf">Vor</b>sicht</div></div><div class="sub" style="margin:0">Fängt ein Wort mit ver oder vor an, schreibst du immer v.</div>`),
  kasten(MF.v,symTxt('V',92,34),'Merkwörter','Manchmal klingt V wie w',`<div class="vbsp" style="font-size:62px;flex-wrap:wrap;gap:16px 40px"><div>🏺 <b class="lf">V</b>ase</div><div>🌋 <b class="lf">V</b>ulkan</div><div>🎹 Kla<b class="lf">v</b>ier</div><div>Pullo<b class="lf">v</b>er</div></div>`),
  {mehr:true,html:`<div class="prompt">Noch mehr Wörter mit V</div>${tabelle(MF.v,[['klingt wie f','Veilchen, Vieh, Volk'],['klingt wie w','Video, Vampir, Villa']])}`}],
 mit:[{q:'Wir üben: vier',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('4️⃣',110)}${gap('_ier',110)}</div>`,steps:['Ich höre ein f.','vier ist ein Merkwort mit v.','Ich schreibe: vier.']},
  {q:'f oder v?',fig:gap('_erlieren',100),steps:['Das Wort fängt mit „ver“ an.','ver- schreibe ich immer mit v.','Also: verlieren.']}],
 ex:[
  {b:'V oder F?',type:'choose',n:8,gen:m=>shuffle([...take(mitM(V.f,m),5).map(vAufg('F','V oder F?')),...take(V.F,3).map(vAufg('V','V oder F?'))])},
  {b:'V oder W?',type:'choose',n:6,gen:m=>shuffle([...take(mitM(V.w,m),3).map(vAufg('W','V oder W?')),...take(V.W,3).map(vAufg('V','V oder W?'))])},
  {b:'Klingt wie f oder w?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Sprich das Wort. Wie klingt das V?',cats:[{k:'f',n:'V klingt wie f',c:MF.v},{k:'w',n:'V klingt wie w',c:'#1f5fbf'}],
    items:shuffle([...take(mitM(V.f,m),5).map(x=>({t:roh(x[0]),k:'f'})),...take(mitM(V.w,m),4).map(x=>({t:roh(x[0]),k:'w'}))]).map(x=>({...x,h:'Sprich das Wort laut und hör auf den ersten Laut.'}))}]},
  {b:'Merkwort-Blitz',type:'merkblitz',icon:'uhr',txt:'Anschauen – abdecken – schreiben',gen:m=>{const s={};s.neu=()=>{s.items=take(mitM(V.f,m).concat(mitM(V.w,m)),8).map(x=>x[0]);};s.neu();return [s];}},
  {b:'V-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={v:{n:'V',c:MF.v,emo:'✌️',bew:'V-Zeichen zeigen'},f:{n:'F',c:'#56657a',emo:'👏',bew:'einmal klatschen'}};
    const s={L,frage:'Sprecht das Wort. V oder F? Macht die Bewegung!',items:[]};s.neu=()=>{const A=shuffle(V.f.filter(x=>x[1])),B=shuffle(V.F.filter(x=>x[1]));s.items=ohneDoppel(['v','f'],10).map(k=>{const [w,e]=(k==='v'?A:B).shift()||(k==='v'?V.f[0]:V.F[0]);return blitzItem(w,e,k);});};s.neu();return [s];}}]},

/* ===== 5 Alles gemischt ===== */
{t:'Alles gemischt',kurz:'Merkwörter wiederholen',c:MF.mix,sym:sym('merk',70),
 ziel:['Ich erkenne die Merkstelle in Merkwörtern.','Ich schreibe Merkwörter richtig auf.'],
 impuls:{q:'Welche Merkstelle haben diese Wörter?',fig:`<div class="zfig" style="align-items:flex-end;gap:46px">${['M[ee]r:🌊','B[ie]ne:🐝','[V]ogel:🐦'].map(x=>{const [w,e]=x.split(':');return `<div style="text-align:center">${EMO(e,100)}${mk(w,80)}</div>`;}).join('')}</div>`,sub:'aa, ee, oo – ie – V: Welche Merkwörter kennt ihr noch?'},
 info:[`<div class="prompt">Unsere Merkwörter</div><div class="tbl vtab" style="flex-wrap:nowrap;align-items:stretch">${[['aa · ee · oo',MF.doppel,'Haar, Paar, Aal<br>Meer, Tee, See<br>Schnee, Fee, Beere<br>Boot, Zoo, Moos'],['ie',MF.ie,'Biene, Brief, Tier<br>vier, sieben, spielen<br><small style="font-size:26px">aber: Igel, Tiger, Kino,<br>mir, dir, wir</small>'],['V / v',MF.v,'Vogel, Vater, vier<br>viel, von, vor<br>ver-, vor-<br>Vase, Vulkan']].map(([h,c,w])=>`<div style="--k:${c};min-width:0;flex:1;max-width:470px"><h3>${h}</h3><p class="bsp" style="display:block;line-height:1.45">${w}</p></div>`).join('')}</div>`,
  kasten(MF.mix,sym('merk',92),'Merkwort','Der Merk-Trick',sowie(['Anschauen: Wo ist die Merkstelle?','Markieren.','Abdecken.','Aufschreiben.','Vergleichen.']))],
 ex:[
  {b:'Welche Familie?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Wo ist die Merkstelle? Sortiere das Wort.',cats:[{k:'d',n:'aa · ee · oo',c:MF.doppel},{k:'ie',n:'ie',c:MF.ie},{k:'v',n:'V / v',c:MF.v}],
    items:shuffle([...take(DOPALLE(m),4).map(x=>({t:roh(x[0]),k:'d'})),...take(mitM(IE.lang,m),3).map(x=>({t:roh(x[0]),k:'ie'})),...take(mitM(V.f,m).concat(mitM(V.w,m)),3).map(x=>({t:roh(x[0]),k:'v'}))]).map(x=>({...x,h:'Schau genau: Welche Buchstaben sind besonders?'}))}]},
  {b:'Was fehlt?',type:'choose',n:8,gen:m=>shuffle([...take(DOPALLE(m).filter(x=>x[1]),3).map(doppeltAufg),...take(IE.lang.filter(x=>x[1]),2).map(ieAufg('lang')),...take(IE.aus.filter(x=>x[1]&&!x[2]),1).map(ieAufg('aus')),...take(V.f.filter(x=>x[1]),2).map(vAufg('F','V oder F?'))])},
  {b:'Merkstelle antippen',type:'merkstelle',icon:'tap',n:6,gen:m=>take(ALLEMERK(m),6).map(([w,e])=>msAufg(w,e))},
  {b:'Merkwort-Blitz',type:'merkblitz',icon:'uhr',txt:'Anschauen – abdecken – schreiben',gen:m=>{const s={};s.neu=()=>{s.items=take(ALLEMERK(m),10).map(x=>x[0]);};s.neu();return [s];}},
  {b:'Merkwort-Memory',type:'memory',icon:'stern',game:true,gen:m=>{const s={};s.neu=()=>{s.paare=take(mitM(MEMO,m),8).map(([w,e])=>({a:w.replace(/\[([^\]]+)\]/g,'<b class="mkw">$1</b>'),b:e}));};s.neu();return [s];}}]}
];

const PR={titel:'Merkwörter',untertitel:'Deutsch · Klasse 2',farbe:'#c2407e',key:'merk',wahl:[],wahlText:'Wörter:',
 mehrHinweis:'„Mehr wissen“ zeigt schwierigere Wörter und Zusatzseiten.',themen:MTHEMEN};
