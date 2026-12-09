/* ===== Eine Einladung schreiben – Deutsch Klasse 2 (Wunsch 09.12.) =====
   Stunden: Wozu? · W-Fragen · Fehlt da was? · Anrede und Gruß · Schreibplan · Überarbeiten · Zusatz: Zusage und Absage.
   Verschiedene Anlässe; Beispiele werden immer neu zusammengestellt. Druckvorlagen: Schreibplan und Checkliste.
   Alle Namen sind ausgedacht. */
/*BASIS*/
const EC=['#c2407e','#2563a8','#2f8a5f','#b8730a','#7b4fc4','#56657a','#0f7f86'];
const WF={was:{n:'Was?',emo:'🎉',c:'#c2407e',lang:'Was wird gefeiert?'},wann:{n:'Wann?',emo:'🕒',c:'#2563a8',lang:'Wann ist das Fest?'},wo:{n:'Wo?',emo:'📍',c:'#2f8a5f',lang:'Wo ist das Fest?'},wer:{n:'Wer lädt ein?',emo:'✍️',c:'#b8730a',lang:'Wer lädt ein?'}};
const MAED=['Mia','Lea','Lina','Ella','Emma','Sophie','Hanna'],JUNG=['Ben','Paul','Tom','Emil','Noah','Finn','Jonas'];
/* Anlässe: du = ein Kind lädt ein Kind ein; ihr = die Klasse lädt viele ein */
const ANL=[
 {k:'geb',n:'Geburtstag',emo:'🎂',du:1,was:'Ich lade dich zu meinem 8. Geburtstag ein.',wann:'Wir feiern am Samstag, den 14. März, von 15 bis 18 Uhr.',wo:'Die Party ist bei mir zu Hause im Gartenweg 5.',mit:'Bitte bring gute Laune mit!',wannK:'Samstag, 15 Uhr',woK:'Gartenweg 5'},
 {k:'ueb',n:'Übernachtungsparty',emo:'🛌',du:1,was:'Ich lade dich zu meiner Übernachtungsparty ein.',wann:'Sie beginnt am Freitag, den 22. Mai, um 17 Uhr.',wo:'Wir schlafen bei mir zu Hause in der Lindenstraße 12.',mit:'Bitte bring deinen Schlafsack mit.',wannK:'Freitag, 17 Uhr',woK:'Lindenstraße 12'},
 {k:'spiel',n:'Spielenachmittag',emo:'🎲',du:1,was:'Ich lade dich zu einem Spielenachmittag ein.',wann:'Er ist am Mittwoch, den 4. Februar, von 15 bis 17 Uhr.',wo:'Wir spielen bei mir zu Hause im Birkenweg 3.',mit:'Bring dein Lieblingsspiel mit!',wannK:'Mittwoch, 15 Uhr',woK:'Birkenweg 3'},
 {k:'fasch',n:'Faschingsparty',emo:'🤡',du:1,was:'Ich lade dich zu meiner Faschingsparty ein.',wann:'Wir feiern am Samstag, den 7. Februar, um 15 Uhr.',wo:'Die Party ist im Gemeindehaus in der Kirchstraße 1.',mit:'Komm bitte verkleidet!',wannK:'Samstag, 7. Februar',woK:'Kirchstraße 1'},
 {k:'pick',n:'Picknick',emo:'🧺',du:1,was:'Ich lade dich zu einem Picknick ein.',wann:'Es ist am Sonntag, den 7. Juni, um 12 Uhr.',wo:'Wir treffen uns im Stadtpark am Spielplatz.',mit:'Bitte bring eine Decke mit.',wannK:'Sonntag, 12 Uhr',woK:'im Stadtpark'},
 {k:'klf',n:'Klassenfest',emo:'🎈',an:['Liebe Eltern,'],was:'Wir laden euch zu unserem Klassenfest ein.',wann:'Es ist am Freitag, den 3. Juli, um 16 Uhr.',wo:'Wir feiern auf dem Schulhof.',mit:'Bitte bringt einen Salat oder einen Kuchen mit.',wannK:'Freitag, 16 Uhr',woK:'auf dem Schulhof'},
 {k:'lat',n:'Laternenumzug',emo:'🏮',an:['Liebe Eltern,','Liebe Großeltern,'],was:'Wir laden euch zu unserem Laternenumzug ein.',wann:'Er ist am Dienstag, den 11. November, um 17 Uhr.',wo:'Wir treffen uns vor der Schule.',mit:'Bitte bringt eine Taschenlampe mit.',wannK:'Dienstag, 17 Uhr',woK:'vor der Schule'},
 {k:'the',n:'Theaterstück',emo:'🎭',an:['Liebe Kinder der Klasse 1a,','Liebe Eltern,'],was:'Wir laden euch zu unserem Theaterstück ein.',wann:'Es ist am Donnerstag, den 18. Juni, um 10 Uhr.',wo:'Wir spielen in der Turnhalle.',mit:'',wannK:'Donnerstag, 10 Uhr',woK:'in der Turnhalle'},
 {k:'wei',n:'Weihnachtsfeier',emo:'🎄',an:['Liebe Eltern,','Liebe Großeltern,'],was:'Wir laden euch zu unserer Weihnachtsfeier ein.',wann:'Sie ist am Freitag, den 19. Dezember, um 11 Uhr.',wo:'Wir feiern im Klassenzimmer der 2b.',mit:'Bitte bringt Plätzchen mit.',wannK:'Freitag, 11 Uhr',woK:'im Klassenzimmer'}];
