/* ===== Wortarten – Inhalte ===== */
const FARBE={N:'#1f5fbf',V:'#c8362e',A:'#2f9e4f'};
const WA={N:{n:'Nomen',c:FARBE.N},V:{n:'Verb',c:FARBE.V},A:{n:'Adjektiv',c:FARBE.A}};
const MEHRZ={N:'Nomen',V:'Verben',A:'Adjektive'};
/* Satzbank aus „Satz des Tages“: :N Nomen, :E Name, :V Verb, :A Adjektiv */
const BANK=/*BANK*/;
const NOMEN=[['der','Hund','Hunde','🐕'],['die','Katze','Katzen','🐈'],['das','Haus','Häuser','🏠'],['der','Ball','Bälle','⚽'],['die','Maus','Mäuse','🐭'],['das','Buch','Bücher','📕'],
 ['der','Baum','Bäume','🌳'],['die','Blume','Blumen','🌷'],['das','Kind','Kinder','🧒'],['der','Apfel','Äpfel','🍎'],['die','Schule','Schulen','🏫'],['der','Stuhl','Stühle','🪑'],
 ['das','Auto','Autos','🚗'],['die','Hand','Hände','✋'],['der','Fisch','Fische','🐟'],['das','Bett','Betten','🛏️'],['die','Tür','Türen','🚪'],['der','Vogel','Vögel','🐦'],
 ['das','Bild','Bilder','🖼️'],['die','Nase','Nasen','👃'],['das','Ei','Eier','🥚'],['die','Uhr','Uhren','⏰'],['das','Pferd','Pferde','🐴'],['die','Kuh','Kühe','🐄'],
 ['der','Stift','Stifte','✏️'],['das','Heft','Hefte','📓'],['die','Banane','Bananen','🍌'],['der','Schuh','Schuhe','👟'],['das','Schwein','Schweine','🐷'],['die','Ente','Enten','🦆'],
 ['der','Igel','Igel','🦔'],['die','Tasche','Taschen','👜'],['der','Zahn','Zähne','🦷'],['das','Glas','Gläser','🥛']];
const VERBEN=[['spielen','spiele','spielst','spielt','spiel'],['malen','male','malst','malt','mal'],['lachen','lache','lachst','lacht','lach'],['singen','singe','singst','singt','sing'],
 ['kochen','koche','kochst','kocht','koch'],['trinken','trinke','trinkst','trinkt','trink'],['turnen','turne','turnst','turnt','turn'],['fragen','frage','fragst','fragt','frag'],
 ['hören','höre','hörst','hört','hör'],['kaufen','kaufe','kaufst','kauft','kauf'],['bauen','baue','baust','baut','bau'],['suchen','suche','suchst','sucht','such'],
 ['lernen','lerne','lernst','lernt','lern'],['holen','hole','holst','holt','hol'],['wohnen','wohne','wohnst','wohnt','wohn'],['schwimmen','schwimme','schwimmst','schwimmt','schwimm'],
 ['springen','springe','springst','springt','spring'],['schreiben','schreibe','schreibst','schreibt','schreib'],['rufen','rufe','rufst','ruft','ruf'],['gehen','gehe','gehst','geht','geh'],
 ['schlafen','schlafe','schläfst','schläft'],['laufen','laufe','läufst','läuft'],['lesen','lese','liest','liest'],['essen','esse','isst','isst'],['fahren','fahre','fährst','fährt'],['helfen','helfe','hilfst','hilft']];
const REGEL=VERBEN.filter(v=>v[4]);
const ADJ=[['groß','klein'],['alt','jung'],['dick','dünn'],['heiß','kalt'],['laut','leise'],['schnell','langsam'],['hell','dunkel'],['lang','kurz'],['nass','trocken'],['voll','leer'],
 ['hart','weich'],['schwer','leicht'],['süß','sauer'],['fröhlich','traurig'],['sauber','schmutzig'],['früh','spät']];
const ADJ_ALLE=[...new Set(ADJ.flat())];
const WIE=[['🔥','Das Feuer ist','heiß',['hell']],['🧊','Das Eis ist','kalt',['hart','nass']],['🐘','Der Elefant ist','groß',['schwer','laut','langsam']],['🐭','Die Maus ist','klein',['schnell','leise']],
 ['🐢','Die Schildkröte ist','langsam',['klein','hart']],['🚀','Die Rakete ist','schnell',['laut','groß']],['🍋','Die Zitrone ist','sauer',[]],['🍭','Der Lolli ist','süß',[]],['🌙','Die Nacht ist','dunkel',['kalt','leise']],
 ['😢','Das Kind ist','traurig',[]],['😄','Das Kind ist','fröhlich',['laut']],['🪶','Die Feder ist','leicht',['weich']],['🥁','Die Trommel ist','laut',[]],['🪨','Der Stein ist','hart',['schwer','kalt']],['🧸','Der Teddy ist','weich',['klein','leicht']]];
