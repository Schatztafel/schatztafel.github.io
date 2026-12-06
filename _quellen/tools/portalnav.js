(()=>{try{const h=location.hostname;if(!(location.protocol==='file:'||/github\.io$/i.test(h)||h==='localhost'||h==='127.0.0.1'))return;
const F={mathe:'Mathe',deutsch:'Deutsch',sachunterricht:'Sachunterricht',allgemein:'Allgemein',spiele:'Spiele'};
let o='';try{o=localStorage.getItem('portal-ordner')||'';}catch(e){}
const name=x=>{let m=x.match(/^#?klasse-([1-4])(?:-([a-z]+))?$/);if(m)return 'Klasse '+m[1]+(m[2]?' · '+(F[m[2]]||m[2]):'');m=x.match(/^#?alle(?:-([a-z]+))?$/);if(m)return 'Für alle Klassen'+(m[1]?' · '+(F[m[1]]||m[1]):'');if(/liste/.test(x))return 'Alle Materialien';return '';};
const f=document.getElementById('bFull'),sb=document.querySelector('.sbox'),knoepfe=[];
const neu=()=>{const b=document.createElement('button');b.className='bPortal';b.type='button';b.title='Zurück zum Portal';b.setAttribute('aria-label','Zurück zum Portal');b.textContent='🏠';knoepfe.push(b);return b;};
if(f){const b=neu();b.className+=' '+f.className.replace(/\bon\b/,'');f.parentNode.insertBefore(b,f);}
if(sb){const b=neu();if(getComputedStyle(sb).position==='static')sb.style.position='relative';b.style.cssText='position:absolute;right:18px;top:18px;z-index:5;width:56px;height:56px;border-radius:14px;border:0;background:#efece6;font-size:28px;cursor:pointer';sb.appendChild(b);}
if(!f&&!sb){const b=neu();b.style.cssText='position:fixed;left:10px;top:10px;z-index:99998;width:52px;height:52px;border-radius:14px;border:0;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.25);font-size:26px;cursor:pointer';document.body.appendChild(b);}
const gehe=u=>{location.href=u;};
knoepfe.forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();const l=name(o);if(!l){gehe('index.html');return;}
  let m=document.getElementById('portalMenue');if(m){m.remove();return;}
  m=document.createElement('div');m.id='portalMenue';const r=b.getBoundingClientRect(),unten=r.top>innerHeight/2;
  m.style.cssText='position:fixed;z-index:99999;'+(unten?'bottom:'+Math.round(innerHeight-r.top+8):'top:'+Math.round(r.bottom+8))+'px;'+(r.left>innerWidth/2?'right:'+Math.round(innerWidth-r.right):'left:'+Math.round(r.left))+'px;background:#fff;border-radius:16px;box-shadow:0 10px 30px rgba(0,0,0,.3);padding:8px;display:flex;flex-direction:column;gap:6px;font:700 20px AndikaL,Arial,sans-serif;color:#22252a';
  const k=(t,u)=>{const a=document.createElement('button');a.type='button';a.textContent=t;a.style.cssText='border:0;border-radius:12px;background:#efece6;color:#22252a;padding:14px 20px;text-align:left;font:inherit;cursor:pointer;white-space:nowrap;touch-action:manipulation';a.onclick=ev=>{ev.stopPropagation();gehe(u);};m.appendChild(a);};
  k('↩ Zurück zu: '+l,'index.html'+(o.charAt(0)==='#'?o:'#'+o));k('🏠 Zur Klassenübersicht','index.html');document.body.appendChild(m);
  setTimeout(()=>document.addEventListener('click',function z(){m.remove();document.removeEventListener('click',z);}),0);}));
}catch(e){}})();