const klein1=t=>t.replace(/^(Ich|Wir|Er|Sie|Es|Bitte|Bring|Komm)\b/,w=>w.toLowerCase());
/* eine konkrete Einladung mit ausgedachten Namen */
const inst=o=>{const x={...o};
  if(o.du){const w1=rnd(2),w2=rnd(2),a=pick(w1?MAED:JUNG);let b=pick(w2?MAED:JUNG);while(b===a)b=pick(w2?MAED:JUNG);
    x.an=(w1?'Liebe ':'Lieber ')+a+',';x.name=(w2?'Deine ':'Dein ')+b;x.bescheid='Sag mir bitte bis Mittwoch Bescheid.';x.wer=b;}
  else{x.an=pick(o.an);x.name='Eure Klasse 2b';x.bescheid='Bitte sagt uns bis Montag Bescheid.';x.wer='Klasse 2b';}
  x.gruss='Viele Grüße';return x;};
/* Karte: ohne = Teil weglassen, mark = Teil hervorheben, fehl = Teil gelb (fehlte) */
const karte=(x,{ohne=[],mark=[],fehl=[],klein=false,mitB=false}={})=>{const T=['was','wann','wo','mit'].concat(mitB?['bescheid']:[]).filter(k=>x[k]&&!ohne.includes(k));
  const hat=!ohne.includes('an');const MK={was:WF.was.c,wann:WF.wann.c,wo:WF.wo.c,name:WF.wer.c};
  const hl=(k,t)=>fehl.includes(k)?`<mark class="fehl">${t}</mark>`:mark.includes(k)?`<mark${MK[k]?` style="--mk:${MK[k]}"`:''}>${t}</mark>`:t;
  const body=T.map((k,i)=>hl(k,i===0&&hat?klein1(x[k]):x[k])).join('<br>');
  return `<div class="einl${klein?' klein':''}"><span class="deko">${x.emo}</span>${hat?`<p class="an">${hl('an',x.an)}</p>`:''}<p>${body}</p>${ohne.includes('gruss')?'':`<p class="gr">${hl('gruss',x.gruss)}</p>`}${ohne.includes('name')?'':`<p class="nm">${hl('name',x.name)}</p>`}</div>`;};
const wfOpts=ks=>ks.map(k=>({k,n:WF[k].n,emo:WF[k].emo}));
const ohneFuer={was:['was'],wann:['wann'],wo:['wo'],wer:['name']};

/* Druckvorlagen */
const DRUCK_PLAN={name:'Schreibplan',html:`<div class="dblatt"><h2>✉️ Mein Schreibplan: Eine Einladung</h2><div class="dkopf"><span>Name:</span><span>Datum:</span></div>
 ${[['🎉','Was?','Wozu lade ich ein? Was wird gefeiert?'],['👋','Wen lade ich ein?','Anrede: Liebe … , Lieber … , Liebe Eltern …'],['📅','Wann?','Tag, Datum und Uhrzeit'],['📍','Wo?','Ort oder Adresse'],['🎒','Was soll man mitbringen?','nur wenn nötig'],['☎️','Bis wann Bescheid sagen?','zum Beispiel: bis Mittwoch'],['✍️','Wer lädt ein?','Gruß und Name: Viele Grüße, Dein … / Deine …']].map(([e,b,s])=>`<div class="dzeile"><span class="dsym">${e}</span><div><b>${b}</b><small>${s}</small><div class="dlin"></div></div></div>`).join('')}
 <div class="dbox"><b>Satzanfänge:</b> Ich lade dich zu … ein. · Wir laden euch zu … ein. · Wir feiern am … um … Uhr. · Die Feier ist … · Bitte bring … mit. · Sag mir bitte bis … Bescheid. · Ich freue mich auf dich!</div></div>`};
const CHECK=['Anrede: Liebe … , / Lieber … , mit Komma','Was wird gefeiert?','Wann? Tag, Datum, Uhrzeit','Wo ist das Fest?','Was soll man mitbringen? (wenn nötig)','Bis wann soll man Bescheid sagen?','Gruß und Name','Satzanfänge und Nomen groß','Punkt oder Ausrufezeichen am Satzende','Gut lesbar geschrieben'];
const checkTab=()=>`<table class="dcheck"><tr><th>Ist alles drin?</th><th class="k">Ich</th><th class="k">Partner</th></tr>${CHECK.map((c,i)=>`<tr><td>${i+1}. ${c}</td><td class="k">☐</td><td class="k">☐</td></tr>`).join('')}</table><div class="dbox" style="margin-top:2mm;padding:1.5mm 5mm">Mein Tipp für dich: <div class="dlin" style="height:7mm"></div></div>`;
const DRUCK_CHECK={name:'Checkliste',html:`<div class="dblatt"><h2>✅ Checkliste: Meine Einladung</h2><div class="dkopf"><span>Name:</span><span>Partnerkind:</span></div>${checkTab()}<div class="dschnitt"></div><h2 style="font-size:18pt">✅ Checkliste: Meine Einladung</h2><div class="dkopf"><span>Name:</span><span>Partnerkind:</span></div>${checkTab()}</div>`};