const umlaut=s=>s.replace(/(au|a|o|u)(?=[^aouäöü]*$)/,m=>({au:'äu',a:'ä',o:'ö',u:'ü'})[m]);
const PROBE='Mach die Probe: der, die, das? – ich …? – Wie ist es?';
const isTag=(w,k)=>k==='N'?(w.tag==='N'||w.tag==='E'):w.tag===k;
const bankToks=(s,k)=>{const p=parse(s);return {toks:p.words.map(w=>({w:w.w,k:w.k,hit:isTag(w,k)})),end:p.end};};
const mitTag=k=>BANK.map(b=>b[0]).filter(s=>parse(s).words.some(w=>isTag(w,k)));
const wortKarte=w=>`<div class="satz" style="font-size:84px;letter-spacing:.03em">${esc(w.toUpperCase())}</div>`;
const sortPool=(typen,n)=>{const p=[];
  if(typen.includes('N'))take(NOMEN,6).forEach(x=>p.push({t:x[1],k:'N'}));
  if(typen.includes('V'))take(VERBEN,6).forEach(x=>p.push({t:Math.random()<.5?x[0]:x[3],k:'V'}));
  if(typen.includes('A'))take(ADJ_ALLE,6).forEach(x=>p.push({t:x,k:'A'}));
  return take(p,n).map(x=>Object.assign(x,{h:PROBE}));};
const gSort=(typen,n)=>[{type:'sort',q:'Wohin gehört das Wort?',upper:true,cats:typen.map(k=>({k,n:MEHRZ[k],c:WA[k].c})),items:sortPool(typen,n)}];
const gWelche=(typen,n)=>{const ts=typen.length>1?typen:['N','V','A'];return take(sortPool(ts,30),n).map(it=>({type:'choose',q:'Welche Wortart ist das?',fig:wortKarte(it.t),
  opts:ts.map(k=>`<span style="color:${WA[k].c}">${WA[k].n}</span>`),ok:ts.indexOf(it.k),tipp:PROBE}));};
const gFinden=(k,n,q)=>take(mitTag(k),n).map(s=>Object.assign({type:'tap',q:q||`Tippe alle ${MEHRZ[k]} an.`,farbe:WA[k].c,lob:`Richtig – alle ${MEHRZ[k]} gefunden!`},bankToks(s,k)));
const gMixFinden=(typen,n)=>Array.from({length:n},()=>pick(typen)).map(k=>gFinden(k,1)[0]);
const gArtikel=n=>take(NOMEN,n).map(([a,w,,e])=>({type:'choose',q:'der, die oder das?',fig:`<div class="fig">${e?`<span class="emo" style="font-size:120px">${e}</span>`:''}<div class="satz">___ ${esc(w)}</div></div>`,opts:['der','die','das'],ok:['der','die','das'].indexOf(a),lob:`${a} ${w}`}));
const gMehrzahl=n=>take(NOMEN,n).map(([a,w,pl,e])=>{const falsch=[...new Set([w+'e',w+'en',w+'s',w+'er',umlaut(w)+'e',w+'n',umlaut(w)+'er'])].filter(x=>x!==pl&&x!==w);
  const o=shuffle([pl,...take(falsch,2)]);return {type:'choose',q:'Einzahl und Mehrzahl',fig:`<div class="fig">${e?`<span class="emo" style="font-size:100px">${e}</span>`:''}<div class="satz">${a} ${esc(w)} → die …</div>${e?`<span class="emo" style="font-size:80px">${e}${e}${e}</span>`:''}</div>`,opts:o.map(x=>'die '+esc(x)),ok:o.indexOf(pl),lob:`die ${pl}`};});
