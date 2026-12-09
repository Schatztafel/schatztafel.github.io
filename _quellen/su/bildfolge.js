/* ===== Zu einer Bildfolge erzählen – Deutsch Klasse 2 (Wunsch 09.12.) =====
   GRUNDGERÜST: Die Bilder liefert die Lehrkraft später. Bis dahin zeigt eine Platzhalter-Geschichte aus Emojis,
   wie die Übungen funktionieren. Neue Geschichten: Eintrag in GESCH, Bilder als Adresse in g.bilder[i].
   Achtung Urheberrecht: fremde Bilder nicht ungeprüft öffentlich veröffentlichen. */
/*BASIS*/
const BC=['#7b4fc4','#2563a8','#b8730a','#c2407e','#2f8a5f','#56657a'];
/* Bildgeschichten: bilder[i] = Bildadresse (später) oder null → Platzhalter platz[i] */
const GESCH=[
 {k:'drachen',titel:'Platzhalter-Geschichte: Der Drachen',platzhalter:true,
  platz:['🧒🪁','🪁☁️🌬️','🌳🪁😢','🪜🧑🪁'],bilder:[null,null,null,null],
  saetze:['Mia hat einen neuen Drachen.','Der Drachen fliegt hoch in den Himmel.','Der Drachen hängt im Baum fest.','Ein Nachbar holt den Drachen mit einer Leiter herunter.'],
  falsch:['Mia geht schwimmen.','Der Drachen fliegt auf den Mond.','Mia isst ein Eis.','Der Hund spielt mit dem Ball.'],
  gefuehl:['fröhlich','fröhlich','traurig','erleichtert'],
  titel3:[['Ein Drachen will nicht landen','gut','Sie macht neugierig und verrät nicht alles.'],['Ein Tag','fad','Sie ist zu langweilig – sie passt zu jeder Geschichte.'],['Der Nachbar holt den Drachen vom Baum','verrät','Sie verrät schon das Ende.']],
  ende:['Ein Nachbar holt den Drachen mit einer Leiter herunter.',['Der Drachen fliegt zum Mond.','Mia geht ins Kino.']]}];
const GEF={fröhlich:'😊',traurig:'😢',wütend:'😠',ängstlich:'😨',überrascht:'😮',stolz:'😌',erleichtert:'😅',müde:'😴'};
const ANF={anfang:['Eines Tages','Am Morgen','An einem schönen Tag'],mitte:['Dann','Danach','Plötzlich','Auf einmal','Kurz darauf','Zum Glück'],ende:['Zum Schluss','Am Ende','Endlich']};
const ALLANF=[...ANF.anfang,...ANF.mitte,...ANF.ende];
/* ein Bild der Geschichte */
const bildH=(g,i,h=230,nr=true)=>`<div class="bfb" style="height:${h}px;width:${Math.round(h*4/3)}px">${nr?`<b class="bfnr">${i+1}</b>`:''}${g.bilder[i]?`<img src="${g.bilder[i]}" alt="Bild ${i+1}">`:`<span class="bfp" style="font-size:${Math.round(h*.3)}px">${g.platz[i]}</span>${g.platzhalter?'<small class="bfph">Platzhalter</small>':''}`}</div>`;
const leiste=(g,h=170,mark=-1)=>`<div class="bfl">${g.bilder.map((x,i)=>`<div class="${i===mark?'bfmark':''}">${bildH(g,i,h)}</div>`).join('')}</div>`;