/* Texte, die keine Einladung sind */
const ANDERE=[{t:'Einkaufszettel',h:'<div class="einl klein"><span class="deko">🛒</span><p>Milch<br>Brot<br>6 Eier<br>Äpfel</p></div>'},
 {t:'Urlaubskarte',h:'<div class="einl klein"><span class="deko">🏖️</span><p class="an">Liebe Oma,</p><p>hier am Meer ist es schön. Wir baden jeden Tag.</p><p class="gr">Viele Grüße</p><p class="nm">Deine Lea</p></div>'},
 {t:'Glückwunschkarte',h:'<div class="einl klein"><span class="deko">🎁</span><p class="an">Lieber Tom,</p><p>alles Gute zum Geburtstag! Ich wünsche dir viel Spaß.</p><p class="nm">Dein Paul</p></div>'},
 {t:'Wunschzettel',h:'<div class="einl klein"><span class="deko">⭐</span><p>Ich wünsche mir ein Fahrrad und ein Buch über Dinos.</p><p class="nm">Emil</p></div>'},
 {t:'Rezept',h:'<div class="einl klein"><span class="deko">🥞</span><p>Für die Pfannkuchen brauchst du Mehl, Milch, Eier und eine Prise Salz.</p></div>'}];

const ETH=[
/* ===== 1 Wozu? ===== */
{t:'Wozu eine Einladung?',kurz:'Stunde 1',c:EC[0],sym:symTxt('✉️',70,26),
 ziel:['Ich weiß, wozu man eine Einladung schreibt.','Ich erkenne eine Einladung.'],
 impuls:{q:'Was ist das für ein Text?',fig:(()=>karte(inst(ANL[0]),{klein:true}))(),sub:'Wer schreibt? An wen? Wozu?'},
 info:[`<div class="prompt">Mit einer Einladung sagst du: Komm zu unserem Fest!</div>${karte(inst(ANL[0]),{klein:true})}<div class="sub" style="margin:0">Die Gäste sollen alles wissen, was sie brauchen.</div>`,
  `<div class="prompt">Zu vielen Festen kann man einladen</div><div class="vbsp" style="font-size:44px;flex-wrap:wrap;gap:18px 44px;justify-content:center;max-width:1300px">${ANL.map(a=>`<div><span class="emo" style="font-size:56px">${a.emo}</span> ${a.n}</div>`).join('')}</div>`,
  {mehr:true,html:`<div class="prompt">Einladungen gibt es auf Papier, als Karte, als Brief – oder als Nachricht.</div><div class="sub">Wichtig ist immer: Die Gäste müssen wissen, was, wann und wo.</div>`}],
 mit:[{q:'Wir lesen eine Einladung.',fig:(()=>karte(inst(ANL[5]),{klein:true}))(),steps:['Wer wird eingeladen? – Das steht ganz oben: die Anrede.','Wozu wird eingeladen? – Zum Klassenfest.','Wer lädt ein? – Das steht ganz unten: die Klasse 2b.']}],
 ex:[
  {b:'Einladung oder nicht?',type:'choose',n:8,gen:m=>shuffle([...take(ANL,4).map(o=>({ist:1,h:karte(inst(o),{klein:true}),t:'Einladung'})),...take(ANDERE,4).map(a=>({ist:0,h:a.h,t:a.t}))]).map(x=>({type:'choose',q:'Ist das eine Einladung?',fig:x.h,opts:['Ja','Nein'],ok:x.ist?0:1,lob:x.ist?'Richtig – hier wird zu einem Fest eingeladen.':`Richtig – das ist ein ${x.t}.`,tipp:'Lädt hier jemand zu einem Fest ein?'}))},
  {b:'Lies genau!',type:'choose',n:6,gen:m=>take(ANL,6).map(o=>{const x=inst(o),f=pick(['was','wann','wo']);const wert=a=>f==='was'?a.n:f==='wann'?a.wannK.split(',')[0]:a.woK;const andere=take(ANL.filter(a=>a!==o&&wert(a)!==wert(o)),2);const opts=shuffle([wert(o),...andere.map(wert)]);
    return {type:'choose',q:f==='wann'?'An welchem Tag ist das Fest?':WF[f].lang,fig:karte(x,{klein:true}),opts,ok:opts.indexOf(wert(o)),lob:`Richtig: ${wert(o)}.`,tipp:'Lies die Einladung noch einmal genau.'};})},
  {b:'Erzählt euch',type:'sprechen',icon:'mit',gen:m=>[{type:'sprechen',fig:EMO('💌',150),frage:'Hast du schon einmal eine Einladung bekommen? Zu welchem Fest?',satz:'Ich war schon einmal eingeladen zu',beispiel:'einem Geburtstag. Das war bei meinem Freund zu Hause.'}]}]},

/* ===== 2 W-Fragen ===== */
{t:'Die W-Fragen',kurz:'Stunde 2',c:EC[1],sym:symTxt('W?',70,24),
 ziel:['Ich kenne die W-Fragen: Was? Wann? Wo? Wer?','Ich finde die Antworten in einer Einladung.'],zielMehr:['Ich weiß: Manchmal steht auch drin, was man mitbringt und bis wann man Bescheid sagt.'],
 impuls:{q:'Was müssen die Gäste wissen?',fig:`<div class="zfig" style="gap:30px;align-items:center">${['was','wann','wo','wer'].map(k=>`<div style="text-align:center"><span class="emo" style="font-size:90px">${WF[k].emo}</span><div style="font-size:40px;font-weight:700;color:${WF[k].c}">${WF[k].n}</div></div>`).join('')}</div>`,sub:'Stellt euch vor, ihr seid eingeladen. Was wollt ihr wissen?'},
 info:[`<div class="prompt">Die W-Fragen</div><div class="tbl vtab" style="flex-wrap:nowrap">${['was','wann','wo','wer'].map(k=>`<div style="--k:${WF[k].c};min-width:0;flex:1"><h3><span class="emo">${WF[k].emo}</span> ${WF[k].n}</h3><p class="bsp" style="display:block;font-size:28px">${{was:'Geburtstag, Klassenfest, Picknick …',wann:'Tag, Datum, Uhrzeit',wo:'Adresse oder Ort',wer:'Gruß und Name ganz unten'}[k]}</p></div>`).join('')}</div>`,
  (()=>{const x=inst(ANL[0]);return `<div class="prompt">Hier stehen die Antworten</div><div style="display:flex;gap:26px;align-items:center">${karte(x,{klein:true,mark:['was','wann','wo','name']})}<div style="display:flex;flex-direction:column;gap:12px;font-size:30px;font-weight:700">${['was','wann','wo','wer'].map(k=>`<div style="color:${WF[k].c}">${WF[k].emo} ${WF[k].n}</div>`).join('')}</div></div>`;})(),
  {mehr:true,html:`<div class="prompt">Noch zwei wichtige Fragen</div><div class="tbl vtab"><div style="--k:#7b4fc4"><h3>🎒 Was mitbringen?</h3><p class="bsp">Bitte bring deinen Schlafsack mit.</p></div><div style="--k:#56657a"><h3>☎️ Bis wann Bescheid sagen?</h3><p class="bsp">Sag mir bitte bis Mittwoch Bescheid.</p></div></div>`}],
 mit:[{q:'Wir suchen die W-Fragen.',fig:(()=>karte(inst(ANL[1]),{klein:true}))(),steps:['Was? – eine Übernachtungsparty.','Wann? – am Freitag, den 22. Mai, um 17 Uhr.','Wo? – in der Lindenstraße 12.','Wer lädt ein? – Das steht unten beim Gruß.']}],
 ex:[
  {b:'Welche W-Frage?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>{const I=[['am Samstag','wann'],['um 15 Uhr','wann'],['am 14. März','wann'],['von 15 bis 18 Uhr','wann'],['im Garten','wo'],['auf dem Schulhof','wo'],['in der Turnhalle','wo'],['im Birkenweg 3','wo'],['mein Geburtstag','was'],['ein Picknick','was'],['unser Klassenfest','was'],['eine Faschingsparty','was'],['Deine Mia','wer'],['Dein Ben','wer'],['Eure Klasse 2b','wer']];
    return [{q:'Auf welche W-Frage passt das?',cats:['was','wann','wo','wer'].map(k=>({k,n:WF[k].emo+' '+WF[k].n,c:WF[k].c})),items:take(I,10).map(([t,k])=>({t,k,h:'Frag dich: Ist das eine Zeit, ein Ort, ein Fest oder ein Name?'}))}];}},
  {b:'Wann? Wo? Antippen',type:'tap',icon:'tap',n:6,gen:m=>take([
    ['wann','Wir feiern am Samstag um 15 Uhr.','am Samstag um 15 Uhr'],['wann','Das Fest ist am Freitag, den 3. Juli.','am Freitag, den 3. Juli'],['wann','Die Party beginnt um 17 Uhr.','um 17 Uhr'],
    ['wo','Wir feiern auf dem Schulhof.','auf dem Schulhof'],['wo','Die Party ist bei mir zu Hause.','bei mir zu Hause'],['wo','Wir treffen uns vor der Schule.','vor der Schule'],
    ['wann','Am Sonntag gehen wir zum Picknick.','Am Sonntag'],['wo','Wir spielen in der Turnhalle.','in der Turnhalle']],6).map(([k,satz,ziel])=>{
    const ws=satz.slice(0,-1).split(' '),zw=ziel.split(' ');let st=-1;for(let i=0;i<=ws.length-zw.length;i++)if(zw.every((w,j)=>ws[i+j].replace(/,$/,'')===w.replace(/,$/,''))){st=i;break;}
    const toks=ws.map((w,i)=>({w:w.replace(/,$/,''),k:/,$/.test(w)?',':'',hit:i>=st&&i<st+zw.length}));
    return {type:'tap',q:`Tippe die Wörter an, die sagen: <b style="color:${WF[k].c}">${WF[k].emo} ${WF[k].n}</b>`,toks,end:'.',farbe:WF[k].c,lob:`Richtig: ${ziel}.`};})},
  {b:'Welche Frage passt?',type:'choose',n:6,gen:m=>take([['Wo ist die Party?','bei mir zu Hause'],['Wann ist die Party?','um 15 Uhr'],['Was wird gefeiert?','ein Geburtstag'],['Wer lädt ein?','Deine Mia'],['Wann ist das Fest?','am Freitag'],['Wo ist das Fest?','im Stadtpark'],['Was wird gefeiert?','ein Laternenumzug'],['Wo ist das Fest?','in der Turnhalle']],6).map(([f,a])=>{const o=shuffle(['Was wird gefeiert?','Wann ist das Fest?','Wo ist das Fest?','Wer lädt ein?']);const r=f.replace('die Party','das Fest');
    return {type:'choose',q:'Zu welcher Frage passt die Antwort?',fig:`<div class="einl klein" style="width:auto;text-align:center"><p style="font-size:46px;font-weight:700">${a}</p></div>`,opts:o,ok:o.indexOf(r),lob:`Richtig: ${r} – ${a}.`,tipp:'Ist das eine Zeit, ein Ort, ein Fest oder ein Name?'};})}]},

