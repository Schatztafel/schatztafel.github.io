/* ===== Satzarten – Inhalte ===== */
const FARBE={A:'#2f6fd0',F:'#c77a00',X:'#d23c5a',B:'#8a46c4'};
const TYP={A:{n:'Aussagesatz',z:'.',c:FARBE.A},F:{n:'Fragesatz',z:'?',c:FARBE.F},X:{n:'Ausrufesatz',z:'!',c:FARBE.X},B:{n:'Aufforderungssatz',z:'!',c:FARBE.B}};
/* Satzbank: :V Verb, :W Fragewort */
const SB={
 A:['Der Hund spielt:V im Garten.','Mia malt:V ein Bild.','Wir gehen:V heute in den Zoo.','Die Katze schläft:V auf dem Sofa.','Ben isst:V einen Apfel.','Oma backt:V einen Kuchen.',
    'Die Kinder spielen:V Fußball.','Paul liest:V ein Buch.','Der Vogel singt:V ein Lied.','Lina hat:V einen neuen Ranzen.','Die Sonne scheint:V hell.','Im Winter fällt:V Schnee.',
    'Tom fährt:V mit dem Rad.','Ich trinke:V gern Kakao.','Mein Bruder baut:V einen Turm.','Heute regnet:V es.'],
 F:['Wo:W wohnst:V du?','Wie:W heißt:V dein Hund?','Wann:W beginnt:V die Pause?','Was:W isst:V du gern?','Wer:W hat:V meinen Stift?','Warum:W weint:V das Baby?','Wohin:W fährt:V der Bus?','Wie:W alt bist:V du?',
    'Spielst:V du mit mir?','Hast:V du einen Hund?','Kommt:V Lea heute mit?','Regnet:V es draußen?','Magst:V du Eis?','Ist:V das dein Buch?','Gehen:V wir in den Park?','Bist:V du müde?'],
 X:['Das ist:V aber toll!','Au, das tut:V weh!','Hurra, wir haben:V Ferien!','Igitt, eine Spinne!','Oh, das ist:V kalt!','Juhu, es schneit:V!','So ein schöner Tag!','Wow, der Turm ist:V hoch!',
    'Toll, du hast:V gewonnen!','Au weia, das war:V knapp!','Oh nein, mein Eis!','Super, das klappt:V!'],
 B:['Mach:V bitte die Tür zu!','Komm:V schnell her!','Hör:V gut zu!','Räum:V deinen Platz auf!','Gib:V mir bitte den Kleber!','Lies:V den Satz vor!','Pass:V gut auf!','Wasch:V dir die Hände!',
    'Sei:V bitte leise!','Hilf:V mir bitte!','Hol:V den Ball!','Setz:V dich hin!']
};
const WARUM={A:'Der Satz erzählt etwas: Punkt.',F:'Der Satz fragt etwas: Fragezeichen.',X:'Der Satz ruft ein Gefühl aus: Ausrufezeichen.',B:'Der Satz fordert jemanden auf: Ausrufezeichen.'};
const allSaetze=typen=>typen.flatMap(t=>SB[t].map(s=>({s,t})));
const toks=(s,f)=>{const p=parse(s);return {toks:p.words.map(w=>({w:w.w,k:w.k,hit:f(w)})),end:p.end};};
const satzHtml=s=>esc(plain(s)).replace(/([.?!])$/,'<span class="pz">$1</span>');
const FIG={
 kind:'<div class="fig"><span class="emo">🧒</span></div>'
};
/* Bild-Spiel: Szenen */
const BILDER=[
 {bg:'wiese',e:[['☀️',85,14,110],['🌳',16,40,220],['🐕',48,72,170],['⚽',72,82,90]],
  s:{A:['Der Hund spielt mit dem Ball.','Die Sonne scheint.'],F:['Wem gehört der Ball?','Spielt der Hund gern?'],X:['Oh, ist der Hund schnell!','Toll, was für ein Schuss!'],B:['Bring den Ball zurück!','Spiel mit dem Hund!']}},
 {bg:'drinnen',e:[['🎈',16,22,120],['🎈',84,18,110],['🎂',50,50,200],['🎁',20,80,110],['👧',80,72,150]],
  s:{A:['Lea hat heute Geburtstag.','Auf dem Tisch steht eine Torte.'],F:['Wie alt wird Lea?','Was ist in dem Geschenk?'],X:['Hurra, eine Torte!','So viele Geschenke!'],B:['Puste die Kerzen aus!','Mach das Geschenk auf!']}},
 {bg:'regen',e:[['🌧️',30,14,120],['🌧️',72,12,110],['🧒',50,62,180],['☂️',50,30,140],['💧',22,82,60],['💧',80,86,70]],
  s:{A:['Es regnet stark.','Das Kind hat einen Schirm.'],F:['Wird das Kind nass?','Wo ist die Sonne?'],X:['Igitt, ist das nass!','Oh, eine große Pfütze!'],B:['Nimm den Schirm mit!','Spring nicht in die Pfütze!']}},
 {bg:'wiese',e:[['🌳',50,40,330],['🐈',56,26,90],['🐦',80,16,70],['🧒',20,78,150],['🪜',84,70,130]],
  s:{A:['Die Katze sitzt im Baum.','Ein Vogel fliegt vorbei.'],F:['Kommt die Katze wieder runter?','Wie kam die Katze auf den Baum?'],X:['Oh nein, die Katze kommt nicht runter!','Au weia, ist das hoch!'],B:['Hol schnell eine Leiter!','Komm runter, Katze!']}},
 {bg:'schnee',e:[['❄️',18,14,70],['❄️',50,8,60],['❄️',82,18,80],['☃️',34,62,220],['🛷',76,82,120],['🧤',66,60,70]],
  s:{A:['Im Garten steht ein Schneemann.','Es schneit.'],F:['Wer hat den Schneemann gebaut?','Ist dir kalt?'],X:['Juhu, es schneit!','Brr, ist das kalt!'],B:['Zieh deine Handschuhe an!','Bau mit mir einen Schneemann!']}},
 {bg:'wiese',e:[['🧺',44,72,170],['🍎',22,80,80],['🍌',66,84,80],['🐜',80,72,50],['🐜',86,78,50],['☀️',14,14,100]],
  s:{A:['Die Familie macht ein Picknick.','Im Korb sind Äpfel.'],F:['Was ist im Korb?','Magst du Bananen?'],X:['Igitt, Ameisen!','Mmh, ist das lecker!'],B:['Gib mir bitte einen Apfel!','Pack die Decke aus!']}},
 {bg:'drinnen',e:[['🏫',22,38,170],['🎒',58,74,140],['📚',80,76,110],['✏️',40,82,80],['🔔',84,24,90]],
  s:{A:['Die Kinder gehen in die Schule.','Die Glocke läutet.'],F:['Was ist in deinem Ranzen?','Hast du deine Hausaufgaben?'],X:['Juhu, gleich ist Pause!','Oh nein, mein Stift ist weg!'],B:['Pack deinen Ranzen!','Hol dein Lesebuch heraus!']}},
 {bg:'strand',e:[['⛱️',22,56,170],['🦀',60,80,100],['🐚',82,84,70],['🌊',72,46,90],['☀️',86,12,100]],
  s:{A:['Am Strand liegt eine Muschel.','Die Sonne scheint.'],F:['Kann der Krebs schwimmen?','Wo ist mein Eimer?'],X:['Au, der Krebs zwickt!','Wow, sind die Wellen hoch!'],B:['Creme dich gut ein!','Bau mit mir eine Sandburg!']}},
 {bg:'wiese',e:[['🐘',24,64,200],['🦒',60,48,240],['🐒',84,74,110],['🍌',92,56,60]],
  s:{A:['Der Elefant ist sehr groß.','Die Giraffe frisst Blätter.'],F:['Was frisst die Giraffe?','Darf ich den Affen füttern?'],X:['Oh, ist die Giraffe groß!','Ha, der Affe ist lustig!'],B:['Füttere die Tiere nicht!','Schau mal zum Affen!']}},
 {bg:'wiese',e:[['🥅',74,56,200],['⚽',46,74,90],['🏃',24,62,170],['🏆',88,16,90]],
  s:{A:['Ben schießt ein Tor.','Die Kinder spielen Fußball.'],F:['Wer gewinnt das Spiel?','Spielst du mit?'],X:['Juhu, wir haben gewonnen!','Super Schuss!'],B:['Gib den Ball ab!','Schieß aufs Tor!']}}
];
/* Generatoren */
const gWelcheSatzart=(typen,n=8)=>{const ts=typen.length>1?typen:['A','F','X','B'];return take(allSaetze(ts),n).map(({s,t})=>{const opts=shuffle(ts);
  return {type:'choose',q:'Welche Satzart ist das?',fig:`<div class="satz">${satzHtml(s)}</div>`,opts:opts.map(o=>`<span style="color:${TYP[o].c}">${TYP[o].n}</span>`),ok:opts.indexOf(t),lob:WARUM[t],
    tipp:t==='X'||t==='B'?'Ausruf oder Aufforderung? Fordert der Satz jemanden auf, etwas zu tun?':'Lies den Satz laut. Erzählt, fragt, ruft oder fordert er?'};});};