Object.assign(EXTRA_T,{
 /* Bilder in die richtige Reihenfolge legen: antippen = nächster freier Platz */
 bildreihe:s=>{const n=s.g.bilder.length,ord=shuffle([...Array(n).keys()]);let line=[];
  const draw=()=>{$('brS').innerHTML=[...Array(n).keys()].map(j=>`<div class="brslot"><b>${j+1}</b>${line[j]!==undefined?`<button class="brk" data-i="${line[j]}">${bildH(s.g,line[j],150,false)}</button>`:'<span class="brleer"></span>'}</div>`).join('');
    $('brP').innerHTML=ord.map(i=>`<button class="brk${line.includes(i)?' weg':''}" data-i="${i}">${bildH(s.g,i,150,false)}</button>`).join('');
    $('brP').querySelectorAll('.brk').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(line.includes(i))return;line.push(i);draw();say();});
    $('brS').querySelectorAll('.brk').forEach(b=>b.onclick=()=>{line=line.filter(x=>x!==+b.dataset.i);draw();say();});};
  return {html:`<div class="prompt">${s.q}</div><div class="brs" id="brS"></div><div class="brp" id="brP"></div>`,mount:draw,
   check(){if(line.length<n)return [false,'Lege erst alle Bilder hin.'];const ok=line.every((x,j)=>x===j);if(ok)return [true,s.lob];
     $('brS').querySelectorAll('.brslot').forEach((z,j)=>z.classList.toggle('bad',line[j]!==j));return [false,'Noch nicht ganz. Was passiert zuerst?'];},
   solve(){line=[...Array(n).keys()];draw();}};},
 /* Spiel: Erzählkette mit Satzanfang-Würfel */
 erzaehlkette:s=>{let k=0,last='',rollt=false;
  const zeig=()=>{const i=k%s.g.bilder.length;$('ekB').innerHTML=bildH(s.g,i,250);$('ekR').textContent=`Kind ${k+1} erzählt zu Bild ${i+1}`;};
  const wuerf=()=>{if(rollt)return;rollt=true;const pool=(s.g.bilder.length&&k%s.g.bilder.length===0?ANF.anfang:k%s.g.bilder.length===s.g.bilder.length-1?ANF.ende:ANF.mitte).filter(a=>a!==last);let t=0;
    const tick=()=>{$('ekW').textContent=pick(ALLANF)+' …';t++;if(t<12)later(tick,70);else{last=pick(pool);$('ekW').textContent=last+' …';$('ekW').classList.add('fest');rollt=false;$('ekL').innerHTML+=`<span>${last}</span>`;}};$('ekW').classList.remove('fest');tick();};
  return {html:`<div class="ekw"><div class="ekbild" id="ekB"></div><div class="ekr"><div class="sub" style="margin:0" id="ekR"></div><button class="ekwurf" id="ekD">🎲</button><div class="ekwort" id="ekW">Würfeln!</div>
     <div class="ekl" id="ekL"></div><div class="schalter"><button class="btn prim" id="ekN">Nächstes Kind ▶</button><button class="btn" id="ekA">↺ Von vorn</button></div></div></div>`,
   mount(){zeig();$('ekD').onclick=wuerf;$('ekN').onclick=()=>{k++;zeig();$('ekW').textContent='Würfeln!';$('ekW').classList.remove('fest');};$('ekA').onclick=()=>{k=0;last='';$('ekL').innerHTML='';zeig();$('ekW').textContent='Würfeln!';};},noCheck:true};}
});