/* ===== 3 Fehlt da was? ===== */
{t:'Fehlt da was?',kurz:'Stunde 3',c:EC[2],sym:sym('merk',70).replace(/<path[^>]*\/>/,'<text x="30" y="40" text-anchor="middle" font-size="28" font-weight="700" fill="#1f2328">?</text>'),
 ziel:['Ich prüfe: Stehen alle W-Fragen in der Einladung?','Ich finde heraus, was fehlt.'],
 impuls:{q:'Kann Ben zur Party kommen?',fig:(()=>{const x=inst(ANL[0]);x.an='Lieber Ben,';return karte(x,{klein:true,ohne:['wann']});})(),sub:'Was weiß Ben – und was weiß er nicht?'},
 info:[(()=>{const x=inst(ANL[0]);x.an='Lieber Ben,';return `<div class="prompt">Hier fehlt etwas Wichtiges!</div><div style="display:flex;gap:30px;align-items:center">${karte(x,{klein:true,ohne:['wann']})}<div style="font-size:34px;font-weight:700;color:${WF.wann.c};max-width:320px">${WF.wann.emo} Wann?<br><span style="font-weight:400;font-size:28px;color:var(--ink)">Ben weiß nicht, wann er kommen soll.</span></div></div>`;})(),
  (()=>{const x=inst(ANL[0]);x.an='Lieber Ben,';return `<div class="prompt">So ist es richtig</div>${karte(x,{klein:true,fehl:['wann']})}`;})(),
  merkBox('Lies deine Einladung wie ein Gast: Weiß ich, was, wann und wo? Weiß ich, wer mich einlädt?')],
 ex:[
  {b:'Was fehlt?',type:'choose',n:8,gen:m=>take(ANL,8).map(o=>{const f=pick(['was','wann','wo','wer']),x=inst(o),opts=wfOpts(['was','wann','wo','wer']).map(q=>q.emo+' '+q.n);
    return {type:'choose',q:'Was fehlt in der Einladung?',fig:karte(x,{klein:true,ohne:ohneFuer[f]}),opts,ok:['was','wann','wo','wer'].indexOf(f),lob:`Richtig: ${WF[f].lang} – das fehlt.`,tipp:'Frag dich: Was? Wann? Wo? Wer lädt ein?'};})},
  {b:'Einladungs-Detektive',type:'teamquiz',icon:'stern',game:true,gen:m=>{const s={titel:'🔎 Einladungs-Detektive',text:'Jedes Team ist abwechselnd dran: Was fehlt in der Einladung?',opts:wfOpts(['was','wann','wo','wer'])};
    s.neu=()=>{s.items=shuffle([...ANL,...ANL]).slice(0,10).map(o=>{const f=pick(['was','wann','wo','wer']),x=inst(o);
      return {fig:karte(x,{klein:true,ohne:ohneFuer[f]}),loes:karte(x,{klein:true,fehl:ohneFuer[f]}),ok:f,why:`Es fehlte: <b>${WF[f].lang}</b>`};});};s.neu();return [s];}}]},

