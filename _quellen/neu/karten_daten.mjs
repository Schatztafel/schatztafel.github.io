import fs from 'fs';import {feature,merge,neighbors} from 'topojson-client';import * as d3 from 'd3-geo';
import countries from 'i18n-iso-countries';import {createRequire} from 'module';const require=createRequire(import.meta.url);
countries.registerLocale(require('i18n-iso-countries/langs/de.json'));
const CL=require('countries-list');const LAND=CL.countries;
const rund=s=>{let out='',lx=null,ly=null;for(const m of s.matchAll(/([MLZ])([^MLZ]*)/g)){if(m[1]==='Z'){out+='Z';lx=null;continue;}const [x,y]=m[2].split(',').map(v=>Math.round(+v));if(m[1]==='L'&&x===lx&&y===ly)continue;out+=m[1]+x+','+y;lx=x;ly=y;}return out;};
// ===== Welt / Kontinente =====
const w110=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-110m.json'));
const geos=w110.objects.countries.geometries;
const KON={AF:'Afrika',AN:'Antarktis',AS:'Asien',EU:'Europa',NA:'Nordamerika',OC:'Australien',SA:'Südamerika'};
const ueber={TR:'AS',GE:'AS',AM:'AS',AZ:'AS',KZ:'AS',GL:'NA',CY:'AS',EG:'AF',PG:'OC',TL:'AS',ID:'AS'};
function kont(g){const a2=countries.numericToAlpha2(g.id)||(g.properties.name==='Kosovo'?'XK':g.properties.name==='N. Cyprus'?'CY':g.properties.name==='Somaliland'?'SO':null);
  if(g.properties.name==='Antarctica'||g.properties.name==='Fr. S. Antarctic Lands')return g.properties.name==='Antarctica'?'AN':'AF';
  if(!a2)return null;if(ueber[a2])return ueber[a2];const l=LAND[a2];return l?(Array.isArray(l.continent)?l.continent[0]:l.continent):null;}
const proj=d3.geoNaturalEarth1().rotate([-10,0]).fitExtent([[10,8],[1530,622]],{type:'Sphere'});const P=d3.geoPath(proj);
// Russland am Ural (ca. 60° Ost) teilen
function teile(geom,westlich){const poly=geom.type==='Polygon'?[geom.coordinates]:geom.coordinates;const out=[];
  for(const p0 of poly){const p=p0.map(r=>r.map(([x,y])=>[x<0?x+360:x,y]));const ringe=p.map(r=>{const o=[];for(let i=0;i<r.length;i++){const a=r[i],b=r[(i+1)%r.length];const ina=westlich?a[0]<60:a[0]>=60,inb=westlich?b[0]<60:b[0]>=60;
    if(ina)o.push(a);if(ina!==inb){const t=(60-a[0])/(b[0]-a[0]);o.push([60,a[1]+t*(b[1]-a[1])]);}}if(o.length>2)o.push(o[0]);return o;}).filter(r=>r.length>3);if(ringe.length)out.push(ringe);}
  return {type:'MultiPolygon',coordinates:out};}
