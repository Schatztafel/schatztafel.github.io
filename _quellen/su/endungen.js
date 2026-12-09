/* ===== Nomen mit Endungen – Deutsch, für alle Klassen (Wunsch 09.12.) =====
   Jetzt: -chen und -lein (Verkleinerung, immer „das“, oft Umlaut). Später: -heit, -keit, -ung.
   Wörter: Umlaut als [neu|alt], z. B. H[ü|u]ndchen. */
/*BASIS*/
const EF={klein:'#2f8a5f',heit:'#8a6a2f',ung:'#3d6fb0'};
/* [Begleiter, Nomen, verkleinert, Bild, mehr] */
const KL=[['der','Hund','H[ü|u]ndchen','🐶'],['die','Katze','K[ä|a]tzchen','🐱'],['der','Baum','B[äu|au]mchen','🌳'],['das','Haus','H[äu|au]schen','🏠'],
 ['die','Maus','M[äu|au]schen','🐭'],['der','Hase','H[ä|a]schen','🐰'],['der','Hut','H[ü|u]tchen','🎩'],['die','Blume','Bl[ü|u]mchen','🌸'],
 ['der','Ball','B[ä|a]llchen','⚽'],['das','Brot','Br[ö|o]tchen','🍞'],['der','Vogel','V[ö|o]gelchen','🐦'],['das','Buch','B[ü|u]chlein','📖'],
 ['der','Korb','K[ö|o]rbchen','🧺'],['das','Glas','Gl[ä|a]schen','🥛'],['der','Zahn','Z[ä|a]hnchen','🦷'],['die','Nase','N[ä|a]schen','👃'],
 ['das','Schaf','Sch[ä|a]fchen','🐑'],['die','Hand','H[ä|a]ndchen','✋'],['der','Fuß','F[ü|u]ßchen','🦶'],['die','Wurst','W[ü|u]rstchen','🌭'],
 ['die','Tasse','T[ä|a]sschen','☕'],['der','Bär','Bärchen','🐻'],['der','Fisch','Fischchen','🐟'],['der','Stern','Sternchen','⭐'],
 ['das','Herz','Herzchen','❤️'],['das','Schwein','Schweinchen','🐷'],['die','Tür','Türchen','🚪'],['das','Bett','Bettchen','🛏️'],
 ['die','Ente','Entlein','🦆'],['das','Licht','Lichtlein','🕯️'],['die','Biene','Bienchen','🐝'],['der','Tisch','Tischlein',''],
 ['der','Topf','T[ö|o]pfchen','',1],['der','Kopf','K[ö|o]pfchen','',1],['der','Bruder','Br[ü|u]derlein','',1],['der','Bach','B[ä|a]chlein','',1],['die','Kappe','K[ä|a]ppchen','🧢',1]];