/* ===== 4 Anrede und Gruß ===== */
{t:'Anrede und Gruß',kurz:'Stunde 4',c:EC[3],sym:symTxt('Liebe',70,15),
 ziel:['Ich beginne mit einer Anrede: Liebe … oder Lieber …','Ich schließe mit einem Gruß und meinem Namen.'],zielMehr:['Ich weiß: Nach dem Komma schreibe ich klein weiter.'],
 impuls:{q:'Wie beginnt eine Einladung – und wie hört sie auf?',fig:(()=>karte(inst(ANL[2]),{klein:true,mark:['an','gruss','name']}))(),sub:'Was steht ganz oben, was ganz unten?'},
 info:[kasten(EC[3],symTxt('Liebe',92,15),'Anrede','Oben: die Anrede mit Komma',`<div class="tbl vtab"><div style="--k:#c2407e"><h3>Liebe …,</h3><p class="bsp">Liebe Mia,<br>Liebe Oma,<br>Liebe Eltern,</p></div><div style="--k:#2563a8"><h3>Lieber …,</h3><p class="bsp">Lieber Ben,<br>Lieber Opa,<br>Lieber Herr Klein,</p></div></div>`),
  kasten(EC[3],symTxt('✍️',92,26),'Gruß','Unten: Gruß und Name',`<div class="tbl vtab"><div style="--k:#c2407e"><h3>ein Mädchen</h3><p class="bsp">Viele Grüße<br>Deine Lea</p></div><div style="--k:#2563a8"><h3>ein Junge</h3><p class="bsp">Viele Grüße<br>Dein Tom</p></div><div style="--k:#2f8a5f"><h3>viele Kinder</h3><p class="bsp">Viele Grüße<br>Eure Klasse 2b</p></div></div>`),
  `<div class="prompt">Nach dem Komma geht es klein weiter.</div><div class="einl" style="font-size:44px"><p class="an">Liebe Mia<mark>,</mark></p><p><mark>i</mark>ch lade dich zu meinem Geburtstag ein.</p></div><div class="sub" style="margin:0">Nur Nomen schreibst du auch hier groß.</div>`],
 mit:[{q:'Wie beginnt die Einladung an Opa?',fig:`<div class="einl" style="width:auto;font-size:44px"><p class="an">______ Opa,</p></div>`,steps:['Opa ist ein Mann.','Also: Lieber Opa,','Das Komma nicht vergessen!']}],
 ex:[
  {b:'Liebe oder Lieber?',type:'choose',n:8,gen:m=>take([['Mia','Liebe'],['Ben','Lieber'],['Oma','Liebe'],['Opa','Lieber'],['Eltern','Liebe'],['Frau Schmidt','Liebe'],['Herr Krause','Lieber'],['Kinder der Klasse 1a','Liebe'],['Tante Eva','Liebe'],['Onkel Max','Lieber'],['Emil','Lieber'],['Hanna','Liebe']],8).map(([n,r])=>{const o=['Liebe','Lieber'];
    return {type:'choose',q:'Liebe oder Lieber?',fig:`<div class="einl" style="width:auto;font-size:52px"><p class="an">${gap('_',52).replace(/<\/?div[^>]*>/g,'')} ${n},</p></div>`,opts:o,ok:o.indexOf(r),lob:`Richtig: ${r} ${n},`,tipp:'Ist das ein Junge oder ein Mann? Dann: Lieber.'};})},
  {b:'Dein oder Deine?',type:'choose',n:6,gen:m=>take([['Lea','Deine'],['Tom','Dein'],['Sophie','Deine'],['Paul','Dein'],['Jonas','Dein'],['Ella','Deine'],['Finn','Dein'],['Emma','Deine']],6).map(([n,r])=>{const o=['Dein','Deine'];
    return {type:'choose',q:'Wie unterschreibt das Kind?',fig:`<div class="einl" style="width:auto;font-size:50px"><p class="gr">Viele Grüße</p><p class="nm">${gap('_',50).replace(/<\/?div[^>]*>/g,'')} ${n}</p></div>`,opts:o,ok:o.indexOf(r),lob:`Richtig: ${r} ${n}`,tipp:'Ein Mädchen schreibt: Deine … – ein Junge: Dein …'};})},
  {b:'Was kommt wohin?',type:'reihe',icon:'sort',txt:'Reihenfolge legen',gen:m=>take(ANL.filter(a=>a.du),3).map(o=>{const x=inst(o);return {type:'reihe',q:'Lege die Teile der Einladung in die richtige Reihenfolge.',cards:[x.an,klein1(x.was),x.gruss,x.name],lob:'Richtig: Anrede – Text – Gruß – Name.'};})},
  {b:'Komma oder Punkt?',type:'choose',n:4,mehr:true,gen:m=>take([['Liebe Mia','ich lade dich zu meinem Geburtstag ein.'],['Lieber Opa','wir laden dich zu unserem Theaterstück ein.'],['Liebe Eltern','wir laden euch zu unserem Klassenfest ein.'],['Lieber Ben','ich lade dich zu meiner Party ein.']],4).map(([a,b])=>{const o=[',','.','!'];
    return {type:'choose',q:'Welches Zeichen gehört hinter die Anrede?',fig:`<div class="einl" style="width:auto;font-size:44px"><p class="an">${a}${gap('_',44).replace(/<\/?div[^>]*>/g,'')}</p><p>${b}</p></div>`,opts:o,ok:0,lob:'Richtig: ein Komma – und danach klein weiter.',tipp:'Nach der Anrede steht ein Komma.'};})}]},