const nachK={};for(const g of geos){const k=kont(g);if(!k){console.error('ohne Kontinent',g.id,g.properties.name);continue;}if(g.properties.name==='Russia'||g.properties.name==='France')continue;(nachK[k]=nachK[k]||[]).push(g);}
const KONT={};for(const k of Object.keys(KON)){let m=merge(w110,nachK[k]);let f={type:'Feature',geometry:m};KONT[k]=[f];}
const ru=feature(w110,geos.find(g=>g.properties.name==='Russia')).geometry;
KONT.EU.push({type:'Feature',geometry:teile(ru,true)});
const fr=feature(w110,geos.find(g=>g.properties.name==='France')).geometry;const frP=fr.type==='Polygon'?[fr.coordinates]:fr.coordinates;
KONT.EU.push({type:'Feature',geometry:{type:'MultiPolygon',coordinates:frP.filter(p=>p[0][0][0]>-30)}});KONT.SA.push({type:'Feature',geometry:{type:'MultiPolygon',coordinates:frP.filter(p=>p[0][0][0]<=-30)}});KONT.AS.push({type:'Feature',geometry:teile(ru,false)});
const KLL={EU:[18,52],AS:[92,46],AF:[20,6],NA:[-100,46],SA:[-60,-12],OC:[134,-25],AN:[20,-82]};
const kontOut=Object.entries(KONT).map(([k,fs])=>({k,n:KON[k],c:proj(KLL[k]).map(Math.round),d:rund(fs.map(f=>P(f)).join(''))}));
const meere=[['Pazifischer Ozean',-140,5],['Pazifischer Ozean',165,-12],['Atlantischer Ozean',-38,22],['Indischer Ozean',78,-22],['Nordpolarmeer',20,84],['Südlicher Ozean',40,-60]].map(([n,a,b])=>[n,...proj([a,b]).map(Math.round)]);
const kugel=rund(P({type:'Sphere'}));const netz=rund(P(d3.geoGraticule10()));
// ===== Europa =====
const w50=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));const all50=feature(w50,w50.objects.countries).features;
const pe=d3.geoAzimuthalEqualArea().rotate([-12,-53]).clipExtent([[0,0],[1540,630]]);
pe.fitExtent([[0,0],[1540,630]],{type:'MultiPoint',coordinates:[[-24,64],[42,68],[-10,35],[38,36],[30,71],[-9,38]]});
const PE=d3.geoPath(pe);
const HAUPT={AL:['Tirana',19.82,41.33],AD:['Andorra la Vella',1.52,42.51],AT:['Wien',16.37,48.21],BY:['Minsk',27.56,53.9],BE:['Brüssel',4.35,50.85],BA:['Sarajevo',18.41,43.86],BG:['Sofia',23.32,42.7],HR:['Zagreb',15.98,45.81],CZ:['Prag',14.42,50.08],DK:['Kopenhagen',12.57,55.68],EE:['Tallinn',24.75,59.44],FI:['Helsinki',24.94,60.17],FR:['Paris',2.35,48.86],DE:['Berlin',13.4,52.52],GR:['Athen',23.73,37.98],HU:['Budapest',19.04,47.5],IS:['Reykjavík',-21.9,64.15],IE:['Dublin',-6.26,53.35],IT:['Rom',12.5,41.9],XK:['Pristina',21.17,42.66],LV:['Riga',24.11,56.95],LI:['Vaduz',9.52,47.14],LT:['Vilnius',25.28,54.69],LU:['Luxemburg',6.13,49.61],MT:['Valletta',14.51,35.9],MD:['Chișinău',28.86,47.01],MC:['Monaco',7.42,43.74],ME:['Podgorica',19.26,42.44],NL:['Amsterdam',4.9,52.37],MK:['Skopje',21.43,42],NO:['Oslo',10.75,59.91],PL:['Warschau',21.01,52.23],PT:['Lissabon',-9.14,38.72],RO:['Bukarest',26.1,44.43],RU:['Moskau',37.62,55.76],SM:['San Marino',12.45,43.94],RS:['Belgrad',20.46,44.79],SK:['Bratislava',17.11,48.15],SI:['Ljubljana',14.51,46.06],ES:['Madrid',-3.7,40.42],SE:['Stockholm',18.07,59.33],CH:['Bern',7.45,46.95],UA:['Kyjiw',30.52,50.45],GB:['London',-0.13,51.51],VA:['Vatikanstadt',12.45,41.9],TR:['Ankara',32.85,39.93],CY:['Nikosia',33.38,35.18]};
const EU=[];const rest=[];
for(const f of all50){const a2=countries.numericToAlpha2(f.id)||(f.properties.name==='Kosovo'?'XK':null);const d=PE(f);if(!d)continue;
  if(a2&&HAUPT[a2]){const de=a2==='XK'?'Kosovo':a2==='GB'?'Großbritannien':a2==='CZ'?'Tschechien':a2==='MK'?'Nordmazedonien':a2==='BA'?'Bosnien und Herzegowina':a2==='RU'?'Russland':a2==='MD'?'Moldau':a2==='VA'?'Vatikanstadt':countries.getName(a2,'de');
    // Beschriftung im größten Teil
    const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;let best=null,ba=-1;for(const p of polys){const g={type:'Polygon',coordinates:p};const a=PE.area(g);if(a>ba){ba=a;best=g;}}
    let c=PE.centroid(best);const fl=PE.area(f);const h=HAUPT[a2];const hp=pe([h[1],h[2]]);
    EU.push({k:a2,n:de,h:h[0],hp:hp.map(v=>+v.toFixed(1)),c:c.map(v=>+v.toFixed(1)),fl:Math.round(fl),d:rund(d)});}
  else rest.push(d);}