const gGross=n=>take(mitTag('N').filter(s=>{const p=parse(s);return !isTag(p.words[0],'N');}),n).map(s=>Object.assign({type:'tap',q:'Welche Wörter sind Nomen? Tippe sie an – dann werden sie groß.',klein:true,farbe:FARBE.N,lob:'Nomen schreibe ich groß!'},bankToks(s,'N')));
const SUBJ=['er','sie','Lea','Ben','Oma'];
const gPerson=n=>take(VERBEN.filter(v=>new Set(v.slice(1,4)).size===3),n).map(v=>{const p=rnd(3),wer=p===0?'ich':p===1?'du':pick(SUBJ);const o=shuffle(v.slice(1,4));
  return {type:'choose',q:'Welche Form passt?',fig:`<div class="satz">${esc(cap(wer))} ___ <span style="color:var(--soft);font-size:.7em">(${v[0]})</span></div>`,opts:o.map(esc),ok:o.indexOf(v[p+1]),lob:`${cap(wer)} ${v[p+1]}.`,tipp:'Sprich es leise: ich …, du …, er …'};});
const gGrundform=n=>take(VERBEN,n).map(v=>{const f=pick([v[2],v[3]]),o=shuffle([...new Set([v[0],v[1],v[3]])]);
  return {type:'choose',q:`Wie heißt die Grundform von „${f}“?`,fig:`<div class="satz" style="color:${FARBE.V}">${esc(f)}</div>`,opts:o.map(esc),ok:o.indexOf(v[0]),lob:`Die Grundform ist „${v[0]}“.`,tipp:'Die Grundform endet meistens auf -en: wir …'};});
const gStamm=n=>take(REGEL.filter(v=>v[4].length>2),n).map(v=>{const st=v[4],o=shuffle([st,st.slice(0,-1),v[3]]);
  return {type:'choose',q:'Welcher Teil bleibt immer gleich?',fig:`<div class="bsp"><div class="satz m">ich ${v[1]} · du ${v[2]} · er ${v[3]}</div></div>`,opts:o.map(esc),ok:o.indexOf(st),
    lob:`„${st}“ ist der Wortstamm: ${st}-e, ${st}-st, ${st}-t.`};});
const gWasTun=n=>take(VERBEN,n).map(v=>{const o=shuffle([v[0],pick(NOMEN)[1],pick(ADJ_ALLE)]);
  return {type:'choose',q:'Welches Wort ist ein Verb?',sub:'',opts:o.map(x=>esc(x.toUpperCase())),ok:o.indexOf(v[0]),lob:`ich ${v[1]}, wir ${v[0]} – ein Verb!`,tipp:'Probe: Kann man „ich …“ davor sagen?'};});
const gGegenteil=n=>take(ADJ,n).map(p=>{const [a,b]=Math.random()<.5?p:[p[1],p[0]];const andere=ADJ.filter(x=>x!==p&&!x.includes(a)&&!x.includes(b)).flat();const o=shuffle([b,...take(andere,2)]);
  return {type:'choose',q:'Was ist das Gegenteil?',fig:`<div class="satz" style="color:${FARBE.A}">${esc(a)} ↔ ?</div>`,opts:o.map(esc),ok:o.indexOf(b),lob:`${a} ↔ ${b}`};});
const gWieIst=n=>take(WIE,n).map(([e,s,a,auch])=>{const o=shuffle([a,...take(ADJ_ALLE.filter(x=>x!==a&&!auch.includes(x)&&!WIE.some(w=>w[1]===s&&w[2]===x)),2)]);
  return {type:'choose',q:'Wie ist es?',fig:`<div class="fig"><span class="emo">${e}</span><div class="satz">${esc(s)} …</div></div>`,opts:o.map(esc),ok:o.indexOf(a),lob:`${s} ${a}.`};});
const tblW=`<div class="tbl"><div style="--k:${FARBE.N}"><h3>Nomen</h3><p>Hund · Oma · Ball</p><p style="color:var(--soft);font-size:28px">Probe: der, die, das</p></div><div style="--k:${FARBE.V}"><h3>Verben</h3><p>spielen · lacht</p><p style="color:var(--soft);font-size:28px">Probe: ich … / wir …</p></div><div style="--k:${FARBE.A}"><h3>Adjektive</h3><p>klein · rot · schnell</p><p style="color:var(--soft);font-size:28px">Probe: Wie ist es?</p></div></div>`;
const farbSatz=t=>t.map(([w,k])=>k?`<span class="wort ${k}">${w}</span>`:w).join(' ');
/* Spiele */
const BEW={N:{emo:'🙆',bew:'Hände auf den Kopf'},V:{emo:'🏃',bew:'auf der Stelle laufen'},A:{emo:'👍',bew:'Daumen hoch'}};
const blitzPool=typen=>{const p=[];
  if(typen.includes('N'))take(NOMEN,8).forEach(([a,w])=>p.push({t:w,k:'N',p:`${a} ${w}`}));
  if(typen.includes('V'))take(VERBEN,8).forEach(v=>Math.random()<.5?p.push({t:v[0],k:'V',p:`ich ${v[1]}, wir ${v[0]}`}):p.push({t:v[3],k:'V',p:`er ${v[3]} – ${v[0]}`}));
  if(typen.includes('A'))take(ADJ_ALLE,8).forEach(a=>p.push({t:a,k:'A',p:`Wie ist es? ${a}`}));
  return take(p,12);};