/* ===== 5 Schreibplan ===== */
{t:'Mein Schreibplan',kurz:'Stunde 5',c:EC[4],sym:symTxt('Plan',70,17),
 ziel:['Ich plane meine Einladung mit dem Schreibplan.','Ich nutze den Wortspeicher und die Satzanfänge.'],
 impuls:{q:'Zu welchem Fest möchtest du einladen?',fig:`<div class="vbsp" style="font-size:40px;flex-wrap:wrap;gap:14px 36px;justify-content:center;max-width:1100px">${ANL.map(a=>`<div><span class="emo" style="font-size:52px">${a.emo}</span> ${a.n}</div>`).join('')}</div>`,sub:'Oder ein ganz anderes Fest?'},
 info:[`<div class="prompt">So schreibst du deine Einladung</div>${sowie(['Such dir ein Fest aus.','Fülle den Schreibplan aus: Stichwörter reichen.','Schreibe die Einladung: Anrede – Text – Gruß – Name.','Lies sie wie ein Gast: Fehlt etwas?'])}`,
  `<div class="prompt">Ein Schreibplan – mit Stichwörtern</div><div class="tbl vtab" style="flex-wrap:wrap;max-width:1350px">${[['🎉','Was?','Spielenachmittag'],['👋','Wen?','Lieber Finn'],['📅','Wann?','Mittwoch, 4. Februar, 15 Uhr'],['📍','Wo?','bei mir, Birkenweg 3'],['🎒','Mitbringen?','Lieblingsspiel'],['✍️','Wer?','Deine Hanna']].map(([e,a,b],i)=>`<div style="--k:${EC[i%6]};min-width:380px;padding:10px 20px"><h3 style="font-size:32px">${e} ${a}</h3><p class="bsp" style="font-size:30px">${b}</p></div>`).join('')}</div>`,
  `<div class="prompt">Satzanfänge</div><div class="sowie" style="font-size:38px;line-height:1.55;list-style:none;text-align:left">Ich lade dich zu … ein.<br>Wir laden euch zu … ein.<br>Wir feiern am … um … Uhr.<br>Die Feier ist …<br>Bitte bring … mit.<br>Sag mir bitte bis … Bescheid.<br>Ich freue mich auf dich!</div>`],
 woerter:[{bild:'✉️',a:'die',w:'Einladung'},{bild:'🎂',a:'der',w:'Geburtstag'},{bild:'🎉',a:'das',w:'Fest'},{bild:'🥳',a:'die',w:'Feier'},{bild:'🎈',a:'die',w:'Party'},{bild:'🎁',a:'das',w:'Geschenk'},
  {bild:'🍰',a:'der',w:'Kuchen'},{bild:'🕒',a:'die',w:'Uhr'},{bild:'📅',a:'das',w:'Datum'},{bild:'🏠',a:'die',w:'Adresse'},{bild:'🌳',a:'der',w:'Garten'},{bild:'🏫',a:'die',w:'Schule'},
  {bild:'🛌',a:'der',w:'Schlafsack'},{bild:'🎲',a:'das',w:'Spiel'},{bild:'🙋',a:'',w:'einladen'},{bild:'🥳',a:'',w:'feiern'},{bild:'😊',a:'',w:'sich freuen'},{bild:'🎒',a:'',w:'mitbringen'}],
 druck:[DRUCK_PLAN],
 ex:[
  {b:'Plant zu zweit',type:'sprechen',icon:'mit',gen:m=>[{type:'sprechen',fig:EMO('🗓️',150),frage:'Erzähle deinem Partnerkind: Zu welchem Fest lädst du ein? Wann und wo ist es?',satz:'Ich lade dich zu',beispiel:'meinem Spielenachmittag ein. Er ist am Mittwoch um 15 Uhr bei mir zu Hause.'}]},
  {b:'Welcher Satz passt?',type:'choose',n:6,gen:m=>take(ANL,6).map(o=>{const r=o.was,f=take(['Gestern war ich im Zoo.','Mein Hund heißt Bello.','Ich mag keine Bananen.','Im Winter schneit es oft.','Mein Bruder ist sieben Jahre alt.'],2);const opts=shuffle([r,...f]);
    return {type:'choose',q:'Welcher Satz passt in eine Einladung?',fig:EMO(o.emo,110),opts,ok:opts.indexOf(r),lob:'Richtig – dieser Satz lädt ein.',tipp:'Welcher Satz sagt: Komm zu meinem Fest?'};})},
  {b:'Satzanfang und Ende',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>[{q:'Welches Ende passt zum Satzanfang?',karten:[{t:'zu meiner Party ein.',k:'a'},{t:'um 15 Uhr.',k:'b'},{t:'deinen Schlafsack mit.',k:'c'},{t:'auf dich!',k:'d'}],ziele:[{k:'a',txt:'Ich lade dich …'},{k:'b',txt:'Wir feiern …'},{k:'c',txt:'Bitte bring …'},{k:'d',txt:'Ich freue mich …'}],lob:'Richtig – alle Sätze passen!'}]}]},

