/* Kleine Übungs-Maschine: Runden mit Aufgaben, Rückmeldung, Punkte */
const UE={liste:[],k:0,ok:0,erster:true,gen:null};
function runde(gen,n=8){UE.gen=gen;UE.liste=gen(n);UE.k=0;UE.ok=0;zeigeAufgabe();}
function weiter(ms=1500){setTimeout(()=>{UE.k++;zeigeAufgabe();},ms);}
function zeigeAufgabe(){const a=UE.liste[UE.k],m=$('aufg');UE.erster=true;
  $('zaehl').innerHTML=a?UE.liste.map((x,i)=>`<i class="${i<UE.k?'f':''}${i===UE.k?' j':''}"></i>`).join(''):'';
  if(!a){m.innerHTML=`<div class="prompt">${UE.ok} von ${UE.liste.length} beim ersten Versuch richtig! 🎉</div><button class="btn prim" id="nochmal">Neue Runde</button>`;$('nochmal').onclick=()=>runde(UE.gen,UE.liste.length);return;}
  a.zeig(m);}
function richtig(msg){if(UE.erster)UE.ok++;const f=$('afb');if(f){f.className='fb ok';f.innerHTML=msg||'Richtig!';}weiter(msg&&msg.length>30?2400:1500);}
function falsch(el,msg){UE.erster=false;if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');}const f=$('afb');if(f){f.className='fb no';f.innerHTML=msg||'Probier es noch einmal.';}}
/* Auswahl-Aufgabe */
function wahlAufgabe({q,fig='',opts,ok,lob,tipp,gross}){const okL=Array.isArray(ok)?ok:[ok];return {zeig(m){
  m.innerHTML=`<div class="prompt">${q}</div>${fig}<div class="optz">${opts.map((o,i)=>`<button class="opt${gross?' gr':''}" data-i="${i}">${o}</button>`).join('')}</div><div class="fb" id="afb"></div>`;
  m.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(okL.includes(+b.dataset.i)){b.classList.add('right');m.querySelectorAll('.opt').forEach(x=>x.onclick=null);richtig(lob);}else{b.classList.add('wrong');falsch(b,tipp);}});}};}