const gWBlitz=w=>{const ts=w.length>1?w:['N','V','A'];const p={type:'wblitz',L:ts.map(k=>Object.assign({k,n:WA[k].n,c:WA[k].c},BEW[k]))};p.neu=()=>{p.items=blitzPool(ts);};p.neu();return [p];};
const Q_A=['grün','rot','blau','gelb','klein','groß','dick','dünn','lustig','müde','frech','schnell','langsam','laut','leise','nass','alt','wild','fröhlich','traurig','mutig','schlau','dunkel','sauer','hungrig','kitzlig'];
const Q_N=[['der','Elefant'],['die','Giraffe'],['das','Krokodil'],['der','Hund'],['die','Katze'],['die','Maus'],['das','Pferd'],['die','Kuh'],['das','Schwein'],['die','Ente'],['der','Igel'],['der','Frosch'],
 ['die','Schnecke'],['der','Pinguin'],['das','Kind'],['die','Oma'],['der','Opa'],['der','Stuhl'],['die','Banane'],['das','Auto'],['der','Schuh'],['der','Kühlschrank'],['die','Tasse'],['das','Gespenst']];
const Q_V=[['tanzen','tanzt'],['singen','singt'],['lachen','lacht'],['hüpfen','hüpft'],['schlafen','schläft'],['schwimmen','schwimmt'],['turnen','turnt'],['kochen','kocht'],['malen','malt'],['rennen','rennt'],
 ['niesen','niest'],['gähnen','gähnt'],['schnarchen','schnarcht'],['zaubern','zaubert'],['kichern','kichert'],['lesen','liest'],['rufen','ruft'],['pfeifen','pfeift'],['trommeln','trommelt'],['rechnen','rechnet'],['flüstern','flüstert'],['winken','winkt']];
const decl=a=>a.endsWith('e')?a:a.endsWith('el')?a.slice(0,-2)+'le':/(au|eu)er$/.test(a)?a.slice(0,-2)+'re':a+'e';
const gQuatsch=w=>{const ks=[...(w.includes('A')?['A']:[]),'N','V'];
  return [{type:'quatsch',ks,L:{A:{n:'Adjektiv',c:FARBE.A},N:{n:'Nomen',c:FARBE.N},V:{n:'Verb',c:FARBE.V}},pool:{A:Q_A,N:Q_N,V:Q_V},
    zeig:{A:a=>a,N:n=>n[0]+' '+n[1],V:v=>v[0]},
    saetze:c=>{const [art,n]=c.N,[,er]=c.V,a=c.A;
      return a?[`${cap(art)} ${decl(a)} ${n} ${er}.`,`${cap(art)} ${n} ist ${a} und ${er}.`,`${cap(er)} ${art} ${decl(a)} ${n}?`]:[`${cap(art)} ${n} ${er}.`,`${cap(er)} ${art} ${n}?`];}}];};