const gZeichen=(typen,n=8,frage='Welches Satzzeichen passt?')=>take(allSaetze(typen),n).map(({s,t})=>{const opts=['.','?','!'];
  return {type:'choose',zei:true,q:frage,fig:`<div class="satz">${esc(ohneZ(s))} <span class="pz">_</span></div>`,opts,ok:opts.indexOf(TYP[t].z),lob:WARUM[t]};});
const gVerb=(typ,n=6,q)=>take(SB[typ],n).map(s=>Object.assign({type:'tap',q:q||'Tippe das Verb an.',farbe:'#c8362e',lob:'Richtig – das ist das Verb.'},toks(s,w=>w.tag==='V')));
const gBild=t=>()=>[{type:'bild',typen:t}];
/* Was ist ein Satz? */
const SATZ_JA=['Der Hund bellt','Mia malt ein Bild','Wir spielen im Garten','Die Sonne scheint','Ben isst einen Apfel','Oma liest ein Buch','Die Katze schläft','Ich trinke Kakao'];
const SATZ_NEIN=['Der Hund im Garten','Ball rot Hund der','Spielt ein Mia Bild','Mit dem Fahrrad zur','Apfel einen isst','Die Sonne und der','Schläft Katze Sofa die','Ich und Kakao'];
const ORDNEN=[[['bellt','der','Hund'],['Der Hund bellt.']],[['malt','Mia','Bild','ein'],['Mia malt ein Bild.','Ein Bild malt Mia.']],[['Ball','rot','ist','der'],['Der Ball ist rot.']],
 [['Eis','mag','ich'],['Ich mag Eis.','Eis mag ich.']],[['schläft','Katze','die'],['Die Katze schläft.']],[['her','komm','schnell'],['Komm schnell her!']],
 [['du','Hunger','hast'],['Hast du Hunger?','Du hast Hunger.']],[['singt','Vogel','der','laut'],['Der Vogel singt laut.','Laut singt der Vogel.']]];
