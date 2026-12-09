/* ===== Gemeinsame Bausteine der Deutsch-Präsentationen (FRESCH, Merkwörter, Nomen mit Endungen …) =====
   Wird von build.py an der Markierung „BASIS“ eingesetzt. */
const SC={schw:'#7b4fc4',verl:'#b8730a',abl:'#18766d',kurz:'#2563a8',merk:'#c2407e',gross:'#3f7d20',mix:'#56657a'};
const SN={schw:'Silbenschwingen',verl:'Verlängern',abl:'Ableiten',kurz:'Kurzer Selbstlaut',merk:'Merkwort',gross:'Großschreibung'};
const SYM={
 schw:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><path d="M14 22q0 19 8 19t8-11q0 11 8 11t8-19" fill="none" stroke="#1f2328" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 verl:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><path d="M14 23q0 16 8 16t8-9h9" fill="none" stroke="#1f2328" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M37 22l11 8-11 8z" fill="#1f2328"/></svg>',
 abl:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><path d="M38 11L25 28h11L24 43" fill="none" stroke="#1f2328" stroke-width="5" stroke-linejoin="miter"/><path d="M15 52l3-14 10 8z" fill="#1f2328"/></svg>',
 merk:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><path d="M18 42V18l12 14 12-14v24" fill="none" stroke="#1f2328" stroke-width="5.5" stroke-linejoin="miter"/></svg>',
 kurz:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><path d="M17 16.5l4.3 8 4.4-8 4.3 8 4.3-8 4.4 8 4.3-8V33H17z" fill="none" stroke="#1f2328" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="30" cy="43.5" r="3.9" fill="#1f2328"/></svg>',
 gross:'<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><text x="24" y="41" text-anchor="middle" font-family="AndikaL,Andika,Arial,sans-serif" font-weight="700" font-size="24.5" fill="#1f2328">Aa</text><path d="M40.6 18a4.4 4.4 0 1 1 6 4.1c-1.5.7-2.1 1.5-2.1 3.1v1.2" fill="none" stroke="#1f2328" stroke-width="3" stroke-linecap="round"/><circle cx="44.5" cy="31" r="1.9" fill="#1f2328"/></svg>'};
const sym=(k,g=60)=>SYM[k].replace('<svg ',`<svg width="${g}" height="${g}" aria-hidden="true" `);
const ohneDoppel=(a,n)=>{let r=[];while(r.length<n){const x=shuffle(a);r=r.concat(x[0]===r[r.length-1]?x.reverse():x);}return r.slice(0,n);};
/* Lückenwörter: „_“ ist die Lücke */
const gap=(s,g=110)=>`<div class="lw" style="font-size:${g}px">${s.replace(/_+/g,m=>`<span class="lk" style="min-width:${(.55*m.length+.1).toFixed(2)}em"></span>`)}</div>`;
const fill=(s,x)=>s.replace(/_+/g,`<b class="lf">${x}</b>`);
const EMO=(e,g=120)=>`<span class="emo" style="font-size:${g}px;line-height:1">${e}</span>`;
/* Silbenbögen */
const SILF=['#1f5fbf','#d64535'];
const silbenBild=(sil,g=110,bunt=true)=>`<div class="silw" style="font-size:${g}px">${sil.map((x,i)=>`<span class="sil"><span style="color:${bunt?SILF[i%2]:'inherit'}">${x}</span><svg viewBox="0 0 100 26" preserveAspectRatio="none" aria-hidden="true"><path d="M5 4Q50 34 95 4" fill="none" stroke="${SILF[i%2]}" stroke-width="5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>`).join('')}</div>`;
/* kurz (Punkt) oder lang (Strich) unter dem Selbstlaut: „So.nne“ = Punkt nach o, „Ro-se“ = Strich nach o */
const markWort=(s,g=96)=>`<div class="lw mk" style="font-size:${g}px">${s.replace(/(.)([.\-])/g,(m,v,z)=>`<span class="vk ${z==='.'?'kurz':'lang'}">${v}</span>`)}</div>`;