const PR={
 titel:'Wortarten',untertitel:'Wortarten · Klasse 2',farbe:'#1f5fbf',key:'praesi-wortarten',
 wahlText:'Heute dran:',wahlHinweis:'Die Auswahl gilt für die gemischten Übungen. Für „Alle Wortarten“ mindestens zwei wählen.',
 wahl:[{k:'N',n:'Nomen',c:FARBE.N},{k:'V',n:'Verben',c:FARBE.V},{k:'A',n:'Adjektive',c:FARBE.A}],
 typ:{},bilder:[],
 themen:[
  {t:'Was sind Wortarten?',c:'#1f8a7a',kurz:'Wörter haben Familien',
   impuls:{q:'Welches Wort ist ein Tier? Was tut es? Wie ist es?',fig:`<div class="fig"><span class="emo">🐶</span><div class="satz">Der kleine Hund bellt.</div></div>`},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span>Wörter gehören zu verschiedenen <b>Wortarten</b>.</div>${tblW}`],
   mit:[{q:'Welche Wortart?',fig:'<div class="satz">Der kleine Hund bellt.</div>',steps:[`<span class="wort N">Hund</span> – der Hund: ein <b>Nomen</b>.`,`<span class="wort V">bellt</span> – Was tut der Hund? Ein <b>Verb</b>. (ich belle, wir bellen)`,`<span class="wort A">klein</span> – Wie ist der Hund? Ein <b>Adjektiv</b>.`,farbSatz([['Der'],['kleine','A'],['Hund','N'],['bellt','V']])+'.']}],
   ex:[{b:'Wörter sortieren',type:'sort',icon:'sort',n:12,gen:w=>gSort(w.length>1?w:['N','V','A'],12)},
    {b:'Welche Wortart?',type:'choose',n:8,gen:w=>gWelche(w,8)},
    {b:'Wortarten-Blitz mit Bewegung',type:'wblitz',icon:'ampel',game:true,gen:gWBlitz},
    {b:'Quatschsätze würfeln',type:'quatsch',icon:'bild',game:true,gen:gQuatsch}]},
  {t:'Nomen',c:FARBE.N,k:'N',kurz:'Menschen · Tiere · Pflanzen · Dinge',
   impuls:{q:'Wie heißen diese Dinge?',fig:'<div class="fig"><span class="emo">🧒</span><span class="emo">🐕</span><span class="emo">🌷</span><span class="emo">⚽</span></div>'},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span><b>Nomen</b> sind Namen für Menschen, Tiere,<br>Pflanzen und Dinge. Ich schreibe sie <b>groß</b>.</div><div class="tbl">${[['Menschen','Kind · Oma · Ben'],['Tiere','Hund · Katze'],['Pflanzen','Baum · Blume'],['Dinge','Ball · Haus']].map(([h,p])=>`<div style="--k:${FARBE.N}"><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`,
    `<div class="merk"><span class="lbl">Begleiter</span>Vor Nomen kann ein <b>Begleiter</b> stehen:<br>der, die, das – ein, eine.</div><div class="satz"><span style="color:${FARBE.N}">der</span> Hund · <span style="color:${FARBE.N}">die</span> Katze · <span style="color:${FARBE.N}">das</span> Haus</div><div class="sub" style="margin-top:0">Probe: Passt der, die oder das davor? Dann ist es ein Nomen.</div>`,
    `<div class="merk"><span class="lbl">Einzahl und Mehrzahl</span>Ein Hund – viele Hunde.</div><div class="satz">der Hund → die Hund<span style="color:${FARBE.N}">e</span><br>das Buch → die B<span style="color:${FARBE.N}">ü</span>ch<span style="color:${FARBE.N}">er</span></div>`],
   mit:[{q:'Wo sind die Nomen?',fig:'<div class="satz">Im Garten spielt das Kind mit dem Ball.</div>',steps:['Wir machen die Probe mit der, die, das.','<b>der Garten</b> ✔ – Garten ist ein Nomen.','<b>das Kind</b> ✔ und <b>der Ball</b> ✔','„spielt“: der spielt? ✘ – kein Nomen.',farbSatz([['Im'],['Garten','N'],['spielt'],['das'],['Kind','N'],['mit'],['dem'],['Ball','N']])+'.']}],
   ex:[{b:'Nomen finden',type:'tap',n:6,gen:()=>gFinden('N',6)},
    {b:'der, die oder das?',type:'choose',n:10,gen:()=>gArtikel(10)},
    {b:'Einzahl und Mehrzahl',type:'choose',n:8,gen:()=>gMehrzahl(8)},
    {b:'Groß oder klein?',type:'tap',n:5,gen:()=>gGross(5)}]},
  {t:'Verben',c:FARBE.V,k:'V',kurz:'sagen, was jemand tut',
   impuls:{q:'Was tun die Kinder?',fig:'<div class="fig"><span class="emo">🏃</span><span class="emo">🏊</span><span class="emo">🚴</span><span class="emo">💃</span></div>'},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span><b>Verben</b> sagen, was jemand <b>tut</b>.</div><div class="satz">Ben <span class="wort V">läuft</span>. Lea <span class="wort V">schwimmt</span>.</div><div class="sub" style="margin-top:0">Probe: Kann ich „ich …“ oder „wir …“ davor sagen?</div>`,
    `<div class="merk"><span class="lbl">Grundform und Personalform</span>Die <b>Grundform</b> endet meistens auf -en.<br>Im Satz verändert sich das Verb.</div><div class="satz"><span class="wort V">spielen</span> → ich spiel<b>e</b> · du spiel<b>st</b> · er spiel<b>t</b></div>`,
    `<div class="merk"><span class="lbl">Wortstamm und Endung</span>Der <b>Wortstamm</b> bleibt gleich.<br>Die <b>Endung</b> verändert sich.</div><div class="satz"><span class="kasten" style="color:${FARBE.V}">spiel</span>en · <span class="kasten" style="color:${FARBE.V}">spiel</span>e · <span class="kasten" style="color:${FARBE.V}">spiel</span>st · <span class="kasten" style="color:${FARBE.V}">spiel</span>t</div>`],
   mit:[{q:'Welche Form passt?',fig:'<div class="satz">Lea ___ ein Bild. <span style="color:var(--soft);font-size:.7em">(malen)</span></div>',steps:['Wer tut etwas? <b>Lea</b> – das ist wie „sie“.','sie mal… – der Wortstamm ist <b>mal</b>.','sie mal<b>t</b> → <b>Lea malt ein Bild.</b>']}],
   ex:[{b:'Verben finden',type:'tap',n:6,gen:()=>gFinden('V',6)},
    {b:'Was kann man tun?',type:'choose',n:8,gen:()=>gWasTun(8)},
    {b:'Grundform finden',type:'choose',n:8,gen:()=>gGrundform(8)},
    {b:'ich, du, er',type:'choose',n:8,gen:()=>gPerson(8)},
    {b:'Wortstamm finden',type:'choose',n:6,gen:()=>gStamm(6)}]},
  {t:'Adjektive',c:FARBE.A,k:'A',kurz:'sagen, wie etwas ist',
   impuls:{q:'Wie sind die Tiere?',fig:'<div class="fig"><span class="emo" style="font-size:200px">🐘</span><span class="emo" style="font-size:70px">🐭</span></div>'},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span><b>Adjektive</b> sagen, <b>wie</b> etwas ist.</div><div class="satz">Der Elefant ist <span class="wort A">groß</span>.<br>die <span class="wort A">kleine</span> Maus</div><div class="sub" style="margin-top:0">Probe: Wie ist es?</div>`,
    `<div class="merk"><span class="lbl">Gegenteile</span>Viele Adjektive haben ein Gegenteil.</div><div class="satz" style="color:${FARBE.A}">groß ↔ klein · laut ↔ leise · heiß ↔ kalt</div>`],
   mit:[{q:'Wie ist der Elefant?',fig:'<div class="fig"><span class="emo">🐘</span><div class="satz">Der ___ Elefant trinkt Wasser.</div></div>',steps:['Wie ist der Elefant? Groß, grau, schwer …','Wir setzen ein: <b>Der große Elefant trinkt Wasser.</b>','„groß“ sagt, wie der Elefant ist: ein <b>Adjektiv</b>.']}],
   ex:[{b:'Adjektive finden',type:'tap',n:6,gen:()=>gFinden('A',6)},
    {b:'Wie ist es?',type:'choose',n:8,gen:()=>gWieIst(8)},
    {b:'Gegenteile',type:'choose',n:8,gen:()=>gGegenteil(8)}]},
  {t:'Alle Wortarten',c:'#55606e',kurz:'gemischt üben',
   impuls:{q:'Nomen, Verben, Adjektive',fig:tblW},
   info:[`<div class="merk"><span class="lbl">Die Proben</span>Nomen: der, die, das? · Verb: ich …? · Adjektiv: Wie ist es?</div>${tblW}`],
   ex:[{b:'Wörter sortieren',type:'sort',icon:'sort',n:15,gen:w=>gSort(w.length>1?w:['N','V','A'],15)},
    {b:'Wortarten im Satz',type:'tap',n:8,gen:w=>gMixFinden(w,8)},
    {b:'Welche Wortart?',type:'choose',n:8,gen:w=>gWelche(w,8)},
    {b:'Wortarten-Blitz mit Bewegung',type:'wblitz',icon:'ampel',game:true,gen:gWBlitz},
    {b:'Quatschsätze würfeln',type:'quatsch',icon:'bild',game:true,gen:gQuatsch},
    {b:'Das kann ich jetzt',type:'choose',icon:'stern',n:8,gen:w=>shuffle([...gWelche(w,3),...gMixFinden(w,2),...(w.includes('N')?gArtikel(1):[]),...(w.includes('V')?gPerson(1):[]),...(w.includes('A')?gGegenteil(1):[])]).slice(0,8)}]}
 ]};