const GRENZEN=[['Ben hat Hunger','er geht in die Küche','dort steht ein Kuchen'],['Heute ist Sonntag','die Sonne scheint','wir gehen in den Park'],
 ['Lea hat einen Hund','er heißt Bello','Bello spielt gern mit dem Ball'],['Es schneit','die Kinder bauen einen Schneemann','er bekommt eine Möhre als Nase'],
 ['Tom geht in die Schule','dort trifft er Mia','in der Pause spielen sie Fangen'],['Oma backt einen Kuchen','es riecht sehr gut','wir dürfen ein Stück essen']];
/* Aussagesatz bauen (Satzglieder) */
const BAU_A=[[['der Hund','spielt','im Garten'],['Der Hund spielt im Garten.','Im Garten spielt der Hund.']],[['Mia','malt','ein Bild'],['Mia malt ein Bild.','Ein Bild malt Mia.']],
 [['wir','gehen','heute','in den Zoo'],['Wir gehen heute in den Zoo.','Heute gehen wir in den Zoo.','In den Zoo gehen wir heute.']],[['die Katze','schläft','auf dem Sofa'],['Die Katze schläft auf dem Sofa.','Auf dem Sofa schläft die Katze.']],
 [['Oma','backt','einen Kuchen'],['Oma backt einen Kuchen.','Einen Kuchen backt Oma.']],[['im Winter','fällt','Schnee'],['Im Winter fällt Schnee.','Schnee fällt im Winter.']],
 [['Tom','fährt','mit dem Rad'],['Tom fährt mit dem Rad.','Mit dem Rad fährt Tom.']],[['die Kinder','spielen','Fußball'],['Die Kinder spielen Fußball.','Fußball spielen die Kinder.']]];
/* Fragen */
const BAU_W=[[['du','wohnst','wo'],['Wo wohnst du?']],[['heißt','dein Hund','wie'],['Wie heißt dein Hund?']],[['die Pause','wann','beginnt'],['Wann beginnt die Pause?']],
 [['isst','was','du','gern'],['Was isst du gern?','Was isst du gern?']],[['meinen Stift','hat','wer'],['Wer hat meinen Stift?']],[['fährt','wohin','der Bus'],['Wohin fährt der Bus?']],[['weint','warum','das Baby'],['Warum weint das Baby?']]];
const ANTWORT=[['Ich heiße Ben.','Wie heißt du?'],['Ich bin sieben Jahre alt.','Wie alt bist du?'],['Ich wohne in Kassel.','Wo wohnst du?'],['Die Pause beginnt um zehn Uhr.','Wann beginnt die Pause?'],
 ['Ich esse gern Nudeln.','Was isst du gern?'],['Mein Hund heißt Bello.','Wie heißt dein Hund?'],['Der Bus fährt zum Bahnhof.','Wohin fährt der Bus?'],['Ja, ich habe einen Hund.','Hast du einen Hund?'],['Nein, ich bin nicht müde.','Bist du müde?']];
/* Ausrufe */
const AUSRUF=[['🎁','Du bekommst ein Geschenk.','Juhu, ein Geschenk!'],['🤕','Du stößt dir den Kopf.','Au, das tut weh!'],['🕷️','Eine Spinne krabbelt über den Tisch.','Igitt, eine Spinne!'],
 ['❄️','Draußen schneit es.','Juhu, es schneit!'],['🏖️','Die Ferien beginnen.','Hurra, wir haben Ferien!'],['🍦','Dein Eis fällt herunter.','Oh nein, mein Eis!'],['🏆','Deine Mannschaft gewinnt.','Super, wir haben gewonnen!'],['🥶','Du springst in kaltes Wasser.','Brr, ist das kalt!']];