const KLm=m=>KL.filter(x=>!x[4]||m);
const kNeu=k=>k.replace(/\[([^|\]]+)\|[^\]]+\]/g,'$1');          /* Hündchen */
const kMark=k=>k.replace(/\[([^|\]]+)\|[^\]]+\]/g,'<b class="mkw">$1</b>').replace(/(chen|lein)$/,'<b class="mkw">$1</b>');
const kEnd=k=>kNeu(k).replace(/(chen|lein)$/,'<b class="mkw">$1</b>');
const mitU=L=>L.filter(x=>/\[/.test(x[2]));
const ohneE=L=>L.filter(x=>/e$/.test(x[1]));
const pfeilZ=(a,b,g=64)=>`<div class="vbsp" style="font-size:${g}px;gap:24px"><div>${a}</div><span class="pfeil">→</span><div>${b}</div></div>`;
const zwerg=(x,g=64)=>pfeilZ(`<span style="font-weight:400">${x[0]}</span> ${x[1]}`,`<span style="font-weight:400">das</span> ${kMark(x[2])}`,g);
const groesse=(e,g)=>e?`<span class="emo" style="font-size:${g}px;line-height:1">${e}</span>`:'';

const ETHEMEN=[
/* ===== 1 -chen und -lein ===== */
{t:'-chen und -lein',kurz:'Aus groß wird klein',c:EF.klein,sym:symTxt('chen',70,17),
 ziel:['Ich mache Nomen klein mit -chen oder -lein.','Ich weiß: Der Begleiter ist dann immer das.','Ich weiß: Oft wird aus a, o, u, au dann ä, ö, ü, äu.'],
 zielMehr:['Ich weiß: Das e am Ende fällt weg (Katze – Kätzchen).'],
 impuls:{q:'Ein großes Haus – und ein ganz kleines?',fig:`<div class="zfig" style="align-items:flex-end;gap:70px"><div style="text-align:center">${groesse('🏠',170)}<div class="lw" style="font-size:64px"><span style="font-weight:400">das</span> Haus</div></div><div style="text-align:center">${groesse('🏠',70)}<div class="lw" style="font-size:64px"><span style="font-weight:400">das</span> ???</div></div></div>`,sub:'Wie heißt das kleine Haus? Was ist am Wort anders?'},
 info:[kasten(EF.klein,symTxt('chen',92,17),'Nomen mit Endung','-chen und -lein machen Nomen klein',`${pfeilZ('Tisch','Tisch<b class="lf">chen</b>')}${pfeilZ('Buch','Büch<b class="lf">lein</b>')}<div class="sub" style="margin:0">Aus einem Riesen-Wort wird ein Zwergen-Wort.</div>`),
  kasten(EF.klein,symTxt('das',92,22),'Begleiter','Immer das!',`<div style="display:grid;grid-template-columns:auto auto auto;gap:4px 26px;align-items:center;font-size:56px;font-weight:700;line-height:1.25">${[KL[0],KL[1],KL[3]].map(x=>`<div style="text-align:right"><span style="font-weight:400">${x[0]}</span> ${x[1]}</div><span class="pfeil" style="font-size:50px">→</span><div><span style="font-weight:400">das</span> ${kMark(x[2])}</div>`).join('')}</div><div class="merk" style="margin-top:4px"><span class="lbl">MERKE</span>Mit -chen oder -lein heißt der Begleiter immer das.</div>`),
  kasten(EF.klein,symTxt('ä',92,32),'Pünktchen','Oft kommen Pünktchen dazu',`<div class="vbsp" style="font-size:54px;flex-wrap:wrap;gap:14px 46px;justify-content:center"><div>H<b class="lf">a</b>se → H<b class="lf">ä</b>schen</div><div>Br<b class="lf">o</b>t → Br<b class="lf">ö</b>tchen</div><div>H<b class="lf">u</b>t → H<b class="lf">ü</b>tchen</div><div>H<b class="lf">au</b>s → H<b class="lf">äu</b>schen</div></div><div class="sub" style="margin:0">Wie beim Ableiten: Häuschen kommt von Haus – darum schreibst du äu.</div>`),
  {mehr:true,html:kasten(EF.klein,symTxt('e',92,34),'Mehr wissen','Das e am Ende fällt weg',`${pfeilZ('Katz<b class="lf">e</b>','Kätzchen',56)}${pfeilZ('Blum<b class="lf">e</b>','Blümchen',56)}<div class="sub" style="margin:0">Nach ch klingt -lein besser: Buch → Büchlein, Bach → Bächlein.<br>In Märchen hört man -chen und -lein oft: Rotkäppchen, Tischlein deck dich.</div>`)}],
 mit:[{q:'Der Ball wird ganz klein.',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('⚽',110)}<div class="lw" style="font-size:90px"><span style="font-weight:400">der</span> Ball</div></div>`,steps:['Wir hängen -chen an: Ball-chen.','Aus a wird ä: Bällchen.','Der Begleiter ist immer das: das Bällchen.']},
  {q:'Und die Maus?',fig:`<div class="zfig" style="align-items:center;gap:28px">${EMO('🐭',110)}<div class="lw" style="font-size:90px"><span style="font-weight:400">die</span> Maus</div></div>`,steps:['Wir hängen -chen an: Maus-chen.','Aus au wird äu: Mäuschen.','Und der Begleiter? Immer das: das Mäuschen.']}],
 ex:[
  {b:'Mit Pünktchen?',type:'choose',n:8,gen:m=>take(mitU(KLm(m)),8).map(([a,g,k,e])=>{const [,neu,alt]=k.match(/\[([^|\]]+)\|([^\]]+)\]/);const o=shuffle([neu,alt]);
    return {type:'choose',q:'Was fehlt im kleinen Wort?',fig:`<div class="zfig" style="align-items:center;gap:22px">${groesse(e,90)}<div class="lw" style="font-size:70px"><span style="font-weight:400">${a}</span> ${g}</div><span class="pfeil" style="font-size:56px">→</span>${gap('das '+k.replace(/\[[^\]]+\]/,'_'),86)}</div>`,opts:o,ok:o.indexOf(neu),
     lob:`Richtig: das ${kNeu(k)}.`,tipp:`Bei -chen und -lein wird aus ${alt} oft ${neu}.`};})},
  {b:'Welcher Begleiter?',type:'choose',n:8,gen:m=>{const W=take(KLm(m).filter(x=>x[3]),8);return W.map((x,i)=>{const klein=i%2===0||x[0]==='das';const art=klein?'das':x[0],wort=klein?kNeu(x[2]):x[1],o=['der','die','das'];
    return {type:'choose',q:'der, die oder das?',fig:`<div class="zfig" style="align-items:center;gap:26px">${groesse(x[3],klein?70:120)}${gap('_ '+wort,96)}</div>`,opts:o,ok:o.indexOf(art),lob:`Richtig: ${art} ${wort}.`,tipp:klein?'Das Wort endet mit -chen oder -lein. Dann heißt es immer …':'Ist das ein großes oder ein kleines Wort?'};});}},
  {b:'Riese oder Zwerg?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>{const W=take(KLm(m),10);return [{q:'Ist das ein Riesen-Wort oder ein Zwergen-Wort?',cats:[{k:'r',n:'Riese: groß',c:'#b8730a'},{k:'z',n:'Zwerg: klein',c:EF.klein}],
    items:shuffle(W.map((x,i)=>i%2?{t:x[1],k:'r'}:{t:kNeu(x[2]),k:'z'})).map(x=>({...x,h:'Hat das Wort -chen oder -lein am Ende?'}))}];}},
  {b:'Groß und klein',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>{const W=take(KLm(m),4);return [{q:'Schiebe das kleine Wort zum großen Wort.',karten:W.map((x,i)=>({t:'das '+kNeu(x[2]),k:'z'+i})),ziele:W.map((x,i)=>({k:'z'+i,txt:x[0]+' '+x[1]})),lob:'Richtig – alle Paare stimmen!'}];}},
  {b:'Kleine Nomen finden',type:'tap',icon:'tap',n:5,gen:m=>take([
    ['Das','Kätzchen','schläft','im','Körbchen.'],['Im','Häuschen','wohnt','ein','Mäuschen.'],['Ein','Bienchen','sitzt','auf','dem','Blümchen.'],
    ['Das','Häschen','frisst','ein','Möhrchen.'],['Hinter','dem','Türchen','liegt','ein','Sternchen.'],['Das','Vögelchen','singt','ein','Liedchen.'],
    ['Das','Entlein','schwimmt','im','See.'],['Es','gibt','ein','Brötchen','mit','Würstchen.']],5).map(ws=>{const end=ws[ws.length-1].slice(-1);
    const toks=ws.map((w,i)=>{const t=i===ws.length-1?w.slice(0,-1):w;return {w:t,k:'',hit:/(chen|lein)$/.test(t)};});
    return {type:'tap',q:'Tippe alle Nomen mit -chen oder -lein an.',toks,end,farbe:EF.klein,lob:'Richtig – alle kleinen Nomen gefunden!'};})},
  {b:'Welches Wort ist richtig?',type:'choose',n:6,mehr:true,gen:m=>take(ohneE(mitU(KL)),6).map(([a,g,k,e])=>{const r=kNeu(k),f1=g+'chen',f2=kNeu(k).replace(/(chen|lein)$/,'e$1');const o=shuffle([r,f1,f2]);
    return {type:'choose',q:`${a} ${g} – und ganz klein?`,fig:`<div class="zfig" style="align-items:center;gap:26px">${groesse(e,110)}${gap('das ___',96)}</div>`,opts:o,ok:o.indexOf(r),lob:`Richtig: das ${r}.`,tipp:'Das e am Ende fällt weg – und oft kommen Pünktchen dazu.'};})},
  {b:'Riese und Zwerg',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={r:{n:'Riese',c:'#b8730a',emo:'🙌',bew:'ganz groß machen'},z:{n:'Zwerg',c:EF.klein,emo:'🧎',bew:'ganz klein machen'}};
    const s={L,frage:'Lest das Wort: Riese oder Zwerg? Macht euch groß oder klein!',items:[]};
    s.neu=()=>{const W=shuffle(KLm(m).filter(x=>x[3]));s.items=ohneDoppel(['r','z'],10).map((k,i)=>{const x=W[i%W.length];const wort=k==='r'?x[1]:kNeu(x[2]);
      return {k,fig:`<div class="zfig" style="align-items:center;gap:24px">${groesse(x[3],90)}<div class="lw" style="font-size:100px;white-space:nowrap">${wort}</div></div>`,
       loes:`<div class="zfig" style="align-items:center;gap:24px">${groesse(x[3],k==='r'?120:60)}<div class="lw" style="font-size:100px;white-space:nowrap"><span style="font-weight:400">${k==='r'?x[0]:'das'}</span> ${k==='r'?wort:kEnd(x[2])}</div></div>`};});};
    s.neu();return [s];}}]},
/* ===== 2 -heit, -keit, -ung (folgt) ===== */
{t:'-heit, -keit, -ung',kurz:'Nomen erkennen',c:EF.heit,sym:symTxt('ung',70,22),bald:true}
];

const PR={titel:'Nomen mit Endungen',untertitel:'Deutsch · Klasse 2–4',farbe:'#2f8a5f',key:'endungen',wahl:[],wahlText:'Wörter:',
 mehrHinweis:'„Mehr wissen“ zeigt schwierigere Wörter und Zusatzseiten.',themen:ETHEMEN};