const G0=()=>pick(GESCH);
const BTHEMEN=[
/* ===== 1 Bilder ordnen ===== */
{t:'Bilder ordnen',kurz:'Was passiert zuerst?',c:BC[0],sym:symTxt('1 2',70,20),
 ziel:['Ich schaue mir die Bilder genau an.','Ich bringe die Bilder in die richtige Reihenfolge.'],
 impuls:{q:'Was ist hier durcheinandergeraten?',fig:(()=>{const g=GESCH[0];return `<div class="bfl">${[2,0,3,1].map(i=>bildH(g,i,125,false)).join('')}</div>`;})(),sub:'Was passiert zuerst – und was zum Schluss?'},
 info:[`<div class="prompt">Eine Bildfolge erzählt eine Geschichte.</div>${leiste(GESCH[0],180)}<div class="sub" style="margin:0">Jedes Bild zeigt einen Teil. Zusammen ergeben sie die Geschichte.</div>`,
  `<div class="prompt">So schaust du genau hin</div>${sowie(['Wer ist auf den Bildern?','Wo spielt die Geschichte?','Was passiert auf jedem Bild?','Was ist am Anfang anders als am Ende?'])}`],
 mit:[{q:'Wir ordnen gemeinsam.',fig:(()=>{const g=GESCH[0];return `<div class="bfl">${[2,0,3,1].map(i=>bildH(g,i,125,false)).join('')}</div>`;})(),steps:['Welches Bild zeigt den Anfang? Woran erkennst du das?','Was passiert danach?','Wo gibt es ein Problem?','Wie geht die Geschichte aus?']}],
 ex:[
  {b:'Bilder ordnen',type:'bildreihe',icon:'sort',txt:'Reihenfolge legen',gen:m=>GESCH.map(g=>({type:'bildreihe',g,q:'Tippe die Bilder in der richtigen Reihenfolge an.',lob:'Richtig – so stimmt die Geschichte!'}))},
  {b:'Erzählt zu zweit',type:'sprechen',icon:'mit',gen:m=>[{type:'sprechen',fig:leiste(GESCH[0],90),frage:'Erzählt euch die Geschichte. Jedes Kind erzählt zu zwei Bildern.',satz:'Auf dem ersten Bild sieht man',beispiel:'ein Kind mit einem neuen Drachen.'}]}]},

/* ===== 2 Satz zum Bild ===== */
{t:'Ein Satz zum Bild',kurz:'Was passiert hier?',c:BC[1],sym:symTxt('Satz',70,17),
 ziel:['Ich schreibe zu jedem Bild einen passenden Satz.','Ich schreibe, was wirklich auf dem Bild passiert.'],
 impuls:{q:'Was passiert auf diesem Bild?',fig:bildH(GESCH[0],2,260),sub:'Sagt es in einem Satz.'},
 info:[`<div class="prompt">Zu jedem Bild ein Satz</div><div class="bfl">${GESCH[0].saetze.map((t,i)=>`<div style="text-align:center;max-width:300px">${bildH(GESCH[0],i,150)}<div style="font-size:26px;margin-top:8px">${t}</div></div>`).join('')}</div>`,
  merkBox('Schreibe, was auf dem Bild passiert. Wer? Was? Wo?')],
 ex:[
  {b:'Welcher Satz passt?',type:'choose',n:4,gen:m=>GESCH.flatMap(g=>g.saetze.map((r,i)=>{const o=shuffle([r,...take(g.falsch,2)]);return {type:'choose',q:`Welcher Satz passt zu Bild ${i+1}?`,fig:bildH(g,i,220),opts:o,ok:o.indexOf(r),lob:'Richtig – das passt zum Bild.',tipp:'Schau genau: Was passiert auf dem Bild?'};}))},
  {b:'Satz und Bild',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>{const g=G0();return [{q:'Schiebe jeden Satz zu seinem Bild.',karten:g.saetze.map((t,i)=>({t,k:'b'+i})),ziele:g.saetze.map((t,i)=>({k:'b'+i,fig:bildH(g,i,110,true)})),lob:'Richtig – alle Sätze passen!'}];}},
  {b:'Erzähle zu einem Bild',type:'sprechen',icon:'mit',gen:m=>{const g=G0(),i=rnd(g.bilder.length);return [{type:'sprechen',fig:bildH(g,i,220),frage:`Was passiert auf Bild ${i+1}? Erzähle in einem ganzen Satz.`,satz:'Auf dem Bild',beispiel:g.saetze[i].replace(/^./,c=>c.toLowerCase())}];}}]},

/* ===== 3 Satzanfänge ===== */
{t:'Satzanfänge',kurz:'Nicht immer „und dann“',c:BC[2],sym:symTxt('Dann',70,16),
 ziel:['Ich beginne meine Sätze unterschiedlich.','Ich weiß, welche Satzanfänge zum Anfang, zur Mitte und zum Ende passen.'],
 impuls:{q:'Was fällt euch auf?',fig:`<div class="einl" style="font-size:38px;width:auto;max-width:1100px">Mia hat einen Drachen. <mark>Und dann</mark> fliegt der Drachen. <mark>Und dann</mark> hängt er im Baum. <mark>Und dann</mark> holt ihn ein Nachbar.</div>`,sub:'Wie klingt die Geschichte schöner?'},
 info:[`<div class="prompt">Satzanfänge für deine Geschichte</div><div class="tbl vtab" style="flex-wrap:nowrap">${[['Anfang',ANF.anfang,'#2f8a5f'],['Mitte',ANF.mitte,'#2563a8'],['Ende',ANF.ende,'#c2407e']].map(([h,l,c])=>`<div style="--k:${c};min-width:0;flex:1"><h3>${h}</h3><p class="bsp" style="display:block;line-height:1.5">${l.join('<br>')}</p></div>`).join('')}</div>`,
  `<div class="prompt">So klingt es besser</div><div class="einl" style="font-size:38px;width:auto;max-width:1150px"><mark>Eines Tages</mark> hat Mia einen neuen Drachen. <mark>Dann</mark> fliegt der Drachen hoch in den Himmel. <mark>Plötzlich</mark> hängt er im Baum fest. <mark>Zum Glück</mark> holt ihn ein Nachbar herunter.</div>`],
 ex:[
  {b:'Anfang, Mitte oder Ende?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Wohin passt der Satzanfang?',cats:[{k:'a',n:'Anfang',c:'#2f8a5f'},{k:'m',n:'Mitte',c:'#2563a8'},{k:'e',n:'Ende',c:'#c2407e'}],
    items:shuffle([...ANF.anfang.map(t=>({t,k:'a'})),...take(ANF.mitte,4).map(t=>({t,k:'m'})),...ANF.ende.map(t=>({t,k:'e'}))]).map(x=>({...x,h:'Beginnt hier die Geschichte, geht sie weiter oder hört sie auf?'}))}]},
  {b:'Welcher Satzanfang passt?',type:'choose',n:4,gen:m=>{const g=G0(),n=g.bilder.length;return g.saetze.map((t,i)=>{const teil=i===0?'anfang':i===n-1?'ende':'mitte',r=pick(ANF[teil]),f=[pick(ANF[teil==='anfang'?'ende':'anfang']),pick(ANF[teil==='mitte'?'ende':'mitte'])];const o=shuffle([r,...f]);
    return {type:'choose',q:`Welcher Satzanfang passt zu Bild ${i+1}?`,fig:leiste(g,120,i),opts:o,ok:o.indexOf(r),lob:`Richtig: „${r} …“ passt ${teil==='anfang'?'zum Anfang':teil==='ende'?'zum Ende':'in die Mitte'}.`,tipp:'Ist das Bild am Anfang, in der Mitte oder am Ende?'};});}},
  {b:'Erzählkette',type:'erzaehlkette',icon:'stern',game:true,gen:m=>[{g:G0()}]}]},

