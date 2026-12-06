/* Weihnachts-Escape-Room: Räume und Rätsel je Klasse (feste Aufgaben, Stand Dezember) */
const RAEUME=[
  {id:'tor',name:'Das Schlosstor',b:'W'},
  {id:'post',name:'Die Wichtel-Post',b:'I'},
  {id:'stall',name:'Der Rentierstall',b:'C'},
  {id:'baeck',name:'Die Plätzchen-Bäckerei',b:'H'},
  {id:'werk',name:'Die Geschenke-Werkstatt',b:'T'},
  {id:'buch',name:'Die Bücherei',b:'E'},
  {id:'turm',name:'Der Sternenturm',b:'L'}
];
const ZAUBERWORT='WICHTEL';
/* Schloss: felder = Gruppen; z = Anzahl Ziffern (Zahlenrad) oder opt = Auswahl (Zeichenrad); w = richtige Lösung */
const RAETSEL={
 1:{
  tor:{text:'Am Tor hängt ein Weihnachtskranz.<br>Zählt die <b>roten Kugeln</b> und die <b>goldenen Sterne</b>.',bild:{art:'kranz',kugeln:6,sterne:4},
    schloss:[{l:'Kugeln',sym:'kugel',z:1,w:6},{l:'Sterne',sym:'stern',z:1,w:4}],tipp:'Tippt jede Kugel mit dem Finger an und zählt laut mit.',loes:'6 Kugeln und 4 Sterne'},
  post:{text:'Der Wichtel hat Bilder geschickt.<br>Mit welchem <b>Buchstaben</b> fängt jedes Wort an?',bild:{art:'bilder',items:[['🎄','Tanne'],['⭐','Stern'],['🌙','Mond']]},
    schloss:[{l:'Bild 1',opt:['A','E','I','L','M','N','O','R','S','T'],w:'T'},{l:'Bild 2',opt:['A','E','I','L','M','N','O','R','S','T'],w:'S'},{l:'Bild 3',opt:['A','E','I','L','M','N','O','R','S','T'],w:'M'}],
    tipp:'Sprecht die Wörter langsam: T-anne, S-tern, M-ond. Was hört ihr ganz am Anfang?',loes:'T – S – M'},
  stall:{text:'Rudolph macht Sport! Steht auf und macht mit.<br>Zählt laut: Wie oft <b>hüpft</b> Rudolph? Wie oft <b>klingelt</b> das Glöckchen?',bild:{art:'rudolph',huepf:5,kling:3},
    schloss:[{l:'Hüpfer',sym:'huepf',z:1,w:5},{l:'Glöckchen',sym:'glocke',z:1,w:3}],tipp:'Drückt noch einmal auf „Rudolph startet“ und zählt ganz langsam mit.',loes:'5-mal hüpfen, 3-mal klingeln'}
 },
 2:{
  tor:{text:'Auf dem Tor steht die Zahl <b>49</b>.<br>Der Wichtel hat ihre <b>Nachbarzahlen</b> weggezaubert. Wie heißen sie?',bild:{art:'tafel',zeilen:['_ 49 _']},
    schloss:[{l:'Vorgänger',z:2,w:48},{l:'Nachfolger',z:2,w:50}],tipp:'Der Vorgänger ist 1 weniger, der Nachfolger 1 mehr.',loes:'48 und 50'},
  post:{text:'Der Wichtel hat Briefe geschrieben – aber die <b>Satzzeichen</b> vergessen!<br>Welches Zeichen gehört an das Ende?',bild:{art:'saetze',luecke:true,items:['Wann kommt der Weihnachtsmann','Ich wünsche mir einen Schlitten','Pack die Geschenke ein']},
    schloss:[{l:'Satz 1',opt:['.','?','!'],w:'?'},{l:'Satz 2',opt:['.','?','!'],w:'.'},{l:'Satz 3',opt:['.','?','!'],w:'!'}],
    tipp:'Fragt der Satz etwas? Erzählt er etwas? Oder fordert er jemanden auf?',loes:'? . !'},
  stall:{text:'Rudolph macht Sport! Steht auf und macht mit.<br>Zählt laut mit: Wie oft <b>hüpft</b> Rudolph und wie oft <b>klingelt</b> das Glöckchen – <b>zusammen</b>?',bild:{art:'rudolph',huepf:8,kling:7},
    schloss:[{l:'Zusammen',z:2,w:15}],tipp:'Schreibt beide Zahlen auf und rechnet sie plus.',loes:'8 + 7 = 15'}
 },
 3:{
  tor:{text:'Am Tor leuchten drei <b>Einmaleins-Aufgaben</b>.<br>Die Ergebnisse sind der Code.',bild:{art:'tafel',zeilen:['7 · 6','8 · 4','9 · 3']},
    schloss:[{l:'7 · 6',z:2,w:42},{l:'8 · 4',z:2,w:32},{l:'9 · 3',z:2,w:27}],tipp:'Nutzt Kernaufgaben: 7 · 6 ist 5 · 6 und 2 · 6.',loes:'42 – 32 – 27'},
  post:{text:'In den Briefen ist ein Wort markiert.<br>Welche <b>Wortart</b> ist es? <b>N</b> = Nomen, <b>V</b> = Verb, <b>A</b> = Adjektiv',bild:{art:'saetze',mark:true,items:['Die *Kerzen* leuchten hell.','Der Wichtel *backt* Plätzchen.','Der Schnee ist ganz *weiß*.']},
    schloss:[{l:'Satz 1',opt:['N','V','A'],w:'N'},{l:'Satz 2',opt:['N','V','A'],w:'V'},{l:'Satz 3',opt:['N','V','A'],w:'A'}],
    tipp:'Nomen haben einen Artikel, Verben sagen, was jemand tut, Adjektive sagen, wie etwas ist.',loes:'N – V – A'},
  stall:{text:'Rudolph macht Sport! Steht auf und macht mit.<br>Zählt, wie oft Rudolph <b>hüpft</b>. Im Stall wohnen <b>6 Rentiere</b> – jedes hüpft genauso oft. Wie oft hüpfen <b>alle zusammen</b>?',bild:{art:'rudolph',huepf:7,kling:0},
    schloss:[{l:'Alle zusammen',z:2,w:42}],tipp:'Zählt zuerst Rudolphs Hüpfer. Dann rechnet: 6-mal so viele.',loes:'Rudolph hüpft 7-mal: 6 · 7 = 42'}
 },
 4:{
  tor:{text:'Auf dem Tor stehen zwei <b>Zahlenrätsel</b>.<br>Welche Zahlen sind es?',bild:{art:'tafel',zeilen:['A: 6 H  3 Z  8 E','B: 9 H  0 Z  4 E']},
    schloss:[{l:'Zahl A',z:3,w:638},{l:'Zahl B',z:3,w:904}],tipp:'H = Hunderter, Z = Zehner, E = Einer. Schreibt sie in eine Stellenwerttafel.',loes:'638 und 904'},
  post:{text:'Der Wichtel hat Tagebuch geschrieben.<br>In welcher <b>Zeitform</b> steht jeder Satz?',bild:{art:'saetze',items:['Gestern backte ich Plätzchen.','Heute schmücken wir den Baum.','Ich habe alle Geschenke eingepackt.']},
    schloss:[{l:'Satz 1',opt:['Präsens','Präteritum','Perfekt'],w:'Präteritum'},{l:'Satz 2',opt:['Präsens','Präteritum','Perfekt'],w:'Präsens'},{l:'Satz 3',opt:['Präsens','Präteritum','Perfekt'],w:'Perfekt'}],
    tipp:'Perfekt erkennt ihr an „habe/hat/sind … ge-“. Präteritum erzählt Vergangenes in einem Wort.',loes:'Präteritum – Präsens – Perfekt'},
  stall:{text:'Rudolph macht Sport! Steht auf und macht mit.<br>Zählt, wie oft Rudolph <b>hüpft</b>. Im großen Stall wohnen <b>25 Rentiere</b> – jedes hüpft genauso oft. Wie oft hüpfen <b>alle zusammen</b>?',bild:{art:'rudolph',huepf:9,kling:0},
    schloss:[{l:'Alle zusammen',z:3,w:225}],tipp:'Rudolph hüpft 9-mal. Rechnet 25 · 9 = 20 · 9 + 5 · 9.',loes:'25 · 9 = 225'}
 }
};