/* Aufforderungen */
const AUFF=[['Du räumst dein Zimmer auf.','Räum dein Zimmer auf!','Räumst du dein Zimmer auf?','Räumst dein Zimmer auf!'],['Du machst die Tür zu.','Mach die Tür zu!','Machst du die Tür zu?','Machst die Tür zu!'],
 ['Du hörst gut zu.','Hör gut zu!','Hörst du gut zu?','Hörst gut zu!'],['Du kommst schnell her.','Komm schnell her!','Kommst du schnell her?','Kommst schnell her!'],['Du holst den Ball.','Hol den Ball!','Holst du den Ball?','Holst den Ball!'],
 ['Du wäschst dir die Hände.','Wasch dir die Hände!','Wäschst du dir die Hände?','Wäschst dir die Hände!'],['Du setzt dich hin.','Setz dich hin!','Setzt du dich hin?','Setzt dich hin!'],
 ['Du gibst mir den Kleber.','Gib mir den Kleber!','Gibst du mir den Kleber?','Gibst mir den Kleber!'],['Du liest den Satz vor.','Lies den Satz vor!','Liest du den Satz vor?','Liest den Satz vor!']];
const HOEFLICH=[['Gib mir den Stift!','Gib mir bitte den Stift!'],['Mach das Fenster auf!','Mach bitte das Fenster auf!'],['Hilf mir!','Hilf mir bitte!'],['Sei leise!','Sei bitte leise!'],['Bring mir das Heft!','Bring mir bitte das Heft!']];
/* Umstellen: Aussage -> Ja/Nein-Frage */
const UM_F=[['Du spielst mit mir.',['du','spielst','mit mir'],['Spielst du mit mir?']],['Lea kommt heute mit.',['Lea','kommt','heute','mit'],['Kommt Lea heute mit?','Kommt heute Lea mit?']],
 ['Der Hund ist müde.',['der Hund','ist','müde'],['Ist der Hund müde?']],['Du hast einen Hund.',['du','hast','einen Hund'],['Hast du einen Hund?']],['Es regnet draußen.',['es','regnet','draußen'],['Regnet es draußen?']],
 ['Wir gehen in den Park.',['wir','gehen','in den Park'],['Gehen wir in den Park?']],['Ben liest ein Buch.',['Ben','liest','ein Buch'],['Liest Ben ein Buch?']],['Die Katze schläft auf dem Sofa.',['die Katze','schläft','auf dem Sofa'],['Schläft die Katze auf dem Sofa?']]];
const UM_W=[['Du wohnst in Kassel.','wo',['du','wohnst'],'Wo wohnst du?','in Kassel'],['Der Bus fährt zum Bahnhof.','wohin',['der Bus','fährt'],'Wohin fährt der Bus?','zum Bahnhof'],['Du isst gern Nudeln.','was',['du','isst','gern'],'Was isst du gern?','Nudeln'],
 ['Die Pause beginnt um zehn Uhr.','wann',['die Pause','beginnt'],'Wann beginnt die Pause?','um zehn Uhr'],['Das Baby weint, weil es Hunger hat.','warum',['das Baby','weint'],'Warum weint das Baby?','weil es Hunger hat'],['Mein Hund heißt Bello.','wie',['dein Hund','heißt'],'Wie heißt dein Hund?','Bello']];