/* ===== 6 Überarbeiten ===== */
{t:'Überarbeiten',kurz:'Stunde 6',c:EC[5],sym:symTxt('✓',70,34),
 ziel:['Ich prüfe meine Einladung mit der Checkliste.','Ich verbessere meine Einladung mit meinem Partnerkind.'],
 impuls:{q:'Ist diese Einladung fertig?',fig:(()=>{const x=inst(ANL[4]);x.was=x.was.replace('Ich lade','ich lade');x.wann='Es ist am sonntag um 12 Uhr.';return karte(x,{klein:true,ohne:['wo']});})(),sub:'Was würdest du verbessern?'},
 info:[`<div class="prompt">Die Checkliste</div><div class="sowie" style="font-size:34px;line-height:1.42;text-align:left;max-width:1200px">${CHECK.map(c=>`☐ ${c}`).join('<br>')}</div>`,
  `<div class="prompt">Schreibkonferenz zu zweit</div>${sowie(['Lies deine Einladung vor.','Dein Partnerkind hört zu und hakt auf der Checkliste ab.','Dein Partnerkind gibt dir einen Tipp.','Du verbesserst deine Einladung.'])}`],
 druck:[DRUCK_CHECK],
 ex:[
  {b:'Was fehlt noch?',type:'choose',n:6,gen:m=>take(ANL,6).map(o=>{const x=inst(o);const K=[['an','die Anrede',['an']],['wann','die Uhrzeit',['wann']],['wo','der Ort',['wo']],['name','der Name',['name']],['gruss','der Gruß',['gruss']]];const [k,n,ohne]=pick(K);const opts=shuffle(K.map(z=>z[1])).slice(0,4);if(!opts.includes(n))opts[0]=n;
    return {type:'choose',q:'Prüfe mit der Checkliste: Was fehlt?',fig:karte(x,{klein:true,ohne}),opts,ok:opts.indexOf(n),lob:`Richtig: Es fehlt ${n}.`,tipp:'Geh die Checkliste von oben nach unten durch.'};})},
  {b:'Fehler finden',type:'tap',icon:'tap',n:6,gen:m=>take([['Ich lade dich zu meinem geburtstag ein.',['geburtstag']],['wir feiern am Samstag.',['wir']],['Die party ist bei mir zu Hause.',['party']],['Bitte bring deinen schlafsack mit.',['schlafsack']],['wir treffen uns vor der schule.',['wir','schule']],['Ich freue mich auf das fest.',['fest']],['Es gibt kuchen und Saft.',['kuchen']],['Das Fest ist am freitag.',['freitag']]],6).map(([satz,fehl])=>{
    const ws=satz.slice(0,-1).split(' ');return {type:'tap',q:'Tippe die Wörter an, die man groß schreiben muss.',toks:ws.map(w=>({w,k:'',hit:fehl.includes(w)})),end:'.',farbe:EC[5],lob:'Richtig: '+ws.map(w=>fehl.includes(w)?w[0].toUpperCase()+w.slice(1):w).join(' ')+'.'};})}]},