/* Räume 4–7: etwas schwieriger, mit Aufgaben auf dem Rätselblatt */
const FARBEN_W={rot:'#d1312a',grün:'#2f8f5b',blau:'#2f6fd0',gelb:'#f5c542',lila:'#7b3fb5'};
Object.assign(RAETSEL[1],{
  baeck:{text:'In der Bäckerei liegen Plätzchen auf dem Blech.<br>Wie viele sind es <b>zusammen</b>? Der Wichtel <b>nascht 3</b>. Wie viele <b>bleiben</b>?',bild:{art:'blech',sterne:4,herzen:5},
    schloss:[{l:'Zusammen',z:1,w:9},{l:'Bleiben',z:1,w:6}],tipp:'Zählt alle Plätzchen. Dann streicht auf dem Blatt 3 durch.',loes:'4 + 5 = 9, 9 − 3 = 6'},
  werk:{text:'In der Werkstatt hat jedes Bild eine <b>Zahl</b>.<br>Welche Zahl versteckt sich hinter dem <b>Geschenk</b> und hinter der <b>Glocke</b>?',bild:{art:'bildrechnung',zeilen:[['🎁','+','🎁','=','6'],['🎁','+','🔔','=','5']]},
    schloss:[{l:'Geschenk',sym:'geschenk',z:1,w:3},{l:'Glocke',sym:'glocke',z:1,w:2}],tipp:'Zwei Geschenke sind 6. Wie viel ist dann ein Geschenk?',loes:'Geschenk = 3, Glocke = 2'},
  buch:{text:'In der Bücherei liegt ein <b>Geheimwort</b>.<br>Schreibt zu jedem Bild den <b>ersten Buchstaben</b> auf. Wie heißt das Wort?',bild:{art:'bilder',items:[['☀️','Sonne'],['🐯','Tiger'],['🦆','Ente'],['🚀','Rakete'],['👃','Nase']]},
    schloss:['1','2','3','4','5'].map((n,i)=>({l:'Bild '+n,opt:['A','B','E','I','L','M','N','O','R','S','T','U','W'],w:'STERN'[i]})),tipp:'Sprecht jedes Wort langsam: S-onne, T-iger …',loes:'S T E R N – STERN'},
  turm:{text:'Auf dem Sternenturm wohnen drei Wichtel. Welche <b>Mütze</b> gehört wem?<br>Malt die Mützen auf dem Blatt an.',bild:{art:'wichtel',namen:['Flocke','Funkel','Zimt'],hinweise:['Funkel hat die grüne Mütze.','Flocke hat keine rote Mütze.']},
    schloss:[{l:'Flocke',farbe:1,opt:['rot','grün','blau'],w:'blau'},{l:'Funkel',farbe:1,opt:['rot','grün','blau'],w:'grün'},{l:'Zimt',farbe:1,opt:['rot','grün','blau'],w:'rot'}],
    tipp:'Malt zuerst Funkels Mütze an. Welche Farben sind dann noch übrig?',loes:'Flocke blau, Funkel grün, Zimt rot'}
});
Object.assign(RAETSEL[2],{
  baeck:{text:'Auf dem Blech liegen Plätzchen in <b>Zehnerreihen</b>. Wie viele sind es?<br>Dann backen die Wichtel <b>noch einmal so viele</b> (verdoppeln). Wie viele sind es jetzt?',bild:{art:'blech',reihen:3,einzeln:7},
    schloss:[{l:'Ein Blech',z:2,w:37},{l:'Verdoppelt',z:2,w:74}],tipp:'Zählt erst die Zehnerreihen, dann die einzelnen. Verdoppeln: 30 + 30 und 7 + 7.',loes:'37 und 74'},
  werk:{text:'Die Wichtel bauen eine <b>Zahlenmauer</b>. Zwei Steine nebeneinander ergeben zusammen den Stein darüber.<br>Rechnet auf dem Blatt!',bild:{art:'mauer',reihen:[[18,26,17],[null,null],[null]],marke:[[1,0,'A'],[2,0,'B']]},
    schloss:[{l:'Stein A',z:2,w:44},{l:'Stein B',z:2,w:87}],tipp:'18 + 26 = ? Dann 26 + 17 = ? Zum Schluss beide zusammen.',loes:'A = 44, B = 87 (43 in der Mitte rechts)'},
  buch:{text:'Der Wichtel hat alles <b>klein</b> geschrieben!<br>Markiert auf dem Blatt die <b>Nomen</b> blau und die <b>Verben</b> rot. Wie viele sind es?',bild:{art:'text',zeilen:['der wichtel backt in der küche plätzchen.','dann schmückt er den baum mit kugeln.']},
    schloss:[{l:'Nomen',z:1,w:5},{l:'Verben',z:1,w:2}],tipp:'Vor Nomen kann man „der, die, das“ setzen. Verben sagen, was jemand tut.',loes:'Nomen: Wichtel, Küche, Plätzchen, Baum, Kugeln (5) – Verben: backt, schmückt (2)'},
  turm:{text:'Auf dem Sternenturm wohnen vier Wichtel. Welche <b>Mütze</b> gehört wem?<br>Lest die Hinweise und kreuzt auf dem Blatt an.',bild:{art:'wichtel',namen:['Flocke','Funkel','Zimt','Kringel'],hinweise:['Zimt hat eine gelbe Mütze.','Flocke hat keine rote und keine grüne Mütze.','Funkel hat keine rote Mütze.']},
    schloss:['Flocke','Funkel','Zimt','Kringel'].map((n,i)=>({l:n,farbe:1,opt:['rot','grün','blau','gelb'],w:['blau','grün','gelb','rot'][i]})),
    tipp:'Beginnt mit Zimt. Dann Flocke: Welche Farbe bleibt für sie übrig?',loes:'Flocke blau, Funkel grün, Zimt gelb, Kringel rot'}
});
Object.assign(RAETSEL[3],{
  baeck:{text:'Auf ein Blech passen <b>6 Reihen mit je 8</b> Plätzchen. Die Wichtel backen <b>4 Bleche</b>.<br>Danach essen sie <b>37</b> Plätzchen. Wie viele bleiben übrig?',bild:{art:'blech',raster:[6,8],bleche:4},
    schloss:[{l:'Ein Blech',z:2,w:48},{l:'Am Ende',z:3,w:155}],tipp:'Ein Blech: 6 · 8. Vier Bleche: 4 · 48. Dann minus 37.',loes:'6 · 8 = 48, 4 · 48 = 192, 192 − 37 = 155'},
  werk:{text:'In der Werkstatt liegt ein <b>Weihnachts-Sudoku</b>. In jeder Zeile, jeder Spalte und jedem Viererkasten stehen die Zahlen 1 bis 4.<br>Welche Zahlen stehen auf den <b>Sternen</b>?',bild:{art:'sudoku',g:[[1,0,0,4],[0,0,1,0],[0,1,0,0],[4,0,2,0]],sterne:[[0,1],[1,1],[2,3]]},
    schloss:[{l:'Stern 1',z:1,w:2},{l:'Stern 2',z:1,w:4},{l:'Stern 3',z:1,w:3}],tipp:'Sucht eine Zeile, in der nur noch zwei Zahlen fehlen, und prüft die Spalten.',loes:'Stern 1 = 2, Stern 2 = 4, Stern 3 = 3'},
  buch:{text:'Der Wichtel hat zwei Wörter in <b>Geheimschrift</b> geschrieben: Jede Zahl ist ein Buchstabe (A = 1, B = 2 …).<br>Entschlüsselt die Wörter auf dem Blatt!',bild:{art:'geheim',woerter:[[11,5,18,26,5],[19,20,5,18,14]]},
    schloss:[{l:'Wort 1',opt:['Kugel','Kerze','Kekse','Krippe'],w:'Kerze'},{l:'Wort 2',opt:['Schnee','Socke','Stern','Schlitten'],w:'Stern'}],tipp:'Schreibt das ABC auf und nummeriert es. K ist der 11. Buchstabe.',loes:'KERZE und STERN'},
  turm:{text:'Vier Wichtel stehen auf dem Sternenturm <b>in einer Reihe</b>. Welche Mütze trägt wer?<br>Lest die Hinweise und tragt es auf dem Blatt ein.',bild:{art:'wichtel',namen:['Platz 1','Platz 2','Platz 3','Platz 4'],reihe:1,hinweise:['Ganz links steht die rote Mütze.','Die grüne Mütze steht direkt rechts neben der roten.','Die gelbe Mütze steht nicht ganz rechts.']},
    schloss:['Platz 1','Platz 2','Platz 3','Platz 4'].map((n,i)=>({l:n,farbe:1,opt:['rot','grün','blau','gelb'],w:['rot','grün','gelb','blau'][i]})),
    tipp:'Platz 1 und 2 sind schnell klar. Wo darf Gelb dann nicht stehen?',loes:'rot – grün – gelb – blau'}
});
Object.assign(RAETSEL[4],{
  baeck:{text:'Für den Weihnachtsmarkt backen die Wichtel <b>8 Bleche mit je 45</b> Plätzchen.<br>Sie packen immer <b>6 Plätzchen in eine Tüte</b>. Wie viele Tüten werden es?',bild:{art:'blech',raster:[5,9],bleche:8},
    schloss:[{l:'Plätzchen',z:3,w:360},{l:'Tüten',z:2,w:60}],tipp:'8 · 45 = 8 · 40 + 8 · 5. Dann teilt durch 6.',loes:'8 · 45 = 360, 360 : 6 = 60'},
  werk:{text:'Die Wichtel bauen eine große <b>Zahlenmauer</b>. Zwei Steine nebeneinander ergeben den Stein darüber.<br>Ein Stein unten fehlt! Rechnet auf dem Blatt.',bild:{art:'mauer',reihen:[[120,null,140,95],[null,225,null],[null,null],[null]],marke:[[0,1,'A'],[3,0,'B']]},
    schloss:[{l:'Stein A',z:2,w:85},{l:'Stein B',z:3,w:890}],tipp:'Stein A: 225 − 140. Dann rechnet die Mauer Reihe für Reihe nach oben.',loes:'A = 85; Reihe 2: 205, 225, 235; Reihe 3: 430, 460; B = 890'},
  buch:{text:'<b>Fehlerdetektive!</b> Im Brief des Wichtels sind Rechtschreibfehler.<br>Findet und verbessert sie auf dem Blatt. Wie viele <b>Fehler</b> und wie viele <b>Sätze</b> sind es?',bild:{art:'text',klein:1,zeilen:['Liebe kinder, ich habe heute plätzchen gebacken.','Dann bin ich in den keller gegangen und habe die geschenke eingepakt.','Leider ist mir das papier ausgegangen.','Hoffendlich findet ihr den Schlüssel!']},
    schloss:[{l:'Fehler',z:1,w:7},{l:'Sätze',z:1,w:4}],tipp:'Achtet auf Großschreibung bei Nomen und auf ck und t.',loes:'Kinder, Plätzchen, Keller, Geschenke, eingepackt, Papier, Hoffentlich (7) – 4 Sätze'},
  turm:{text:'Fünf Wichtel stehen auf dem Sternenturm <b>in einer Reihe</b>. Welche Mütze trägt wer?<br>Lest die Hinweise und tragt es auf dem Blatt ein.',bild:{art:'wichtel',namen:['Platz 1','Platz 2','Platz 3','Platz 4','Platz 5'],reihe:1,hinweise:['Die blaue Mütze steht genau in der Mitte.','Die rote Mütze steht ganz außen, aber nicht links.','Gelb steht direkt neben Rot.','Grün steht direkt links neben Lila.']},
    schloss:['1','2','3','4','5'].map((n,i)=>({l:'Platz '+n,farbe:1,opt:['rot','grün','blau','gelb','lila'],w:['grün','lila','blau','gelb','rot'][i]})),
    tipp:'Beginnt mit Blau und Rot. Dann bleiben für Grün und Lila nur noch zwei Plätze.',loes:'grün – lila – blau – gelb – rot'}
});
const GESCHICHTE=[
 'Hallo, liebe Kinder! Ich bin <b>Wichtel Flocke</b>.',
 'Oh je, mir ist etwas Dummes passiert: Ich habe im Weihnachtsschloss <b>alle Türen abgeschlossen</b>!',
 'Die Geschenke für alle Kinder liegen in der <b>Schatzkammer</b> ganz oben im Turm.',
 'Hinter jeder Tür wartet ein Rätsel. Löst ihr es, springt das Schloss auf und ihr findet einen <b>Zauberbuchstaben</b>.',
 'Mit allen Buchstaben öffnet ihr die Schatzkammer. Helft ihr mir?'
];