const kastenSatz=teile=>teile.map(([t,v])=>v?`<span class="vb">${t}</span>`:t).join(' ');
const PR={
 titel:'Satzarten',untertitel:'Satzarten · Klasse 2',farbe:'#2f6fd0',key:'praesi-satzarten',
 wahlText:'Heute dran:',wahlHinweis:'Die Auswahl gilt für die gemischten Übungen und Spiele. Für „Alle Satzarten“ mindestens zwei wählen.',
 wahl:[{k:'A',n:'Aussagesatz .',c:FARBE.A},{k:'F',n:'Fragesatz ?',c:FARBE.F},{k:'X',n:'Ausrufesatz !',c:FARBE.X},{k:'B',n:'Aufforderungssatz !',c:FARBE.B}],
 typ:TYP,bilder:BILDER,
 themen:[
  {t:'Was ist ein Satz?',c:'#1f8a7a',kurz:'Sinn · groß am Anfang · Satzzeichen am Ende',
   impuls:{q:'Was ist hier anders?',fig:`<div class="bsp"><div class="satz m" style="color:var(--soft)">ball spielt der hund mit dem</div><div class="satz m"><span class="anf">D</span>er Hund spielt mit dem Ball<span class="pz">.</span></div></div>`},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span>Ein Satz ist eine Wortgruppe,<br>die einen Sinn ergibt.</div><div class="bsp"><div class="satz m">Der Hund spielt mit dem Ball. ✔</div><div class="satz m" style="color:var(--soft)">Ball der mit Hund spielt dem ✘</div></div>`,
    `<div class="merk"><span class="lbl">Das merke ich mir</span>Am Satzanfang schreibe ich groß.<br>Am Satzende steht ein Satzzeichen.</div><div class="satz"><span class="anf">M</span>ia malt ein Bild<span class="pz">.</span>&nbsp;&nbsp; <span class="anf">M</span>alst du<span class="pz">?</span>&nbsp;&nbsp; <span class="anf">T</span>oll<span class="pz">!</span></div><div class="sub" style="margin-top:0">Satzzeichen: Punkt . · Fragezeichen ? · Ausrufezeichen !</div>`],
   mit:[{q:'Wo endet ein Satz?',fig:'<div class="satz m">Ben hat Hunger er geht in die Küche dort steht ein Kuchen.</div>',
     steps:['Lies den Text laut. Wo machst du eine Pause?','„Ben hat Hunger“ – das ergibt Sinn. Hier endet der erste Satz: <b>Ben hat Hunger.</b>','Danach geht es groß weiter: <b>Er geht in die Küche.</b>','Der letzte Satz: <b>Dort steht ein Kuchen.</b> – Es sind 3 Sätze.']}],
   ex:[{b:'Satz oder kein Satz?',type:'choose',n:8,gen:()=>shuffle([...take(SATZ_JA,4).map(s=>[s,0]),...take(SATZ_NEIN,4).map(s=>[s,1])]).map(([s,ok])=>({q:'Ergibt das einen Sinn?',fig:`<div class="satz">${esc(s)}</div>`,opts:['✔ Satz','✘ kein Satz'],ok,lob:ok?'Die Wörter ergeben keinen Sinn.':'Das ist ein Satz.'}))},
    {b:'Wörter ordnen',type:'build',n:6,gen:()=>take(ORDNEN,6).map(([c,a])=>({q:'Bilde einen Satz.',cards:c,ans:a,lob:'Ein richtiger Satz!'}))},
    {b:'Satzenden finden',type:'grenzen',icon:'grenzen',n:4,gen:()=>take(GRENZEN,4).map(x=>({saetze:x}))}]},
  {t:'Aussagesatz',c:FARBE.A,k:'A',sym:'.',kurz:'erzählt etwas',
   impuls:{q:'Was erzählt Lea?',fig:`<div class="fig"><span class="emo">👧</span><div class="blase">Ich habe einen Hund<span class="pz">.</span></div></div>`},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span>Ein <b>Aussagesatz</b> erzählt etwas.<br>Am Ende steht ein <b>Punkt</b>.</div><div class="satz">Ich habe einen Hund<span class="pz">.</span></div><div class="satz m">Die Sonne scheint<span class="pz">.</span></div>`,
    `<div class="merk"><span class="lbl">Profi-Tipp: Wo ist das Verb?</span>Im Aussagesatz steht das <span class="vb">Verb</span> <b>nicht ganz vorn</b>.</div><div class="satz">${kastenSatz([['Mein Bruder'],['lacht',1],['laut']])}<span class="pz">.</span></div><div class="sub" style="margin-top:0">Steht das Verb ganz vorn, wird es eine Frage:</div><div class="satz m">${kastenSatz([['Lacht',1],['mein Bruder laut']])}<span class="pz">?</span></div>`],
   mit:[{q:'Erzähl mir etwas!',fig:'<div class="satz m">Lea · hat · einen Hund</div>',steps:['Was erzählt der Satz? Lea hat einen Hund.','Der Satz erzählt etwas. Er fragt nicht und ruft nicht.','Am Ende steht ein Punkt: <b>Lea hat einen Hund.</b>']}],
   ex:[{b:'Welcher Satz erzählt?',type:'choose',n:6,gen:()=>take(SB.A,6).map(a=>{const o=shuffle([a,pick(SB.F),pick(SB.B)]);return {q:'Welcher Satz ist ein Aussagesatz?',opts:o.map(satzHtml),col:true,ok:o.indexOf(a),lob:'Dieser Satz erzählt etwas.'};})},
    {b:'Sätze bauen',type:'build',n:6,gen:()=>take(BAU_A,6).map(([c,a])=>({q:'Baue einen Aussagesatz.',cards:c,ans:a,lob:'Der Satz erzählt etwas – Punkt!'}))},
    {b:'Wo ist das Verb?',type:'tap',n:6,gen:()=>gVerb('A',6,'Tippe das Verb an.').map(p=>Object.assign(p,{lob:'Richtig! Das Verb steht nicht ganz vorn – ein Aussagesatz.'}))},
    {b:'Erzähl zum Bild',type:'bild',icon:'bild',game:true,gen:gBild(['A'])}]},
  {t:'Fragesatz',c:FARBE.F,k:'F',sym:'?',kurz:'fragt etwas',
   impuls:{q:'Was möchte Ben wissen?',fig:`<div class="fig"><span class="emo">👦</span><div class="blase">Wie heißt dein Hund<span class="pz">?</span></div></div>`},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span>Ein <b>Fragesatz</b> fragt etwas.<br>Am Ende steht ein <b>Fragezeichen</b>.</div><div class="satz">Wie heißt dein Hund<span class="pz">?</span></div>`,
    `<div class="merk"><span class="lbl">Fragen mit W</span>Viele Fragen beginnen mit einem <b>Fragewort</b>.</div><div class="satz m" style="color:${FARBE.F}">Wer? Was? Wo? Wann? Wie? Warum? Wohin?</div><div class="satz m"><b style="color:${FARBE.F}">Wo</b> wohnst du<span class="pz">?</span></div>`,
    `<div class="merk"><span class="lbl">Fragen mit Ja oder Nein</span>Bei Ja-Nein-Fragen steht das <b>Verb vorn</b>.</div><div class="satz">${kastenSatz([['Hast',1],['du'],['einen Hund']])}<span class="pz">?</span></div><div class="sub" style="margin-top:0">Ja, ich habe einen Hund. – Nein, …</div>`],
   mit:[{q:'Frag Ben!',fig:'<div class="satz m">Ben hat einen Hund. Wir wollen wissen, wie der Hund heißt.</div>',steps:['Wir fragen nach einem Namen: Dafür brauchen wir ein Fragewort. → <b>Wie</b>','Nach dem Fragewort kommt das Verb: <b>Wie heißt</b> …','Wie heißt dein Hund – und am Ende? <b>Wie heißt dein Hund?</b>']}],
   ex:[{b:'Frage oder Aussage?',type:'choose',n:8,gen:()=>take([...SB.A.map(s=>[s,'A']),...SB.F.map(s=>[s,'F'])],8).map(([s,t])=>({q:'Punkt oder Fragezeichen?',zei:true,fig:`<div class="satz">${esc(ohneZ(s))} <span class="pz">_</span></div>`,opts:['.','?'],ok:t==='A'?0:1,lob:WARUM[t]}))},
    {b:'Fragewörter finden',type:'tap',n:6,gen:()=>take(SB.F.filter(s=>s.includes(':W')),6).map(s=>Object.assign({q:'Tippe das Fragewort an.',farbe:FARBE.F,lob:'Das ist das Fragewort.'},toks(s,w=>w.tag==='W')))},
    {b:'Fragen bauen',type:'build',n:6,gen:()=>take(BAU_W,6).map(([c,a])=>({q:'Baue eine Frage.',cards:c,ans:a,lob:'Fragewort vorn – Fragezeichen am Ende!'}))},
    {b:'Die passende Frage',type:'choose',n:6,gen:()=>take(ANTWORT,6).map(([a,f])=>{const o=shuffle([f,...take(ANTWORT.filter(x=>x[1]!==f).map(x=>x[1]),2)]);
      return {q:'Welche Frage passt zur Antwort?',fig:`<div class="fig"><span class="emo" style="font-size:90px">💬</span><div class="blase" style="font-size:44px">${esc(a)}</div></div>`,opts:o.map(esc),col:true,ok:o.indexOf(f)};})},
    {b:'Frag zum Bild',type:'bild',icon:'bild',game:true,gen:gBild(['F'])}]},
  {t:'Ausrufesatz',c:FARBE.X,k:'X',sym:'!',kurz:'ruft ein Gefühl aus',
   impuls:{q:'Wie fühlt sich Mia?',fig:`<div class="fig"><span class="emo">🤩</span><div class="blase">Hurra, wir haben Ferien<span class="pz">!</span></div></div>`},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span>Ein <b>Ausrufesatz</b> zeigt ein Gefühl:<br>Freude, Schreck, Schmerz, Staunen …<br>Am Ende steht ein <b>Ausrufezeichen</b>.</div><div class="satz">Au, das tut weh<span class="pz">!</span>&nbsp;&nbsp; Juhu<span class="pz">!</span></div>`,
    `<div class="merk"><span class="lbl">Tipp</span>Ausrufe beginnen oft mit einem Ausruf-Wort.</div><div class="satz m" style="color:${FARBE.X}">Au! Oh! Juhu! Hurra! Igitt! Wow! Super!</div><div class="sub" style="margin-top:0">Lies den Satz mit Gefühl – laut oder erschrocken.</div>`],
   mit:[{q:'Was rufst du?',fig:'<div class="fig"><span class="emo">🕷️</span><div class="satz m">Eine Spinne krabbelt über deinen Tisch.</div></div>',steps:['Wie fühlst du dich? Erschrocken, Igitt!','Wir rufen: Igitt, eine Spinne','Ein Gefühl – also ein Ausrufezeichen: <b>Igitt, eine Spinne!</b>']}],
   ex:[{b:'Ausruf oder Aussage?',type:'choose',n:8,gen:()=>take([...SB.A.map(s=>[s,'A']),...SB.X.map(s=>[s,'X'])],8).map(([s,t])=>({q:'Punkt oder Ausrufezeichen?',zei:true,fig:`<div class="satz">${esc(ohneZ(s))} <span class="pz">_</span></div>`,opts:['.','!'],ok:t==='A'?0:1,lob:WARUM[t]}))},
    {b:'Welcher Ausruf passt?',type:'choose',n:6,gen:()=>take(AUSRUF,6).map(([e,sit,a])=>{const o=shuffle([a,...take(AUSRUF.filter(x=>x[2]!==a).map(x=>x[2]),2)]);
      return {q:'Was rufst du?',fig:`<div class="fig"><span class="emo" style="font-size:120px">${e}</span><div class="satz m">${esc(sit)}</div></div>`,opts:o.map(esc),col:true,ok:o.indexOf(a)};})},
    {b:'Ruf zum Bild',type:'bild',icon:'bild',game:true,gen:gBild(['X'])}]},
  {t:'Aufforderungssatz',c:FARBE.B,k:'B',sym:'!',kurz:'fordert jemanden auf',
   impuls:{q:'Was soll Tom tun?',fig:`<div class="fig"><span class="emo">👩‍🏫</span><div class="blase">Mach bitte die Tür zu<span class="pz">!</span></div></div>`},
   info:[`<div class="merk"><span class="lbl">Das merke ich mir</span>Ein <b>Aufforderungssatz</b> sagt jemandem,<br>was er tun soll.<br>Am Ende steht ein <b>Ausrufezeichen</b>.</div><div class="satz">Mach bitte die Tür zu<span class="pz">!</span></div>`,
    `<div class="merk"><span class="lbl">Profi-Tipp</span>Im Aufforderungssatz steht das <b>Verb vorn</b>.<br>Mit „bitte“ klingt es freundlich.</div><div class="satz">${kastenSatz([['Hol',1],['bitte'],['den Ball']])}<span class="pz">!</span></div>`],
   mit:[{q:'Sag Ben, was er tun soll!',fig:'<div class="satz m">Ben soll seinen Platz aufräumen.</div>',steps:['Was soll Ben tun? Aufräumen.','Das Verb kommt nach vorn: <b>Räum</b> …','Räum deinen Platz auf – mit Ausrufezeichen: <b>Räum bitte deinen Platz auf!</b>']}],
   ex:[{b:'Aufforderung finden',type:'choose',n:6,gen:()=>take(SB.B,6).map(b=>{const o=shuffle([b,pick(SB.A),pick(SB.F)]);return {q:'Welcher Satz ist eine Aufforderung?',opts:o.map(satzHtml),col:true,ok:o.indexOf(b),lob:'Der Satz sagt, was jemand tun soll.'};})},
    {b:'Das Verb steht vorn',type:'tap',n:6,gen:()=>gVerb('B',6,'Tippe das Verb an.')},
    {b:'Mach eine Aufforderung',type:'choose',n:6,gen:()=>take(AUFF,6).map(([du,b,f,x])=>{const o=shuffle([b,f,x]);return {q:'Wie lautet die Aufforderung?',fig:`<div class="satz m">${esc(du)}</div>`,opts:o.map(satzHtml),col:true,ok:o.indexOf(b),lob:'Verb vorn, „du“ fällt weg.',tipp:'Die Aufforderung ist keine Frage. Und hör genau auf das Verb.'};})},
    {b:'Freundlich bitten',type:'choose',n:4,gen:()=>take(HOEFLICH,4).map(([a,b])=>{const o=shuffle([a,b]);return {q:'Welche Aufforderung ist freundlicher?',opts:o.map(satzHtml),col:true,ok:o.indexOf(b),lob:'Mit „bitte“ klingt es freundlich.'};})},
    {b:'Fordere zum Bild auf',type:'bild',icon:'bild',game:true,gen:gBild(['B'])}]},
  {t:'Sätze umstellen',c:'#2c6e49',kurz:'aus einer Aussage eine Frage oder Aufforderung machen',
   impuls:{q:'Was passiert hier?',fig:`<div class="bsp"><div class="satz">${kastenSatz([['Du'],['spielst',1],['mit mir']])}<span class="pz">.</span></div><div class="emo" style="font-size:60px">⬇️</div><div class="satz">${kastenSatz([['Spielst',1],['du'],['mit mir']])}<span class="pz">?</span></div></div>`},
   info:[`<div class="merk"><span class="lbl">Aus einer Aussage wird eine Frage</span>Ich stelle das <b>Verb nach vorn</b>.<br>Am Ende steht ein <b>Fragezeichen</b>.</div><div class="satz">${kastenSatz([['Lea'],['kommt',1],['heute mit']])}<span class="pz">.</span> → ${kastenSatz([['Kommt',1],['Lea'],['heute mit']])}<span class="pz">?</span></div>`,
    `<div class="merk"><span class="lbl">Frage mit Fragewort</span>Das <b>Fragewort</b> kommt nach vorn,<br>dann das Verb.</div><div class="satz m">Du wohnst in Kassel. → <b style="color:${FARBE.F}">Wo</b> wohnst du<span class="pz">?</span></div>`,
    `<div class="merk"><span class="lbl">Aus einer Aussage wird eine Aufforderung</span><b>Verb nach vorn</b> – „du“ fällt weg,<br>die Endung -st auch.</div><div class="satz m">Du räumst dein Zimmer auf. → <b style="color:${FARBE.B}">Räum</b> dein Zimmer auf<span class="pz">!</span></div>`,
    `<div class="merk"><span class="lbl">Weiterüben</span>Im „Satz des Tages“ findet ihr die <b>Umstellprobe</b>:<br>Satzglieder ziehen – das Satzzeichen passt sich an.</div>`],
   mit:[{q:'Mach eine Frage daraus!',fig:`<div class="satz">${kastenSatz([['Der Hund'],['ist',1],['müde']])}<span class="pz">.</span></div>`,steps:['Wo ist das Verb? <b style="color:#c8362e">ist</b>','Wir stellen das Verb nach vorn: <b>Ist der Hund müde</b>','Jetzt ist es eine Frage: <b>Ist der Hund müde?</b>','Und als Ausruf? <b>Oh, der Hund ist müde!</b>']}],
   ex:[{b:'Verb nach vorn: Frage',type:'build',n:6,gen:()=>take(UM_F,6).map(([src,c,a])=>({q:'Mach eine Frage daraus.',src:`<span>${esc(src)}</span>`,cards:c,keep:true,ans:a,lob:'Verb vorn – Fragezeichen!',tipp:'Stell das Verb nach vorn.'}))},
    {b:'Fragen mit Fragewort',type:'build',n:6,gen:()=>take(UM_W,6).map(([src,w,c,a,teil])=>({q:'Frag nach dem farbigen Teil.',src:`<span>${esc(src).replace(esc(teil),`<b style="color:${FARBE.F}">${esc(teil)}</b>`)}</span>`,cards:shuffle([w,...c]),keep:true,ans:[a],lob:'Fragewort vorn, dann das Verb!'}))},
    {b:'Aufforderung daraus machen',type:'choose',n:6,gen:()=>take(AUFF,6).map(([du,b,f,x])=>{const o=shuffle([b,f,x]);return {q:'Mach eine Aufforderung daraus.',fig:`<div class="satz m">${esc(du)}</div>`,opts:o.map(satzHtml),col:true,ok:o.indexOf(b),lob:'Verb vorn, „du“ und -st fallen weg.'};})}]},
  {t:'Alle Satzarten',c:'#55606e',kurz:'gemischt üben · Ampel · Bild-Spiel',
   impuls:{q:'Erzählen, fragen, rufen, auffordern',fig:`<div class="tbl">${['A','F','X','B'].map(t=>`<div style="--k:${TYP[t].c}"><h3>${TYP[t].n}</h3><p style="font-size:80px;font-weight:700;color:${TYP[t].c}">${TYP[t].z}</p></div>`).join('')}</div>`},
   info:[`<div class="tbl">${['A','F','X','B'].map(t=>`<div style="--k:${TYP[t].c}"><h3>${TYP[t].n}</h3><p>${{A:'erzählt',F:'fragt',X:'ruft ein Gefühl aus',B:'fordert auf'}[t]}</p><p style="font-size:72px;font-weight:700;color:${TYP[t].c}">${TYP[t].z}</p></div>`).join('')}</div>`],
   ex:[{b:'Welche Satzart?',type:'choose',n:8,gen:w=>gWelcheSatzart(w,8)},
    {b:'Satzzeichen setzen',type:'choose',n:8,gen:w=>gZeichen(w,8)},
    {b:'Satzzeichen-Ampel',type:'ampel',icon:'ampel',game:true,gen:w=>{const p={type:'ampel'};p.neu=()=>{p.saetze=take(allSaetze(w),10).map(({s,t})=>({s,warum:WARUM[t]}));};p.neu();return [p];}},
    {b:'Sätze zum Bild',type:'bild',icon:'bild',game:true,gen:w=>[{type:'bild',typen:w}]},
    {b:'Das kann ich jetzt',type:'choose',icon:'stern',n:8,gen:w=>shuffle([...gWelcheSatzart(w,3),...gZeichen(w,3),...(w.includes('A')?gVerb('A',1,'Tippe das Verb an.'):[]),...(w.includes('F')?take(SB.F.filter(s=>s.includes(':W')),1).map(s=>Object.assign({type:'tap',q:'Tippe das Fragewort an.',farbe:FARBE.F},toks(s,x=>x.tag==='W'))):[])]).slice(0,8)}]}
 ]};