/* ---------- eigene Übungen und Spiele ---------- */
const EXTRA_T={
 /* Silbenbögen setzen */
 silben:s=>{const w=s.sil.join(''),ch=[...w],soll=new Set();let p=0;s.sil.slice(0,-1).forEach(x=>{p+=[...x].length;soll.add(p);});const on=new Set();
  const draw=()=>{$('sw').innerHTML=ch.map((c,i)=>(i?`<button class="sg${on.has(i)?' on':''}" data-i="${i}" aria-label="Silbengrenze"></button>`:'')+`<span>${esc(c)}</span>`).join('');
    $('sw').querySelectorAll('.sg').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;on.has(i)?on.delete(i):on.add(i);draw();say();});};
  return {html:`<div class="prompt">${s.q||'Schwinge das Wort. Tippe zwischen die Buchstaben, wo eine neue Silbe beginnt.'}</div><div class="sw" id="sw"></div><div id="swL"></div>`,mount:draw,
   check(){const fehl=[...soll].filter(i=>!on.has(i)),zuviel=[...on].filter(i=>!soll.has(i));
     if(!fehl.length&&!zuviel.length){$('sw').hidden=true;$('swL').innerHTML=silbenBild(s.sil,120);return [true,`Richtig: ${s.sil.join(' – ')} · ${s.sil.length} ${s.sil.length===1?'Silbe':'Silben'}`];}
     $('sw').querySelectorAll('.sg').forEach(b=>{if(zuviel.includes(+b.dataset.i))b.classList.add('bad');});
     return [false,s.sil.length===1&&!on.size?'Prüfe noch einmal.':zuviel.length?'Ein Strich passt nicht. Schwinge noch einmal langsam.':`Es fehlt noch ${fehl.length===1?'eine Silbengrenze':fehl.length+' Silbengrenzen'}.`];},
   solve(){$('sw').hidden=true;$('swL').innerHTML=silbenBild(s.sil,120);}};},
 /* Spiel: Silben-Hüpfen */
 huepfen:s=>{let k=0,auf=false;
  const zeig=()=>{const sil=s.items[k];$('hN').textContent=sil?`Wort ${k+1} von ${s.items.length}`:'';
    if(!sil){$('hW').innerHTML='<b style="font-size:80px">Geschafft! 🎉</b>';$('hB').textContent='↺ Neue Runde';$('hZ').textContent='';return;}
    $('hW').innerHTML=`<div class="silw hpf" style="font-size:140px">${sil.join('')}</div>`;$('hZ').textContent='';$('hB').textContent='👟 Silben zeigen';auf=false;};
  return {html:`<div class="hpw"><div class="wbtop"><span id="hN"></span></div><div class="prompt" style="margin:0">Sprecht das Wort und hüpft bei jeder Silbe einmal!</div>
      <div class="hpbox" id="hW"></div><div class="hpz" id="hZ"></div><button class="btn prim" id="hB"></button></div>`,
   mount(){zeig();$('hB').onclick=()=>{const sil=s.items[k];if(!sil){s.neu();k=0;zeig();return;}
     if(!auf){auf=true;$('hW').innerHTML=silbenBild(sil,140);const sp=[...$('hW').querySelectorAll('.sil')];sp.forEach((e,i)=>{e.style.opacity='0';later(()=>{e.style.transition='opacity .25s';e.style.opacity='1';},350+i*650);});
       later(()=>{$('hZ').innerHTML=`${'👟'.repeat(sil.length)} <b>${sil.length} ${sil.length===1?'Sprung':'Sprünge'}</b>`;},350+sil.length*650);$('hB').textContent='Nächstes Wort ▶';}
     else{k++;zeig();}};},noCheck:true};},
 /* Spiel: Ruf-Blitz (Verlängern, Ableiten) mit Einstellungen */
 rufblitz:s=>{const K='fresch-rb-'+s.id,ZEITEN=[2,2.5,3,4,5,6,8,10],ANZ=['5','10','15','20','alle'];
  const D={arten:s.arten.filter(x=>x.std).map(x=>x.k),stufe:MEHR?'1':'0',t:5,auto:'auto',ruf:'an',anz:'10',folge:'mix',eigen:''};
  let S={...D};try{const g=JSON.parse(localStorage.getItem(K)||'{}');if(g&&typeof g==='object')Object.assign(S,g);}catch(e){}
  if(!Array.isArray(S.arten))S.arten=D.arten;
  const sp=()=>{try{localStorage.setItem(K,JSON.stringify(S));}catch(e){}};
  let items=[],k=0,lauf=false,lauft=0,offen=false;
  const eigene=()=>{const ok=[],bad=[];String(S.eigen||'').split('\n').map(z=>z.trim()).filter(Boolean).forEach(z=>{const it=s.eigen(z);it?ok.push(it):bad.push(z);});return {ok,bad};};
  const baue=()=>{const st=S.stufe==='b'?[0,1]:[+S.stufe],T={};
    s.arten.forEach(x=>{if(!S.arten.includes(x.k))return;const L=x.k==='e'?eigene().ok:st.flatMap(i=>x.pool(i));const seen=new Set();T[x.k]=shuffle(L.filter(y=>!seen.has(y.f)&&seen.add(y.f))).map(y=>({...y,art:x.k}));});
    const ks=Object.keys(T).filter(x=>T[x].length),gesamt=ks.reduce((n,x)=>n+T[x].length,0),n=S.anz==='alle'?gesamt:Math.min(+S.anz,gesamt);let L=[],r=0;
    while(L.length<n){const x=ks[r%ks.length];if(T[x].length)L.push(T[x].shift());r++;if(r>n*ks.length+50)break;}
    items=S.folge==='art'?s.arten.flatMap(x=>L.filter(y=>y.art===x.k)):shuffle(L);k=0;};
  const artName=x=>s.arten.find(y=>y.k===x).n;
  const PAAR={d:'d oder t',t:'d oder t',b:'b oder p',p:'b oder p',g:'g oder k',k:'g oder k','ä':'ä oder e','e':'ä oder e','Ä':'Ä oder E','äu':'äu oder eu','eu':'äu oder eu','Äu':'Äu oder Eu'};
  const kurzInfo=()=>`${S.arten.length?S.arten.map(artName).join(', '):'keine Wörter gewählt'} · ${{'0':'Klasse 1–2','1':'Klasse 3–4',b:'Klasse 1–4'}[S.stufe]} · ${String(S.t).replace('.',',')} s · ${S.anz==='alle'?'alle':S.anz} Wörter · ${S.auto==='auto'?'automatisch':'von Hand'}`;
  const chip=(key,v,txt,multi)=>{const an=multi?S[key].includes(v):String(S[key])===String(v);return `<button class="wb" data-key="${key}" data-v="${v}"${multi?' data-multi="1"':''} aria-pressed="${an}" style="--k:var(--c);height:52px;font-size:23px;padding:0 14px"><i></i>${txt}</button>`;};
  const zeigeStart=()=>{lauf=false;lauft++;$('rbSet').hidden=true;$('rbRun').hidden=true;$('rbStart').hidden=false;$('rbInfo').textContent=kurzInfo();
    const e=eigene();$('rbStartWarn').textContent=S.arten.includes('e')&&e.bad.length?`⚠ ${e.bad.length} eigene ${e.bad.length===1?'Zeile':'Zeilen'} nicht erkannt – siehe Einstellungen.`:'';$('rbGo').disabled=!S.arten.length;};
  const zeigeSet=()=>{lauf=false;lauft++;$('rbStart').hidden=true;$('rbRun').hidden=true;$('rbSet').hidden=false;
    $('rbSet').innerHTML=`<div class="rbset"><div>
      <h3>Welche Wörter?</h3><div class="reihe">${s.arten.map(x=>chip('arten',x.k,x.n+(x.mehr?' <small>(Kl. 3–4)</small>':''),true)).join('')}</div>
      <h3>Wörter für</h3><div class="reihe">${chip('stufe','0','Klasse 1–2')}${chip('stufe','1','Klasse 3–4')}${chip('stufe','b','beide')}</div>
      <h3>Eigene Wörter <small>– ein Paar pro Zeile</small></h3><textarea class="rbeigen" id="rbE" spellcheck="false" placeholder="${s.beispiel}">${esc(S.eigen||'')}</textarea><div class="rbhinw" id="rbEH"></div>
    </div><div>
      <h3>Zeit pro Wort</h3><div class="reihe">${ZEITEN.map(z=>chip('t',z,String(z).replace('.',',')+' s')).join('')}</div>
      <h3>Ablauf</h3><div class="reihe">${chip('auto','auto','automatisch')}${chip('auto','hand','von Hand')}</div>
      <h3>Ruf-Zeichen 📣</h3><div class="reihe">${chip('ruf','an','an')}${chip('ruf','aus','aus')}</div>
      <h3>Anzahl</h3><div class="reihe">${ANZ.map(z=>chip('anz',z,z)).join('')}</div>
      <h3>Reihenfolge</h3><div class="reihe">${chip('folge','mix','gemischt')}${chip('folge','art','nach Wortart')}</div>
    </div></div><button class="btn prim" id="rbFertig">✓ Fertig</button>`;
    const hinw=()=>{const e=eigene(),h=$('rbEH');if(!S.eigen.trim()){h.innerHTML=s.hilfe;return;}h.innerHTML=`${e.ok.length?`✓ ${e.ok.length} erkannt`:''}${e.bad.length?` · <b>⚠ nicht erkannt:</b> ${e.bad.map(esc).join(' · ')} – den schwierigen Buchstaben in [ ] setzen, z. B. Hau[s] – Häuser`:''}`;};
    const ruf=()=>{main.querySelectorAll('.wb[data-key="ruf"]').forEach(b=>b.disabled=S.auto!=='auto');};
    main.querySelectorAll('#rbSet .wb').forEach(b=>b.onclick=()=>{const key=b.dataset.key,v=b.dataset.v;
      if(b.dataset.multi){S[key]=S[key].includes(v)?S[key].filter(x=>x!==v):[...S[key],v];b.setAttribute('aria-pressed',String(S[key].includes(v)));}
      else{S[key]=key==='t'?+v:v;main.querySelectorAll(`#rbSet .wb[data-key="${key}"]`).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));}
      if(key==='arten'&&v==='e'&&S.arten.includes('e'))$('rbE').focus();sp();ruf();});
    $('rbE').oninput=()=>{S.eigen=$('rbE').value;if(S.eigen.trim()&&!S.arten.includes('e')){S.arten=[...S.arten,'e'];main.querySelector('#rbSet .wb[data-v="e"]').setAttribute('aria-pressed','true');}sp();hinw();};
    hinw();ruf();$('rbFertig').onclick=zeigeStart;};
  const knopf=()=>{const hand=S.auto==='hand';$('rbS').hidden=hand;$('rbH').hidden=!hand;$('rbS').textContent=k>=items.length?'↺ Neue Runde':lauf?'⏸ Pause':'▶ Weiter';};
  const zeig=()=>{const it=items[k],tok=++lauft;$('rbB').style.transition='none';$('rbB').style.width='100%';$('rbM').classList.remove('jetzt');$('rbM').hidden=true;$('rbA').innerHTML='';
    if(!it){$('rbP').style.visibility='hidden';$('rbF').innerHTML='<b style="font-size:70px">Geschafft! 🎉</b>';$('rbN').textContent='';lauf=false;offen=false;$('rbH').textContent='↺ Neue Runde';knopf();return;}
    $('rbN').textContent=`Wort ${k+1} von ${items.length}`;const pt=it.paar||PAAR[it.l]||'';$('rbP').textContent=pt?pt+'?':'';$('rbP').style.visibility=pt?'':'hidden';$('rbF').innerHTML=gap(it.f,it.f.length>14?80:100);offen=false;
    if(S.auto==='hand'){$('rbZ').style.visibility='hidden';$('rbH').textContent='📣 Auflösen';knopf();return;}
    $('rbZ').style.visibility='';const z=S.t*1000,vor=700;
    if(S.ruf==='an'){$('rbM').style.left=(Math.min(.5,Math.max(.04,vor/z))*100)+'%';$('rbM').hidden=false;}
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(tok!==lauft)return;$('rbB').style.transition=`width ${z}ms linear`;$('rbB').style.width='0%';}));
    if(S.ruf==='an')later(()=>{if(tok===lauft)$('rbM').classList.add('jetzt');},z-vor);
    later(()=>{if(tok!==lauft)return;aufl();later(()=>{if(tok!==lauft)return;k++;if(lauf)zeig();else knopf();},3200);},z);};
  const aufl=()=>{const it=items[k];if(!it)return;offen=true;$('rbM').classList.remove('jetzt');$('rbM').hidden=true;$('rbF').innerHTML=`<div class="lw" style="font-size:${it.f.length>14?80:100}px">${fill(it.f,it.l)}</div>`;$('rbA').innerHTML=it.a?`📣 ${fill(it.a,it.l)}`:'';};
  return {html:`<div class="wbw">
      <div id="rbStart" class="rbstart"><div class="prompt">${s.titel}</div><div class="wbprobe">${s.frage}</div><div class="rbinfo" id="rbInfo"></div><div class="rbwarn" id="rbStartWarn"></div>
        <div class="schalter"><button class="btn prim" id="rbGo">▶ Start</button><button class="btn" id="rbEin">⚙️ Einstellungen</button></div></div>
      <div id="rbSet" hidden></div>
      <div id="rbRun" hidden class="rbrun"><div class="wbtop"><span id="rbN"></span><button class="btn small" id="rbStop">⚙️ Einstellungen</button></div>
        <div class="rbpaar" id="rbP"></div><div class="bbf rbf" id="rbF"></div><div class="rbzeit" id="rbZ"><div class="wbbar"><i id="rbB"></i></div><div class="rbruf" id="rbM" hidden><span>📣</span></div></div>
        <div class="rba" id="rbA"></div><div class="wbprobe">${s.frage}</div><div class="schalter"><button class="btn prim" id="rbS"></button><button class="btn prim" id="rbH" hidden></button></div></div></div>`,
   mount(){zeigeStart();$('rbEin').onclick=zeigeSet;$('rbStop').onclick=zeigeSet;
    $('rbGo').onclick=()=>{baue();if(!items.length){$('rbStartWarn').textContent='⚠ Keine Wörter – bitte in den Einstellungen Wörter auswählen.';return;}$('rbStart').hidden=true;$('rbRun').hidden=false;lauf=S.auto==='auto';zeig();knopf();};
    $('rbS').onclick=()=>{if(k>=items.length){baue();lauf=true;zeig();knopf();return;}if(lauf){lauf=false;knopf();return;}lauf=true;knopf();if(offen){k++;zeig();}else zeig();};
    $('rbH').onclick=()=>{if(k>=items.length){baue();zeig();return;}if(!offen){aufl();$('rbH').textContent=k+1<items.length?'Weiter ▶':'Fertig ▶';}else{k++;zeig();}};},noCheck:true};},
 /* Merkwort-Blitz: zeigen – abdecken – schreiben – vergleichen */
 merkblitz:s=>{let k=0,phase=0,tempo=1;const ZEIT=[6000,4000,2500];const zeigW=w=>`<div class="lw" style="font-size:120px">${w.replace(/\[([^\]]+)\]/g,'<b class="mkw">$1</b>')}</div>`;
  const schritt=()=>{const w=s.items[k];$('mbN').textContent=w?`Wort ${k+1} von ${s.items.length}`:'';
    if(!w){$('mbF').innerHTML='<b style="font-size:70px">Geschafft! 🎉</b>';$('mbS').textContent='↺ Neue Runde';$('mbH').textContent='';return;}
    if(phase===0){$('mbF').innerHTML=zeigW(w.replace(/[\[\]]/g,''));$('mbH').textContent='👀 Schau genau hin! Wo ist die Merkstelle?';$('mbS').disabled=true;$('mbB').style.transition='none';$('mbB').style.width='100%';
      requestAnimationFrame(()=>requestAnimationFrame(()=>{$('mbB').style.transition=`width ${ZEIT[tempo]}ms linear`;$('mbB').style.width='0%';}));
      later(()=>{phase=1;$('mbF').innerHTML='<div class="mbdeck">✍️</div>';$('mbH').textContent='Schreibt das Wort auf – dann aufdecken.';$('mbS').disabled=false;$('mbS').textContent='👁 Aufdecken';},ZEIT[tempo]);}
    else{phase=2;$('mbF').innerHTML=zeigW(w);$('mbH').textContent='✔ Vergleicht Buchstabe für Buchstabe.';$('mbS').textContent='Nächstes Wort ▶';}};
  return {html:`<div class="wbw"><div class="wbtop"><span id="mbN"></span><div class="schalter">${['6 s','4 s','2,5 s'].map((t,i)=>`<button class="wb" data-t="${i}" style="--k:var(--c);height:50px;font-size:22px" aria-pressed="${i===1}"><i></i>${t}</button>`).join('')}</div></div>
      <div class="bbf" id="mbF"><b style="font-size:60px;color:var(--soft)">Bereit?</b></div><div class="wbbar"><i id="mbB"></i></div><div class="wbprobe" id="mbH">Merkwort anschauen – abdecken – schreiben – vergleichen</div><button class="btn prim" id="mbS">▶ Start</button></div>`,
   mount(){main.querySelectorAll('.wb').forEach(b=>b.onclick=()=>{tempo=+b.dataset.t;main.querySelectorAll('.wb').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));});
    $('mbS').onclick=()=>{if(k>=s.items.length){s.neu();k=0;phase=0;schritt();return;}if(phase===2){k++;phase=0;}if(phase===1){schritt();return;}schritt();};},noCheck:true};},
 /* Spiel: Strategie-Detektive (Teams) */
 detektive:s=>{let k=0,team=0,n=0,pk=[],zu=false;const TF=[['Team Rot','#d64535'],['Team Blau','#1f5fbf'],['Team Grün','#2f9e4f']];
  const kopf=()=>{$('dtT').innerHTML=TF.slice(0,n).map(([t,c],i)=>`<span class="dteam${i===team&&s.items[k]?' dran':''}" style="--k:${c}">${t}<b>${pk[i]}</b></span>`).join('');};
  const runde=()=>{zu=false;const it=s.items[k];kopf();$('dtX').innerHTML='';
    if(!it){const max=Math.max(...pk),sieg=TF.slice(0,n).filter((t,i)=>pk[i]===max).map(t=>t[0]);$('dtW').innerHTML=`<b style="font-size:62px">${sieg.length>1?'Unentschieden! 🤝':sieg[0]+' gewinnt! 🏆'}</b>`;$('dtO').innerHTML='';$('dtN').textContent='↺ Neue Runde';$('dtN').hidden=false;return;}
    $('dtW').innerHTML=gap(it.w,it.w.length>16?70:96);$('dtN').hidden=true;
    $('dtO').innerHTML=Object.keys(SN).map(key=>`<button class="dto" data-s="${key}" style="--k:${SC[key]}">${sym(key,54)}<span>${SN[key]}</span></button>`).join('');
    $('dtO').querySelectorAll('.dto').forEach(b=>b.onclick=()=>{if(zu)return;zu=true;const r=b.dataset.s===it.s;if(r)pk[team]++;
      $('dtO').querySelectorAll('.dto').forEach(x=>{if(x.dataset.s===it.s)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      $('dtW').innerHTML=`<div class="lw" style="font-size:${it.w.length>16?70:96}px">${fill(it.w,it.l)}</div>`;
      $('dtX').innerHTML=`${r?'✅ Punkt für '+TF[team][0]+'!':'❌ Leider nicht.'} ${sym(it.s,40)} <b>${SN[it.s]}</b>: ${it.why}`;kopf();$('dtN').textContent='Weiter ▶';$('dtN').hidden=false;});};
  const start=m=>{n=m;pk=Array(n).fill(0);k=0;team=0;$('dtWahl').hidden=true;$('dtSpiel').hidden=false;runde();};
  return {html:`<div class="dtw"><div id="dtWahl" class="dtwahl"><div class="prompt">🔎 Strategie-Detektive</div><div class="sub" style="margin:0">Jedes Team ist abwechselnd dran: Welche Strategie hilft bei der Lücke?</div>
      <div class="schalter"><button class="btn prim" data-n="2">2 Teams</button><button class="btn prim" data-n="3">3 Teams</button></div></div>
      <div id="dtSpiel" hidden><div class="dtt" id="dtT"></div><div class="dtwort" id="dtW"></div><div class="dto-reihe" id="dtO"></div><div class="dtx" id="dtX"></div><button class="btn prim" id="dtN" hidden>Weiter ▶</button></div></div>`,
   mount(){main.querySelectorAll('#dtWahl .btn').forEach(b=>b.onclick=()=>start(+b.dataset.n));
    $('dtN').onclick=()=>{if(!s.items[k]){s.neu();start(n);return;}k++;team=(team+1)%n;runde();};},noCheck:true};}
};

/* ---------- Bausteine ---------- */
const lueckeAufg=(f,l,alt,lob,tipp,extra='',q='Welcher Buchstabe fehlt?')=>{const o=shuffle([l,...alt]);return {type:'choose',q,fig:gap(f)+extra,opts:o,ok:o.indexOf(l),lob,tipp};};
const zielSym=k=>`<div class="zfig" style="align-items:center;gap:26px">${sym(k,120)}<span class="symname" style="color:${SC[k]}">${SN[k]}</span></div>`;
const regel=(k,titel,html)=>`<div class="regel" style="--k:${SC[k]}"><div class="rkopf">${sym(k,92)}<div><small>${SN[k]}</small><h3>${titel}</h3></div></div>${html}</div>`;
const sowie=(a)=>`<ol class="sowie">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;

/* ---------- weitere gemeinsame Übungen (09.12., Merkwörter) ---------- */
Object.assign(EXTRA_T,{
 /* Merkstelle antippen: Wort als einzelne Buchstaben, die Merkstelle steht in [ ] */
 merkstelle:s=>{const B=[],soll=new Set();let an=false;for(const ch of s.w){if(ch==='['){an=true;continue;}if(ch===']'){an=false;continue;}if(an)soll.add(B.length);B.push(ch);}const on=new Set();
  const draw=()=>{$('msW').innerHTML=B.map((c,i)=>`<button class="msb${on.has(i)?' on':''}" data-i="${i}">${esc(c)}</button>`).join('');$('msW').querySelectorAll('.msb').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;on.has(i)?on.delete(i):on.add(i);draw();say();});};
  return {html:`<div class="prompt">${s.q||'Wo ist die Merkstelle? Tippe die Buchstaben an.'}</div>${s.fig||''}<div class="msw" id="msW"></div>`,mount:draw,
   check(){if(!on.size)return [false,'Tippe die besonderen Buchstaben an.'];const fehl=[...soll].filter(i=>!on.has(i)),zuviel=[...on].filter(i=>!soll.has(i));
     if(!fehl.length&&!zuviel.length){$('msW').querySelectorAll('.msb').forEach(b=>b.classList.toggle('ok',soll.has(+b.dataset.i)));return [true,s.lob||'Richtig – das ist die Merkstelle!'];}
     $('msW').querySelectorAll('.msb').forEach(b=>{if(zuviel.includes(+b.dataset.i))b.classList.add('bad');});
     return [false,zuviel.length?'Ein Buchstabe gehört nicht zur Merkstelle.':'Es fehlt noch ein Buchstabe.'];},
   solve(){on.clear();soll.forEach(i=>on.add(i));draw();$('msW').querySelectorAll('.msb').forEach(b=>b.classList.toggle('ok',soll.has(+b.dataset.i)));}};},
 /* Spiel: Memory (Wort und Bild) – s.paare=[{a:HTML,b:HTML}] */
 memory:s=>{let K=[],offen=[],gefunden=0,zuege=0,sperre=false;
  const neu=()=>{K=shuffle(s.paare.flatMap((p,i)=>[{i,h:p.a,w:1},{i,h:p.b,w:0}]));offen=[];gefunden=0;zuege=0;sperre=false;
    $('memG').style.setProperty('--sp',K.length>16?6:4);$('memG').innerHTML=K.map((k,j)=>`<button class="memk" data-j="${j}"><span class="memv">?</span><span class="memr${k.w?' wort':''}">${k.h}</span></button>`).join('');$('memI').textContent='Findet die Paare: Wort und Bild.';
    $('memG').querySelectorAll('.memk').forEach(b=>b.onclick=()=>{if(sperre||b.classList.contains('auf'))return;b.classList.add('auf');offen.push(b);
      if(offen.length<2)return;zuege++;const [x,y]=offen;offen=[];
      if(K[+x.dataset.j].i===K[+y.dataset.j].i){x.classList.add('paar');y.classList.add('paar');gefunden++;
        $('memI').textContent=gefunden===s.paare.length?`Alle Paare gefunden – in ${zuege} Zügen! 🎉`:`Paar gefunden! Noch ${s.paare.length-gefunden}.`;}
      else{sperre=true;later(()=>{x.classList.remove('auf');y.classList.remove('auf');sperre=false;},1300);}});};
  return {html:`<div class="memw"><div class="memi" id="memI"></div><div class="memg" id="memG"></div><button class="btn" id="memN">↺ Neu mischen</button></div>`,
   mount(){neu();$('memN').onclick=()=>{s.neu&&s.neu();neu();};},noCheck:true};}
});
/* ---------- weitere Bausteine (aus Merkwörter) ---------- */
const symTxt=(t,g=70,fs=26)=>`<svg width="${g}" height="${g}" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="26.5" fill="#fff" stroke="#1f2328" stroke-width="5"/><text x="30" y="${30+fs*0.36}" text-anchor="middle" font-family="AndikaL,Andika,Arial,sans-serif" font-weight="700" font-size="${fs}" fill="#1f2328">${t}</text></svg>`;
const roh=w=>w.replace(/[\[\]]/g,'');
const mitM=(L,m)=>L.filter(x=>!x[2]||m);
const kasten=(c,symH,label,titel,html)=>`<div class="regel" style="--k:${c}"><div class="rkopf">${symH}<div><small>${label}</small><h3>${titel}</h3></div></div>${html}</div>`;
const merkBox=(t,klein='')=>`<div class="merk"><span class="lbl">MERKE</span>${t}${klein?`<small>${klein}</small>`:''}</div>`;
const tabelle=(c,spalten)=>`<div class="tbl vtab">${spalten.map(([a,b])=>`<div style="--k:${c}"><h3>${a}</h3><p class="bsp">${b}</p></div>`).join('')}</div>`;

/* ---------- Team-Quiz (z. B. Einladungs-Detektive): Teams sind abwechselnd dran ----------
   s.titel, s.text, s.opts=[{k,n,emo}], s.items=[{fig,loes,ok,why}], s.neu() */
Object.assign(EXTRA_T,{
 teamquiz:s=>{let k=0,team=0,n=0,pk=[],zu=false;const TF=[['Team Rot','#d64535'],['Team Blau','#1f5fbf'],['Team Grün','#2f9e4f']];
  const kopf=()=>{$('tqT').innerHTML=TF.slice(0,n).map(([t,c],i)=>`<span class="dteam${i===team&&s.items[k]?' dran':''}" style="--k:${c}">${t}<b>${pk[i]}</b></span>`).join('');};
  const runde=()=>{zu=false;const it=s.items[k];kopf();$('tqX').innerHTML='';
    if(!it){const max=Math.max(...pk),sieg=TF.slice(0,n).filter((t,i)=>pk[i]===max).map(t=>t[0]);$('tqW').innerHTML=`<b style="font-size:62px">${sieg.length>1?'Unentschieden! 🤝':sieg[0]+' gewinnt! 🏆'}</b>`;$('tqO').innerHTML='';$('tqN').textContent='↺ Neue Runde';$('tqN').hidden=false;return;}
    $('tqW').innerHTML=it.fig;$('tqN').hidden=true;
    $('tqO').innerHTML=s.opts.map(o=>`<button class="dto" data-s="${o.k}">${o.emo?`<span class="emo">${o.emo}</span>`:''}<span>${o.n}</span></button>`).join('');
    $('tqO').querySelectorAll('.dto').forEach(b=>b.onclick=()=>{if(zu)return;zu=true;const r=b.dataset.s===it.ok;if(r)pk[team]++;
      $('tqO').querySelectorAll('.dto').forEach(x=>{if(x.dataset.s===it.ok)x.classList.add('right');else if(x===b)x.classList.add('wrong');});
      if(it.loes)$('tqW').innerHTML=it.loes;$('tqX').innerHTML=`${r?'✅ Punkt für '+TF[team][0]+'!':'❌ Leider nicht.'} ${it.why||''}`;kopf();$('tqN').textContent='Weiter ▶';$('tqN').hidden=false;});};
  const start=m=>{n=m;pk=Array(n).fill(0);k=0;team=0;$('tqWahl').hidden=true;$('tqSpiel').hidden=false;runde();};
  return {html:`<div class="dtw"><div id="tqWahl" class="dtwahl"><div class="prompt">${s.titel}</div><div class="sub" style="margin:0">${s.text}</div>
      <div class="schalter"><button class="btn prim" data-n="2">2 Teams</button><button class="btn prim" data-n="3">3 Teams</button></div></div>
      <div id="tqSpiel" class="dtw" hidden><div class="dtt" id="tqT"></div><div class="dtwort" id="tqW" style="width:100%;justify-content:center"></div><div class="tqo" id="tqO"></div><div class="dtx" id="tqX"></div><button class="btn prim" id="tqN" hidden>Weiter ▶</button></div></div>`,
   mount(){main.querySelectorAll('#tqWahl .btn').forEach(b=>b.onclick=()=>start(+b.dataset.n));
    $('tqN').onclick=()=>{if(!s.items[k]){s.neu&&s.neu();start(n);return;}k++;team=(team+1)%n;runde();};},noCheck:true};}
});