/* ===== 7 Zusatz: Zusage und Absage ===== */
{t:'Zusage und Absage',kurz:'Auf eine Einladung antworten',c:EC[6],sym:symTxt('👍',70,30),zusatz:true,
 ziel:['Ich antworte höflich auf eine Einladung.','Ich sage zu oder ich sage ab.'],
 impuls:{q:'Ben ist eingeladen. Was kann er antworten?',fig:(()=>{const x=inst(ANL[0]);x.an='Lieber Ben,';return karte(x,{klein:true});})(),sub:'Was schreibt man, wenn man kommt – und wenn nicht?'},
 info:[`<div class="prompt">Zusage oder Absage</div><div style="display:flex;gap:30px">${['<p class="an">Liebe Mia,</p><p>danke für die Einladung! Ich komme gern.</p><p class="gr">Viele Grüße</p><p class="nm">Dein Ben</p>','<p class="an">Liebe Mia,</p><p>danke für die Einladung! Leider kann ich nicht kommen, weil ich bei meiner Oma bin. Viel Spaß!</p><p class="gr">Viele Grüße</p><p class="nm">Dein Ben</p>'].map((h,i)=>`<div style="flex:1;text-align:center"><div style="font-size:36px;font-weight:700;margin-bottom:10px">${i?'👎 Absage':'👍 Zusage'}</div><div class="einl klein">${h}</div></div>`).join('')}</div>`,
  merkBox('Bedanke dich für die Einladung. Wenn du nicht kommen kannst, sag freundlich, warum.')],
 ex:[
  {b:'Zusage oder Absage?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Kommt das Kind – oder nicht?',cats:[{k:'z',n:'👍 Zusage',c:'#2f8a5f'},{k:'a',n:'👎 Absage',c:'#c2407e'}],items:shuffle([['Ich komme gern!','z'],['Ich freue mich schon.','z'],['Klar, ich bin dabei!','z'],['Ich bringe einen Kuchen mit.','z'],['Leider kann ich nicht kommen.','a'],['Da bin ich leider nicht da.','a'],['Schade, ich habe schon etwas vor.','a'],['Ich bin an dem Tag im Urlaub.','a']]).map(([t,k])=>({t,k,h:'Kommt das Kind zum Fest?'}))}]},
  {b:'Was ist höflich?',type:'choose',n:4,gen:m=>shuffle([['Keine Lust.','Danke für die Einladung! Leider kann ich nicht kommen.'],['Mal sehen.','Danke! Ich komme gern.'],['Ich komme vielleicht, wenn ich Zeit habe.','Vielen Dank! Ich bin dabei.'],['Da kann ich nicht. Tschüss.','Schade, da bin ich nicht da. Viel Spaß!']]).map(([f,r])=>{const o=shuffle([f,r]);
    return {type:'choose',q:'Welche Antwort ist höflich?',fig:EMO('💌',110),opts:o,ok:o.indexOf(r),lob:'Richtig – so freut sich das Geburtstagskind.',tipp:'Welche Antwort bedankt sich und ist freundlich?'};})}]}
];

const PR={titel:'Eine Einladung schreiben',untertitel:'Deutsch · Klasse 2',farbe:'#c2407e',key:'einladung',wahl:[],wahlText:'Stunden:',
 mehrHinweis:'„Mehr wissen“ zeigt Zusatzseiten. Die Beispiele kommen jedes Mal neu – mit verschiedenen Festen.',themen:ETH};