// Nachbarn für Färbung
const nb=neighbors(w50.objects.countries.geometries);const idx={};all50.forEach((f,i)=>{const a2=countries.numericToAlpha2(f.id)||(f.properties.name==='Kosovo'?'XK':null);if(a2)idx[a2]=i;});
const farbe={};const ordnung=[...EU].sort((a,b)=>(nb[idx[b.k]]||[]).length-(nb[idx[a.k]]||[]).length);
for(const e of ordnung){const benutzt=new Set((nb[idx[e.k]]||[]).map(j=>{const a2=countries.numericToAlpha2(all50[j].id)||(all50[j].properties.name==='Kosovo'?'XK':null);return farbe[a2];}));let c=0;while(benutzt.has(c))c++;farbe[e.k]=c;}
EU.forEach(e=>e.f=farbe[e.k]);
// ===== Deutschland =====
const DEJ=JSON.parse(fs.readFileSync('de_laender.json'));
const pd=d3.geoMercator().fitExtent([[30,14],[1510,616]],DEJ);pd.clipExtent([[0,0],[1540,630]]);const PD=d3.geoPath(pd);
const LH={'DE-BW':['Stuttgart',9.18,48.78],'DE-BY':['München',11.58,48.14],'DE-BE':['Berlin',13.4,52.52],'DE-BB':['Potsdam',13.06,52.39],'DE-HB':['Bremen',8.8,53.08],'DE-HH':['Hamburg',9.99,53.55],'DE-HE':['Wiesbaden',8.24,50.08],'DE-MV':['Schwerin',11.41,53.63],'DE-NI':['Hannover',9.73,52.37],'DE-NW':['Düsseldorf',6.77,51.23],'DE-RP':['Mainz',8.27,50.0],'DE-SL':['Saarbrücken',7.0,49.24],'DE-SN':['Dresden',13.74,51.05],'DE-ST':['Magdeburg',11.63,52.13],'DE-SH':['Kiel',10.14,54.32],'DE-TH':['Erfurt',11.03,50.98]};
const FARBE_DE={'DE-NI':0,'DE-SH':1,'DE-HH':2,'DE-HB':1,'DE-MV':3,'DE-BB':1,'DE-BE':2,'DE-ST':3,'DE-SN':0,'DE-TH':1,'DE-HE':2,'DE-NW':1,'DE-RP':0,'DE-SL':1,'DE-BW':1,'DE-BY':3};
const DEL=DEJ.features.map(f=>{const iso=f.properties.iso_3166_2,h=LH[iso];const polys=f.geometry.type==='Polygon'?[f.geometry.coordinates]:f.geometry.coordinates;let best=null,ba=-1;for(const p of polys){const g={type:'Polygon',coordinates:p};const a=PD.area(g);if(a>ba){ba=a;best=g;}}
  const n=f.properties.name_de==='Freie Hansestadt Bremen'?'Bremen':f.properties.name_de;return {k:iso.slice(3),n,h:h[0],hp:pd([h[1],h[2]]).map(v=>+v.toFixed(1)),c:PD.centroid(best).map(v=>+v.toFixed(1)),fl:Math.round(PD.area(f)),f:FARBE_DE[iso],d:rund(PD(f))};});
const deRest=all50.filter(f=>countries.numericToAlpha2(f.id)!=='DE').map(f=>PD(f)).filter(Boolean).join('');
const deText=[['Dänemark',9.3,55.55],['Niederlande',5.7,52.45],['Belgien',4.7,50.65],['Frankreich',6.1,48.45],['Schweiz',8.05,47.4],['Österreich',13.4,47.75],['Tschechien',14.6,49.9],['Polen',16.2,52.5],['Luxemburg',6.12,49.68]].map(([n,a,b])=>[n,...pd([a,b]).map(Math.round)]);
const deMeer=[['Nordsee',7.2,54.55],['Ostsee',12.4,54.75]].map(([n,a,b])=>[n,...pd([a,b]).map(Math.round)]);
const out={welt:{kugel,netz,kont:kontOut,meere},europa:{laender:EU,rest:rund(rest.join(''))},deutschland:{laender:DEL,rest:rund(deRest),nachbarn:deText,meere:deMeer}};
const js='/* Karten aus Natural Earth (gemeinfrei) über world-atlas; Kontinent-Zuordnung nach countries-list (MIT), deutsche Ländernamen nach i18n-iso-countries (MIT) */\nconst KARTEN='+JSON.stringify(out)+';\n';
fs.writeFileSync('/home/claude/neu/karten.data.js',js);
console.log('Bytes',js.length,'Länder',EU.length,EU.filter(e=>e.fl<300).map(e=>e.n).join(', '));