/* ===== 4 Wie fühlt sich …? ===== */
{t:'Wie fühlt sich …?',kurz:'Gefühle erzählen',c:BC[3],sym:symTxt('😊',70,30),
 ziel:['Ich erkenne, wie sich jemand fühlt.','Ich schreibe Gefühle in meine Geschichte.'],
 impuls:{q:'Wie fühlt sich Mia hier?',fig:bildH(GESCH[0],2,260),sub:'Woran erkennt ihr das?'},
 info:[`<div class="prompt">Gefühlswörter</div><div class="vbsp" style="font-size:44px;flex-wrap:wrap;gap:16px 40px;justify-content:center;max-width:1300px">${Object.entries(GEF).map(([w,e])=>`<div><span class="emo" style="font-size:60px">${e}</span> ${w}</div>`).join('')}</div>`,
  `<div class="prompt">So schreibst du ein Gefühl</div><div class="einl" style="font-size:40px;width:auto;max-width:1150px">Der Drachen hängt im Baum. <mark>Mia ist traurig.</mark><br>Ein Nachbar holt den Drachen. <mark>Jetzt ist Mia erleichtert.</mark></div>`],
 ex:[
  {b:'Welches Gefühl?',type:'choose',n:4,gen:m=>GESCH.flatMap(g=>g.gefuehl.map((r,i)=>{const POS=['fröhlich','stolz','erleichtert','überrascht'],NEG=['traurig','wütend','ängstlich','müde'];const o=shuffle([r,...take(POS.includes(r)?NEG:POS,2)]);
    return {type:'choose',q:`Wie fühlt sich das Kind auf Bild ${i+1}?`,fig:bildH(g,i,220),opts:o,ok:o.indexOf(r),lob:`Richtig: ${r} ${GEF[r]}`,tipp:'Schau dir das Gesicht und die Situation an.'};}))},
  {b:'Gesicht und Wort',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>{const W=take(Object.entries(GEF),4);return [{q:'Welches Wort passt zum Gesicht?',karten:W.map(([w],i)=>({t:w,k:'g'+i})),ziele:W.map(([w,e],i)=>({k:'g'+i,fig:EMO(e,130)})),lob:'Richtig – alle Gefühle passen!'}];}},
  {b:'Warum?',type:'sprechen',icon:'mit',gen:m=>{const g=G0(),i=2;return [{type:'sprechen',fig:bildH(g,i,220),frage:'Wie fühlt sich das Kind? Warum?',satz:'Das Kind ist',beispiel:`${g.gefuehl[i]}, weil der Drachen im Baum hängt.`}];}}]},

/* ===== 5 Überschrift ===== */
{t:'Eine Überschrift finden',kurz:'Neugierig machen',c:BC[4],sym:symTxt('Ü',70,32),
 ziel:['Ich finde eine passende Überschrift.','Meine Überschrift macht neugierig und verrät nicht das Ende.'],
 impuls:{q:'Wie könnte die Geschichte heißen?',fig:leiste(GESCH[0],140),sub:'Sammelt Ideen.'},
 info:[`<div class="prompt">Eine gute Überschrift …</div>${sowie(['passt zur Geschichte,','macht neugierig,','verrät nicht das Ende,','ist kurz.'])}`,
  `<div class="prompt">Welche ist gut?</div><div class="tbl vtab" style="flex-wrap:nowrap">${GESCH[0].titel3.map(([t,a,w])=>`<div style="--k:${a==='gut'?'#2f8a5f':'#c2407e'};min-width:0;flex:1"><h3>${a==='gut'?'👍':'👎'}</h3><p class="bsp" style="display:block">${t}</p><p style="font-size:24px">${w}</p></div>`).join('')}</div>`],
 ex:[
  {b:'Welche Überschrift ist gut?',type:'choose',n:1,gen:m=>GESCH.map(g=>{const o=shuffle(g.titel3.map(x=>x[0])),r=g.titel3.find(x=>x[1]==='gut')[0];return {type:'choose',q:'Welche Überschrift ist am besten?',fig:leiste(g,120),opts:o,ok:o.indexOf(r),lob:'Richtig – sie macht neugierig.',tipp:'Welche verrät nicht alles und passt trotzdem?'};})},
  {b:'Erfindet Überschriften',type:'sprechen',icon:'mit',gen:m=>[{type:'sprechen',fig:leiste(GESCH[0],110),frage:'Erfindet zu zweit eine Überschrift, die neugierig macht.',satz:'Unsere Überschrift heißt:',beispiel:'„Ein Drachen will nicht landen“.'}]}]},

/* ===== 6 Das Ende fehlt ===== */
{t:'Das Ende fehlt',kurz:'Wie geht es aus?',c:BC[5],sym:symTxt('?',70,34),
 ziel:['Ich denke mir ein passendes Ende aus.','Mein Ende passt zum Problem in der Geschichte.'],
 impuls:{q:'Wie könnte die Geschichte enden?',fig:`<div class="bfl">${[0,1,2].map(i=>bildH(GESCH[0],i,150)).join('')}<div class="bfb" style="height:150px;width:200px"><b class="bfnr">4</b><span class="bfp" style="font-size:80px">❓</span></div></div>`,sub:'Was ist das Problem? Wie wird es gelöst?'},
 info:[`<div class="prompt">Ein gutes Ende …</div>${sowie(['löst das Problem,','passt zu den anderen Bildern,','sagt, wie sich die Personen am Ende fühlen.'])}`],
 ex:[
  {b:'Welches Ende passt?',type:'choose',n:1,gen:m=>GESCH.map(g=>{const [r,f]=g.ende,o=shuffle([r,...f]);return {type:'choose',q:'Welches Ende passt zur Geschichte?',fig:`<div class="bfl">${[0,1,2].map(i=>bildH(g,i,130)).join('')}<div class="bfb" style="height:130px;width:173px"><b class="bfnr">4</b><span class="bfp" style="font-size:70px">❓</span></div></div>`,opts:o,ok:o.indexOf(r),lob:'Richtig – das löst das Problem.',tipp:'Was ist das Problem? Welches Ende löst es?'};})},
  {b:'Erfindet ein Ende',type:'sprechen',icon:'mit',gen:m=>[{type:'sprechen',fig:`<div class="bfl">${[1,2].map(i=>bildH(GESCH[0],i,120)).join('')}</div>`,frage:'Erfindet zu zweit ein anderes Ende für die Geschichte.',satz:'Zum Schluss',beispiel:'klettert Mias großer Bruder auf den Baum und holt den Drachen.'}]}]}
];

const PR={titel:'Zu einer Bildfolge erzählen',untertitel:'Deutsch · Klasse 2',farbe:'#7b4fc4',key:'bildfolge',wahl:[],wahlText:'Erzählen:',
 mehrHinweis:'Grundgerüst – die Bildgeschichten kommen noch dazu.',themen:BTHEMEN};
