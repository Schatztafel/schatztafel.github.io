/* ===== Rechtschreib-Strategien (FRESCH) – Für alle Klassen, Deutsch =====
   Schalter „Wörter für Klasse 1–2 | Klasse 3–4“ (MEHR): tauscht die Wörter in allen Übungen und blendet Zusatzfälle ein.
   Symbole wie im Satz des Tages (schwarz-weiß im Kreis). Lehrkraft spricht die Wörter vor (die Tafel liest nicht vor). */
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

/* ---------- Wörter ---------- */
const W={
 silben:[[['Son','ne'],['To','ma','te'],['Ba','na','ne'],['Ra','ke','te'],['Ho','se'],['Na','se'],['Wol','ke'],['Lam','pe'],['Ker','ze'],['So','fa'],['Ga','bel'],['Ta','fel'],['Win','ter'],['Blu','me'],['Me','lo','ne'],['Sa','lat'],['Pin','sel'],['Tul','pe'],['Ka','mel'],['Pa','ket'],['Hund'],['Maus'],['Baum'],['Li','mo','na','de'],['Ki','no'],['Lei','ter'],['Man','tel'],['E','sel'],['O','fen'],['I','gel']],
  [['Scho','ko','la','de'],['Erd','bee','re'],['Fern','se','her'],['Kin','der','gar','ten'],['Was','ser','me','lo','ne'],['E','le','fant'],['Kro','ko','dil'],['Mar','me','la','de'],['Re','gen','bo','gen'],['Lo','ko','mo','ti','ve'],['Hub','schrau','ber'],['Pa','pa','gei'],['Schul','ta','sche'],['Ap','fel','ku','chen'],['Di','no','sau','ri','er'],['Kar','tof','fel'],['Zi','tro','ne'],['Gur','ken','sa','lat'],['Bil','der','buch'],['Son','nen','blu','me'],['Schmet','ter','ling'],['Ta','schen','lam','pe'],['But','ter','brot'],['Te','le','fon'],['Zahn','bürs','te'],['Fuß','ball'],['Schnee','mann']]],
 fehlt:[[['Ba_ane','n','ml'],['To_ate','m','nl'],['Ra_ete','k','ms'],['Wo_ke','l','nr'],['Ker_e','z','ml'],['La_pe','m','nl'],['Blu_e','m','nl'],['Ta_el','f','rn'],['Pin_el','s','ml'],['Me_one','l','nr'],['Sa_at','l','nm'],['Ho_e','s','nr'],['W_lke','o','ai'],['K_no','i','ao'],['Tul_e','p','mn'],['Ga_el','b','mr']],
  [['Scho_olade','k','ml'],['Kro_odil','k','mn'],['Ele_ant','f','mr'],['Marme_ade','l','nr'],['Lokomo_ive','t','ml'],['Papa_ei','g','ml'],['Schmet_erling','t','mn'],['Regenbo_en','g','ml'],['Zitro_e','n','ml'],['Hubschrau_er','b','ml'],['Fernse_er','h','ml'],['Dinosau_ier','r','ml'],['Taschenla_pe','m','nl'],['Kar_offel','t','ml']]],
 nomen:[[['der Hun_','d','die Hun_e'],['das Kin_','d','die Kin_er'],['das Bil_','d','die Bil_er'],['das Pfer_','d','die Pfer_e'],['das Hem_','d','die Hem_en'],['das Bro_','t','die Bro_e'],['das Zel_','t','die Zel_e'],['der Hu_','t','die Hü_e'],['das Boo_','t','die Boo_e'],['der Kor_','b','die Kör_e'],['das Sie_','b','die Sie_e'],['der Die_','b','die Die_e'],['der Ber_','g','die Ber_e'],['der Zu_','g','die Zü_e'],['der We_','g','die We_e'],['der Ta_','g','die Ta_e'],['der Zwer_','g','die Zwer_e'],['der Schran_','k','die Schrän_e'],['das Geschen_','k','die Geschen_e']],
  [['der Wal_','d','die Wäl_er'],['die Han_','d','die Hän_e'],['das Ra_','d','die Rä_er'],['der Mun_','d','die Mün_er'],['die Bur_','g','die Bur_en'],['der Freun_','d','die Freun_e'],['das Gel_','d','die Gel_er'],['das Lie_','d','die Lie_er'],['der Urlau_','b','die Urlau_e'],['der Gesan_','g','die Gesän_e'],['das Geträn_','k','die Geträn_e'],['der Mona_','t','die Mona_e'],['das Gebie_','t','die Gebie_e'],['der Sala_','t','die Sala_e'],['der Abschie_','d','die Abschie_e']]],
 verben:[[['er le_t','b','wir le_en'],['sie gi_t','b','wir ge_en'],['er schrei_t','b','wir schrei_en'],['sie blei_t','b','wir blei_en'],['er lie_t','g','wir lie_en'],['sie flie_t','g','wir flie_en'],['er sa_t','g','wir sa_en'],['sie fra_t','g','wir fra_en'],['er zei_t','g','wir zei_en'],['sie le_t','g','wir le_en'],['er kle_t','b','wir kle_en']],
  [['er erlau_t','b','wir erlau_en'],['sie beschrei_t','b','wir beschrei_en'],['er übertrei_t','b','wir übertrei_en'],['er verbie_t','g','wir verbie_en'],['sie betrü_t','g','wir betrü_en'],['er verschie_t','b','wir verschie_en'],['sie bewe_t','g','wir bewe_en'],['er besie_t','g','wir besie_en'],['sie zerle_t','g','wir zerle_en']]],
 adj:[[['Der Hund ist wil_.','d','der wil_e Hund'],['Der Ball ist run_.','d','der run_e Ball'],['Das Haar ist blon_.','d','das blon_e Haar'],['Das Kind ist lie_.','b','das lie_e Kind'],['Der Stift ist gel_.','b','der gel_e Stift'],['Die Eule ist klu_.','g','die klu_e Eule'],['Der Mann ist star_.','k','der star_e Mann'],['Das Tier ist kran_.','k','das kran_e Tier'],['Der Schal ist bun_.','t','der bun_e Schal'],['Die Musik ist lau_.','t','die lau_e Musik'],['Das Essen ist gesun_.','d','das gesun_e Essen']],
  [['Die Stadt ist frem_.','d','die frem_e Stadt'],['Der Hund ist blin_.','d','der blin_e Hund'],['Das Sieb ist gro_.','b','das gro_e Sieb'],['Die Wand ist schrä_.','g','die schrä_e Wand'],['Die Frau ist muti_.','g','die muti_e Frau','ch'],['Der Clown ist lusti_.','g','der lusti_e Clown','ch'],['Das Buch ist wichti_.','g','das wichti_e Buch','ch'],['Der Junge ist trauri_.','g','der trauri_e Junge','ch'],['Die Aufgabe ist schwieri_.','g','die schwieri_e Aufgabe','ch'],['Das Bild ist ferti_.','g','das ferti_e Bild','ch'],['Das Kind ist gesun_.','d','das gesun_e Kind']]],
 zus:[['der Han_ball','d','die Hän_e'],['der Wal_weg','d','die Wäl_er'],['die Zu_fahrt','g','die Zü_e'],['die Ber_spitze','g','die Ber_e'],['der Kor_ball','b','die Kör_e'],['das Bur_tor','g','die Bur_en'],['der Fel_weg','d','die Fel_er'],['die Lan_karte','d','die Län_er'],['die Schran_tür','k','die Schrän_e'],['die Bro_dose','t','die Bro_e'],['der Zel_platz','t','die Zel_e'],['der Gel_beutel','d','die Gel_er'],['der Ra_weg','d','die Rä_er'],['die Mun_harmonika','d','die Mün_er']],
 ae:[[['die H_nde','ä','die Hand'],['die B_lle','ä','der Ball'],['die Gl_ser','ä','das Glas'],['die _pfel','Ä','der Apfel'],['die Z_hne','ä','der Zahn'],['die Bl_tter','ä','das Blatt'],['die L_nder','ä','das Land'],['die R_der','ä','das Rad'],['die K_mme','ä','der Kamm'],['die N_chte','ä','die Nacht'],['die S_cke','ä','der Sack'],['die B_che','ä','der Bach'],['die F_lder','e',''],['die B_tten','e',''],['die N_ster','e',''],['die T_ller','e',''],['die B_rge','e',''],['die K_rze','e',''],['das F_nster','e',''],['die W_ge','e','']],
  [['er f_hrt','ä','fahren'],['er schl_ft','ä','schlafen'],['k_lter','ä','kalt'],['l_nger','ä','lang'],['st_rker','ä','stark'],['der G_rtner','ä','der Garten'],['der B_cker','ä','backen'],['die F_hre','ä','fahren'],['t_glich','ä','der Tag'],['gef_hrlich','ä','die Gefahr'],['die W_lt','e',''],['g_stern','e',''],['die M_nschen','e',''],['das G_schenk','e',''],['die H_rde','e',''],['das F_nster','e',''],['schn_ll','e',''],['h_lfen','e','']]],
 aeu:[[['die B_me','äu','der Baum'],['die H_ser','äu','das Haus'],['die M_se','äu','die Maus'],['die Tr_me','äu','der Traum'],['die B_che','äu','der Bauch'],['die Z_ne','äu','der Zaun'],['die R_ber','äu','rauben'],['die F_ste','äu','die Faust'],['die L_te','eu',''],['das F_er','eu',''],['die _le','Eu',''],['h_te','eu',''],['n_n','eu',''],['der Fr_nd','eu',''],['die B_le','eu',''],['das H_','eu','']],
  [['sie l_ft','äu','laufen'],['der K_fer','äu','kaufen'],['tr_men','äu','der Traum'],['das Geb_de','äu','bauen'],['l_ten','äu','laut'],['h_fig','äu','der Haufen'],['die Str_cher','äu','der Strauch'],['die Schl_che','äu','der Schlauch'],['das Kr_z','eu',''],['das Z_gnis','eu',''],['t_er','eu',''],['die B_tel','eu',''],['die K_le','eu',''],['d_tlich','eu',''],['der Abent_er','eu',''],['das Z_g','eu','']]],
 paare:[[['die Bäume','der Baum'],['die Hände','die Hand'],['die Gläser','das Glas'],['die Häuser','das Haus'],['die Zähne','der Zahn'],['die Mäuse','die Maus'],['die Äpfel','der Apfel'],['die Bälle','der Ball']],
  [['er fährt','fahren'],['kälter','kalt'],['der Gärtner','der Garten'],['der Käufer','kaufen'],['täglich','der Tag'],['das Gebäude','bauen'],['sie läuft','laufen'],['gefährlich','die Gefahr']]],
 hoer:[[['Ball','k'],['Bett','k'],['Kamm','k'],['Puppe','k'],['Sonne','k'],['Mutter','k'],['Wasser','k'],['Teller','k'],['Himmel','k'],['Tasse','k'],['Hose','l'],['Name','l'],['Rose','l'],['Blume','l'],['Tafel','l'],['Schule','l'],['Hase','l'],['Nase','l'],['Ofen','l'],['Hut','l']],
  [['Schlüssel','k'],['Löffel','k'],['Pfanne','k'],['Kissen','k'],['Hütte','k'],['Mitte','k'],['Brille','k'],['Koffer','k'],['Biene','l'],['Krone','l'],['Träne','l'],['Kugel','l'],['Hupe','l'],['Wiese','l'],['Besen','l'],['Rabe','l']]],
 doppel:[[['So_er','mm','m','So.mmer'],['Ka_','mm','m','Ka.mm'],['Ba_','ll','l','Ba.ll'],['Be_','tt','t','Be.tt'],['Pu_e','pp','p','Pu.ppe'],['Mu_er','tt','t','Mu.tter'],['Wa_er','ss','s','Wa.sser'],['Te_er','ll','l','Te.ller'],['Ta_e','ss','s','Ta.sse'],['Bri_e','ll','l','Bri.lle'],['Ka_e','nn','n','Ka.nne'],['Hi_el','mm','m','Hi.mmel'],['Ho_e','s','ss','Ho-se'],['Na_e','m','mm','Na-me'],['Ro_e','s','ss','Ro-se'],['Blu_e','m','mm','Blu-me'],['Ta_el','f','ff','Ta-fel'],['Ha_e','s','ss','Ha-se']],
  [['Schlü_el','ss','s','Schlü.ssel'],['Lö_el','ff','f','Lö.ffel'],['Pfa_e','nn','n','Pfa.nne'],['Ki_en','ss','s','Ki.ssen'],['Hü_e','tt','t','Hü.tte'],['Ko_er','ff','f','Ko.ffer'],['Schwi_bad','mm','m','Schwi.mmbad'],['Kro_e','n','nn','Kro-ne'],['Trä_e','n','nn','Trä-ne'],['Ku_el','g','gg','Ku-gel'],['Be_en','s','ss','Be-sen'],['Ra_e','b','bb','Ra-be']]],
 cktz:[['De_e','ck','k'],['So_e','ck','k'],['Glü_','ck','k'],['He_e','ck','k'],['Zu_er','ck','k'],['Brü_e','ck','k'],['Ka_e','tz','z'],['Mü_e','tz','z'],['Pla_','tz','z'],['Bli_','tz','z'],['Schmu_','tz','z'],['Spi_e','tz','z'],['Ha_en','k','ck'],['Wol_e','k','ck'],['Ban_','k','ck'],['Ker_e','z','tz'],['Kreu_','z','tz'],['Bre_el','z','tz'],['Pil_','z','tz'],['Schnau_e','z','tz']],
 sz:[['Flu_','ss','ß'],['Fu_','ß','ss'],['Ku_','ss','ß'],['Gru_','ß','ss'],['Wa_er','ss','ß'],['Stra_e','ß','ss'],['Schlo_','ss','ß'],['Klo_','ß','ss'],['Ta_e','ss','ß'],['So_e','ß','ss'],['Fa_','ss','ß'],['Spa_','ß','ss'],['Ri_','ss','ß'],['Grö_e','ß','ss']],
 merk:[[['Vater','Fater','Vatter'],['Vogel','Fogel','Vohgel'],['vier','fier','wier'],['Uhr','Ur','Uer'],['Zahn','Zan','Zaan'],['Kuh','Ku','Kuu'],['Stuhl','Stul','Stuel'],['Huhn','Hun','Huun'],['Haar','Har','Hahr'],['Meer','Mer','Meher'],['Boot','Bot','Boht'],['Tee','Te','Teh'],['Zoo','Zo','Zoh'],['Schnee','Schne','Schneh']],
  [['Fuchs','Fux','Fuks'],['sechs','seks','sächs'],['Hexe','Hechse','Hekse'],['Kaiser','Keiser','Kaisa'],['Mai','Mei','Mey'],['Klavier','Klafier','Klawier'],['Pullover','Pullofer','Pulover'],['Computer','Kompjuter','Compjuter'],['Pizza','Pitza','Pizzer'],['Clown','Klaun','Claun'],['Ohr','Or','Oor'],['Fahrrad','Farrad','Fahrad'],['Moos','Mos','Mohs'],['Saal','Sal','Sahl']]],
 merkGr:[[{k:'v',n:'V / v wie Vogel',w:['Vogel','Vater','vier','viel','von','vor','Vase']},{k:'h',n:'h wie Uhr',w:['Uhr','Kuh','Zahn','Huhn','Stuhl','fahren','ohne','Sohn','Ohr']},{k:'d',n:'aa · ee · oo',w:['Haar','Meer','Boot','Tee','See','Zoo','Schnee','Moos']}],
  [{k:'x',n:'chs · x',w:['Fuchs','Dachs','sechs','wachsen','Hexe','Taxi','Text','Ochse']},{k:'ai',n:'ai',w:['Mai','Kaiser','Hai','Saite','Mais','Laib']},{k:'f',n:'aus anderen Sprachen',w:['Computer','Pizza','Baby','Clown','Handy','Jeans','Pullover']}]],
 merkBlitz:[['[V]ogel','[V]ater','[v]ier','U[h]r','Za[h]n','Ku[h]','Stu[h]l','Ha[aa]r','M[ee]r','B[oo]t','T[ee]','Z[oo]','Schn[ee]','[V]ase'],['Fu[chs]','se[chs]','He[x]e','K[ai]ser','M[ai]','Kla[v]ier','Pullo[v]er','Fa[h]rrad','S[aa]l','M[oo]s','Ta[x]i','Compu[t]er']],
 satz:[[['Der','hund','bellt','laut.'],['Die','katze','schläft','auf','dem','sofa.'],['Der','junge','malt','ein','bild.'],['Im','garten','blüht','eine','blume.'],['Die','kinder','spielen','im','schnee.'],['Mama','kauft','äpfel','und','brot.'],['Das','pferd','frisst','heu.'],['Der','vogel','sitzt','auf','dem','baum.']],
  [['Die','zeitung','liegt','auf','dem','tisch.'],['Nach','der','pause','lesen','wir','eine','geschichte.'],['Unsere','wohnung','hat','einen','balkon.'],['Die','freundschaft','ist','für','alle','wichtig.'],['Vor','aufregung','zittert','die','sängerin.'],['Am','abend','schaut','die','familie','einen','film.'],['Die','übung','macht','dem','kind','spaß.'],['Im','sommer','schwimmen','die','kinder','im','see.']]],
 /* Nomen in den Sätzen (kleingeschrieben gespeichert) */
 nomenSet:['hund','katze','sofa','junge','bild','garten','blume','kinder','schnee','mama','äpfel','brot','pferd','heu','vogel','baum','zeitung','tisch','pause','geschichte','wohnung','balkon','freundschaft','aufregung','sängerin','abend','familie','film','übung','kind','spaß','sommer','see'],
 gk:[[['Der _und bellt.','H','h'],['Das Kind _pielt.','s','S'],['Die _atze schläft.','K','k'],['Wir _aufen schnell.','l','L'],['Im _arten blüht es.','G','g'],['Der Ball ist _ot.','r','R'],['Ich _ese ein Buch.','l','L'],['Die _onne scheint.','S','s'],['Der _ogel singt.','V','v'],['Das Eis ist _alt.','k','K']],
  [['Die _eitung liegt da.','Z','z'],['Ich habe _ute Laune.','g','G'],['Die _reiheit ist wichtig.','F','f'],['Wir _ingen ein Lied.','s','S'],['Die _bung war leicht.','Ü','ü'],['Das Ergebnis ist _ichtig.','r','R'],['Die _reundlichkeit hilft.','F','f'],['Sie lacht _röhlich.','f','F'],['Das _rlebnis war toll.','E','e'],['Die _ohnung ist groß.','W','w']]],
 artikel:[[['hund','n'],['blume','n'],['tisch','n'],['haus','n'],['katze','n'],['auto','n'],['spielen','x'],['rot','x'],['laufen','x'],['schnell','x'],['lachen','x'],['klein','x']],
  [['zeitung','n'],['freiheit','n'],['übung','n'],['ergebnis','n'],['freundschaft','n'],['müdigkeit','n'],['wohnen','x'],['freundlich','x'],['heiter','x'],['erzählen','x'],['ehrlich','x'],['schwierig','x']]],
 mix:[[{w:'der Hun_',s:'verl',l:'d',why:'die Hunde'},{w:'die B_me',s:'abl',l:'äu',why:'der Baum'},{w:'die So_e',s:'kurz',l:'nn',why:'So·nne: kurzer Selbstlaut'},{w:'der _ogel',s:'merk',l:'V',why:'Vogel schreibt man mit V – das muss man sich merken.'},{w:'Ba_ane',s:'schw',l:'n',why:'Ba-na-ne: jede Silbe mitsprechen'},{w:'Der _und bellt.',s:'gross',l:'H',why:'der Hund – ein Nomen, also groß'},
   {w:'der Ber_',s:'verl',l:'g',why:'die Berge'},{w:'die H_nde',s:'abl',l:'ä',why:'die Hand'},{w:'der Ba_',s:'kurz',l:'ll',why:'Ba·ll: kurzer Selbstlaut'},{w:'die U_r',s:'merk',l:'h',why:'Uhr mit h – ein Merkwort'},{w:'To_ate',s:'schw',l:'m',why:'To-ma-te: jede Silbe mitsprechen'},{w:'Die _atze schläft.',s:'gross',l:'K',why:'die Katze – ein Nomen, also groß'},
   {w:'er le_t',s:'verl',l:'b',why:'wir leben'},{w:'die M_se',s:'abl',l:'äu',why:'die Maus'},{w:'die Pu_e',s:'kurz',l:'pp',why:'Pu·ppe: kurzer Selbstlaut'},{w:'das B_t',s:'merk',l:'oo',why:'Boot mit oo – ein Merkwort'}],
  [{w:'der Wal_weg',s:'verl',l:'d',why:'die Wälder'},{w:'er f_hrt',s:'abl',l:'ä',why:'fahren'},{w:'der Schlü_el',s:'kurz',l:'ss',why:'Schlü·ssel: kurzer Selbstlaut'},{w:'der Fu_s',s:'merk',l:'ch',why:'Fuchs mit chs – ein Merkwort'},{w:'Scho_olade',s:'schw',l:'k',why:'Scho-ko-la-de: jede Silbe mitsprechen'},{w:'Die _eitung liegt da.',s:'gross',l:'Z',why:'die Zeitung – -ung zeigt ein Nomen'},
   {w:'muti_',s:'verl',l:'g',why:'die mutige Frau'},{w:'k_lter',s:'abl',l:'ä',why:'kalt'},{w:'die Mü_e',s:'kurz',l:'tz',why:'Mü·tze: kurzer Selbstlaut, also tz'},{w:'der K_ser',s:'merk',l:'ai',why:'Kaiser mit ai – ein Merkwort'},{w:'Lokomo_ive',s:'schw',l:'t',why:'Lo-ko-mo-ti-ve: jede Silbe mitsprechen'},{w:'Die _reiheit ist wichtig.',s:'gross',l:'F',why:'die Freiheit – -heit zeigt ein Nomen'},
   {w:'der Urlau_',s:'verl',l:'b',why:'die Urlaube'},{w:'das Geb_de',s:'abl',l:'äu',why:'bauen'},{w:'die De_e',s:'kurz',l:'ck',why:'De·cke: kurzer Selbstlaut, also ck'},{w:'das Kla_ier',s:'merk',l:'v',why:'Klavier mit v – ein Merkwort'}]]
};
const ST=m=>m?1:0;
/* Eigene Wörter: „kurz – lang“ (Verlängern) bzw. „Bäume – Baum“ (Ableiten); [ ] markiert den Buchstaben von Hand */
const normW=w=>w.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u');
const teileZeile=z=>z.split(/\s*(?:–|—|→|->|=>|=|,|;|\/|:)\s*|\s+-\s+|(?<=[a-zäöüß])-(?=[A-ZÄÖÜa-zäöüß])/).map(x=>x.trim()).filter(Boolean);
function eigenVerl(z){const t=teileZeile(z);if(!t.length)return null;const kurz=t[0],lang=t[1]||'';
  const mk=kurz.match(/^(.*)\[([^\]]+)\](.*)$/);if(mk)return {f:mk[1]+'_'+mk[3],l:mk[2],a:lang};if(!lang)return null;
  const ws=kurz.split(/\s+/),last=ws.pop(),pre=ws.length?ws.join(' ')+' ':'',lw=lang.split(/\s+/),cand=[];
  for(let i=last.length-1;i>=1;i--)if('bdgptk'.includes(last[i].toLowerCase()))cand.push(i);
  for(const i of cand){const p=normW(last.slice(0,i+1)),w=lw.find(x=>normW(x).startsWith(p));if(w)return {f:pre+last.slice(0,i)+'_'+last.slice(i+1),l:last[i],a:lang.replace(w,w.slice(0,i)+'_'+w.slice(i+1))};}
  for(const i of cand){const c=last[i].toLowerCase(),w=lw.find(x=>x.slice(1).toLowerCase().includes(c));if(w){const j=w.toLowerCase().lastIndexOf(c);return {f:pre+last.slice(0,i)+'_'+last.slice(i+1),l:last[i],a:lang.replace(w,w.slice(0,j)+'_'+w.slice(j+1))};}}
  return null;}
function eigenAbl(z){const t=teileZeile(z);if(!t.length)return null;let w=t[0],v=t[1]||'';if(!/ä|Ä|\[/.test(w)&&/ä|Ä/.test(v))[w,v]=[v,w];
  const mk=w.match(/^(.*)\[([^\]]+)\](.*)$/);if(mk)return {f:mk[1]+'_'+mk[3],l:mk[2],a:v};
  const m=w.match(/äu|Äu|ä|Ä/);if(!m)return null;return {f:w.slice(0,m.index)+'_'+w.slice(m.index+m[0].length),l:m[0],a:v};}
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

const FTHEMEN=[
/* ===== 1 Silbenschwingen ===== */
{t:'Silbenschwingen',kurz:'Wörter in Silben sprechen',c:SC.schw,sym:sym('schw',70),
 ziel:['Ich kann Wörter in Silben schwingen.','Ich spreche beim Schreiben jede Silbe mit.'],zielMehr:['Ich kann lange Wörter in Silben zerlegen.'],
 impuls:{q:'Wie viele Silben hat das Wort?',fig:`<div class="silw hpf" style="font-size:130px">Tomate</div>`,sub:'Sprecht es langsam und schwingt mit dem Arm mit.'},
 info:[regel('schw','Schwinge das Wort in Silben.',`${silbenBild(['To','ma','te'],100)}${sowie(['Sprich das Wort langsam in Silben.','Schwinge bei jeder Silbe mit dem Arm einen Bogen.','Schreibe Silbe für Silbe – und sprich leise mit.'])}`),
  `<div class="merk"><span class="lbl">MERKE</span>Jede Silbe hat einen Selbstlaut: a, e, i, o, u – oder ä, ö, ü, au, ei, eu.<small>Wenn du beim Schreiben mitschwingst, vergisst du keinen Buchstaben.</small></div>`,
  {mehr:true,html:`<div class="prompt">Lange Wörter</div>${silbenBild(['Kin','der','gar','ten'],100)}<div class="sub" style="margin:0">Auch lange Wörter schreibst du Silbe für Silbe. Zusammengesetzte Wörter zerlegst du zuerst: Kinder + Garten.</div>`}],
 mit:[{q:'Wir schwingen gemeinsam.',fig:silbenBild(['Ba','na','ne'],90),steps:['Alle stehen auf.','Wir sprechen langsam: Ba – na – ne.','Bei jeder Silbe schwingt der Arm einen Bogen.','Wie viele Bögen? – 3 Silben.','Jetzt schreiben wir: Ba – na – ne. Jede Silbe leise mitsprechen.']}],
 ex:[
  {b:'Silbenbögen setzen',type:'silben',icon:'tap',n:6,gen:m=>take(W.silben[ST(m)].filter(x=>x.length>1),6).map(sil=>({sil}))},
  {b:'Wie viele Silben?',type:'choose',n:6,gen:m=>take(W.silben[ST(m)],6).map(sil=>{const n=sil.length,o=m?[2,3,4,5]:[1,2,3,4];return {type:'choose',q:'Wie viele Silben hat das Wort?',fig:`<div class="silw" style="font-size:120px">${sil.join('')}</div>`,opts:o.map(String),ok:o.indexOf(n),lob:`Richtig: ${sil.join(' – ')}`,tipp:'Schwingt noch einmal langsam mit dem Arm.'};})},
  {b:'Welcher Buchstabe fehlt?',type:'choose',n:6,gen:m=>take(W.fehlt[ST(m)],6).map(([f,l,alt])=>lueckeAufg(f,l,[...alt],`Richtig: ${fill(f,l)}`,'Schwingt das Wort und sprecht jeden Laut deutlich.'))},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Warum hilft Schwingen beim Schreiben?',satz:'Schwingen hilft, weil',beispiel:'ich jede Silbe deutlich höre. Dann vergesse ich keinen Buchstaben.',fig:sym('schw',150)},
    {frage:'Woran erkennst du eine Silbe?',satz:'In jeder Silbe',beispiel:'steckt ein Selbstlaut, zum Beispiel a, e, i, o oder u.',fig:silbenBild(['Ra','ke','te'],70)},
    {frage:'Warum schreibst du lange Wörter Silbe für Silbe?',satz:'Ich schreibe Silbe für Silbe, damit',beispiel:'ich nicht durcheinanderkomme und alle Silben aufschreibe.',fig:silbenBild(['Scho','ko','la','de'],60)}])},
  {b:'Silben-Hüpfen',type:'huepfen',icon:'stern',game:true,gen:m=>{const s={};s.neu=()=>{s.items=take(W.silben[ST(m)],10);};s.neu();return [s];}}]},

/* ===== 2 Verlängern ===== */
{t:'Verlängern',kurz:'d oder t? b oder p? g oder k?',c:SC.verl,sym:sym('verl',70),
 ziel:['Ich kann Nomen, Verben und Adjektive verlängern.','Ich weiß: Am Wortende hilft Verlängern bei d/t, b/p, g/k.'],zielMehr:['Ich kann zusammengesetzte Wörter zerlegen und verlängern.'],
 impuls:{q:'Hund oder Hunt?',fig:gap('der Hun_',130),sub:'Am Ende hört man ein t. Wie findest du heraus, was richtig ist?'},
 info:[regel('verl','Mach das Wort länger.',`<div class="vbsp"><div>der Hun<b class="lf">?</b></div><span class="pfeil">→</span><div>die Hun<b class="lf">d</b>e</div></div>${sowie(['Am Wortende hörst du nicht genau: d oder t? b oder p? g oder k?','Verlängere das Wort. Jetzt hörst du es deutlich.','Schreibe den Buchstaben, den du im langen Wort hörst.'])}`),
  `<div class="prompt">So verlängerst du</div><div class="tbl vtab">${[['Nomen','Mehrzahl bilden','der Zug → die Züge'],['Verben','die wir-Form bilden','er lebt → wir leben'],['Adjektive','vor ein Nomen stellen','wild → der wilde Hund']].map(([a,b,c])=>`<div style="--k:${SC.verl}"><h3>${a}</h3><p>${b}</p><p class="bsp">${c}</p></div>`).join('')}</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Am Wortende hört man oft t, p oder k.<small>Verlängere – dann hörst du, ob d, b oder g richtig ist.</small></div>`,
  {mehr:true,html:regel('verl','Zusammengesetzte Wörter: zerlegen, dann verlängern.',`<div class="vbsp" style="font-size:60px;gap:20px"><div>der Wal<b class="lf">?</b>weg</div><span class="pfeil">→</span><div>Wal<b class="lf">?</b> + Weg</div><span class="pfeil">→</span><div>die Wäl<b class="lf">d</b>er</div></div><div class="sub" style="margin:0">Auch bei -ig hilft Verlängern: mutig → die muti<b>g</b>e Frau.</div>`)}],
 mit:[{q:'Wir verlängern gemeinsam.',fig:gap('der Kor_',90),steps:['Ich höre am Ende: p.','Ist es ein Nomen? – Ja. Also bilde ich die Mehrzahl.','die Kör-be – jetzt höre ich ein b.','Also schreibe ich: der Korb.']},
  {q:'Und bei Verben?',fig:gap('er le_t',90),steps:['b oder p? Ich höre es nicht genau.','Ich bilde die wir-Form: wir le-ben.','Jetzt höre ich ein b.','Also schreibe ich: er lebt.']}],
 ex:[
  {b:'Nomen verlängern',type:'choose',n:6,gen:m=>take(W.nomen[ST(m)],6).map(([f,l,a])=>{const alt={d:'t',t:'d',b:'p',g:'k',k:'g'}[l];return lueckeAufg(f,l,[alt],`Richtig: ${fill(a,l)} → ${fill(f,l)}`,'Bilde die Mehrzahl und sprich sie deutlich.',`<div class="sub" style="margin:0">Verlängere: die …?</div>`);})},
  {b:'Verben verlängern',type:'choose',n:6,gen:m=>take(W.verben[ST(m)],6).map(([f,l,a])=>{const alt={b:'p',g:'k'}[l];return lueckeAufg(f,l,[alt],`Richtig: ${fill(a,l)} → ${fill(f,l)}`,'Bilde die wir-Form: wir …',`<div class="sub" style="margin:0">Verlängere: wir …?</div>`);})},
  {b:'Adjektive verlängern',type:'choose',n:6,gen:m=>take(W.adj[ST(m)],6).map(([f,l,a,alt2])=>{const alt=alt2||{d:'t',t:'d',b:'p',g:'k',k:'g'}[l];return lueckeAufg(f,l,[alt],`Richtig: ${fill(a,l)} → ${fill(f.replace(/^.* ist /,'').replace('.',''),l)}`,'Stell das Adjektiv vor ein Nomen: der …e …',`<div class="sub" style="margin:0">Verlängere: ${a.replace(/_.*$/,'…')}</div>`);}).map(x=>{x.fig=x.fig.replace('font-size:110px','font-size:84px');return x;})},
  {b:'Wie verlängerst du?',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Nomen, Verb oder Adjektiv? Wie verlängerst du?',cats:[{k:'n',n:'Nomen → Mehrzahl',c:'#b8730a'},{k:'v',n:'Verb → wir-Form',c:'#1f5fbf'},{k:'a',n:'Adjektiv → vor ein Nomen',c:'#2f9e4f'}],
    items:shuffle([].concat(take(W.nomen[ST(m)],3).map(([f,l])=>({t:fill(f,l).replace(/<[^>]+>/g,''),k:'n'})),take(W.verben[ST(m)],3).map(([f,l])=>({t:fill(f,l).replace(/<[^>]+>/g,''),k:'v'})),take(W.adj[ST(m)],3).map(([f,l])=>({t:fill(f,l).replace(/<[^>]+>/g,'').replace(/^.* ist /,'').replace('.',''),k:'a'})))).map(x=>({...x,h:'Nomen haben einen Artikel, Verben ein er/sie davor, Adjektive sagen, wie etwas ist.'}))}]},
  {b:'Zusammengesetzte Wörter',type:'choose',n:6,mehr:true,gen:m=>take(W.zus,6).map(([f,l,a])=>{const alt={d:'t',t:'d',b:'p',g:'k',k:'g'}[l];return lueckeAufg(f,l,[alt],`Richtig: ${fill(a,l)} → ${fill(f,l)}`,'Zerlege das Wort und verlängere den ersten Teil.',`<div class="sub" style="margin:0">Zerlege und verlängere den ersten Teil.</div>`);}).map(x=>{x.fig=x.fig.replace('font-size:110px','font-size:92px');return x;})},
  {b:'Verlängern-Blitz',type:'rufblitz',icon:'stern',game:true,txt:'Spiel · mit Einstellungen',gen:m=>[{id:'verl',titel:'Verlängern-Blitz',frage:'Verlängert das Wort und ruft es laut, wenn 📣 leuchtet!',
    arten:[{k:'n',n:'Nomen',std:1,pool:i=>W.nomen[i].map(([f,l,a])=>({f,l,a}))},{k:'v',n:'Verben',std:1,pool:i=>W.verben[i].map(([f,l,a])=>({f,l,a}))},{k:'a',n:'Adjektive',std:1,pool:i=>W.adj[i].map(([f,l,a,alt2])=>({f:a.replace(/_e /,'_ ').replace(/^(der|die|das) (\S+?)_ .*$/,'$2_'),l,a,paar:alt2?`${l} oder ${alt2}`:''}))},
      {k:'z',n:'Zusammengesetzte Nomen',mehr:1,pool:i=>W.zus.map(([f,l,a])=>({f,l,a}))},{k:'e',n:'Eigene Wörter'}],
    eigen:eigenVerl,beispiel:'der Hund – die Hunde\ner lebt – wir leben\nwild – der wilde Hund',hilfe:'Kurzes Wort, dann das verlängerte Wort, z. B. „der Hund – die Hunde“. Den schwierigen Buchstaben erkennt das Programm selbst.'}]}]},

/* ===== 3 Ableiten ===== */
{t:'Ableiten',kurz:'ä oder e? äu oder eu?',c:SC.abl,sym:sym('abl',70),
 ziel:['Ich kann ein verwandtes Wort mit a oder au finden.','Ich weiß: ä kommt von a, äu kommt von au.'],zielMehr:['Ich kann auch bei Verben und Adjektiven ableiten.'],
 impuls:{q:'Beume oder Bäume?',fig:gap('die B_me',130),sub:'Man hört „oi“. Welches Wort hilft dir?'},
 info:[regel('abl','Suche ein verwandtes Wort.',`<div class="vbsp"><div>die B<b class="lf">äu</b>me</div><span class="pfeil">←</span><div>der B<b class="lf">au</b>m</div></div>${sowie(['Du hörst ä wie e – oder äu wie eu.','Suche ein verwandtes Wort mit a oder au.','Gibt es eins? Dann schreibst du ä oder äu.','Gibt es keins? Dann schreibst du meistens e oder eu.'])}`),
  `<div class="merk"><span class="lbl">MERKE</span>ä kommt von a – äu kommt von au.<small>die Hände – die Hand · die Mäuse – die Maus</small></div>`,
  {mehr:true,html:regel('abl','Auch Verben und Adjektive kann man ableiten.',`<div class="tbl vtab">${[['er fährt','fahren'],['kälter','kalt'],['der Käufer','kaufen']].map(([a,b])=>`<div style="--k:${SC.abl}"><h3>${a}</h3><p class="bsp">von: ${b}</p></div>`).join('')}</div>`)}],
 mit:[{q:'Wir leiten gemeinsam ab.',fig:gap('die Gl_ser',90),steps:['Ich höre: e oder ä?','Gibt es ein verwandtes Wort mit a? – das Glas!','Also schreibe ich ä: die Gläser.']},
  {q:'Und hier?',fig:gap('die F_lder',90),steps:['Ich höre: e oder ä?','Gibt es ein verwandtes Wort mit a? – das Feld … nein, kein a.','Also schreibe ich e: die Felder.']}],
 ex:[
  {b:'e oder ä?',type:'choose',n:6,gen:m=>take(W.ae[ST(m)],6).map(([f,l,v])=>{const gross=/^[ÄE]$/.test(l),o=gross?['E','Ä']:['e','ä'];return {type:'choose',q:'e oder ä?',fig:gap(f),opts:o,ok:o.indexOf(l),lob:v?`Richtig: ${fill(f,l)} – von ${v}`:`Richtig: ${fill(f,l)} – kein verwandtes Wort mit a`,tipp:'Suche ein verwandtes Wort mit a.'};})},
  {b:'eu oder äu?',type:'choose',n:6,gen:m=>take(W.aeu[ST(m)],6).map(([f,l,v])=>{const gross=/^[ÄE]/.test(l),o=gross?['Eu','Äu']:['eu','äu'];return {type:'choose',q:'eu oder äu?',fig:gap(f),opts:o,ok:o.indexOf(l),lob:v?`Richtig: ${fill(f,l)} – von ${v}`:`Richtig: ${fill(f,l)} – kein verwandtes Wort mit au`,tipp:'Suche ein verwandtes Wort mit au.'};})},
  {b:'Verwandte Wörter finden',type:'zuord',icon:'sort',txt:'Wortkarten zuordnen',gen:m=>{const P=take(W.paare[ST(m)],4);return [{q:'Welches Wort ist verwandt? Schiebe die Karten.',ziele:P.map(([a],i)=>({k:'p'+i,txt:a})),karten:P.map(([a,b],i)=>({t:b,k:'p'+i})),lob:'Richtig – die Wörter sind verwandt!'}];}},
  {b:'Warum ist das so?',type:'sprechen',icon:'mit',txt:'Erklären mit Satzanfängen',gen:m=>shuffle([
    {frage:'Warum schreibt man „Bäume“ mit äu?',satz:'Man schreibt Bäume mit äu, weil',beispiel:'es von „der Baum“ kommt.',fig:sym('abl',150)},
    {frage:'Warum schreibt man „Felder“ mit e?',satz:'Man schreibt Felder mit e, weil',beispiel:'es kein verwandtes Wort mit a gibt.',fig:gap('die F_lder',70)},
    {frage:'Wie findest du heraus, ob ein Wort mit ä geschrieben wird?',satz:'Ich suche',beispiel:'ein verwandtes Wort mit a. Wenn es eins gibt, schreibe ich ä.',fig:EMO('🔎',150)}])},
  {b:'Ableiten-Blitz',type:'rufblitz',icon:'stern',game:true,txt:'Spiel · mit Einstellungen',gen:m=>[{id:'abl',titel:'Ableiten-Blitz',frage:'Ruft das verwandte Wort mit a oder au, wenn 📣 leuchtet!',
    arten:[{k:'ae',n:'ä von a',std:1,pool:i=>W.ae[i].filter(x=>x[2]).map(([f,l,v])=>({f,l,a:v}))},{k:'aeu',n:'äu von au',std:1,pool:i=>W.aeu[i].filter(x=>x[2]).map(([f,l,v])=>({f,l,a:v}))},{k:'e',n:'Eigene Wörter'}],
    eigen:eigenAbl,beispiel:'die Bäume – der Baum\ndie Hände – die Hand\nkälter – kalt',hilfe:'Wort mit ä oder äu, dann das verwandte Wort, z. B. „die Bäume – der Baum“.'}]}]},

/* ===== 4 Kurzer Selbstlaut ===== */
{t:'Kurzer Selbstlaut',kurz:'kurz oder lang?',c:SC.kurz,sym:sym('kurz',70),
 ziel:['Ich kann hören, ob ein Selbstlaut kurz oder lang ist.','Ich weiß: Nach einem kurzen Selbstlaut kommen oft zwei Mitlaute.'],zielMehr:['Ich kenne ck, tz und ss nach kurzem Selbstlaut.'],
 impuls:{q:'Sonne oder Sone?',fig:gap('die So_e',130),sub:'Sprecht das Wort: Ist das o kurz oder lang?'},
 info:[regel('kurz','Hör genau: kurz oder lang?',`<div class="vbsp">${markWort('So.nne',96)}<span class="emo">·</span>${markWort('Ro-se',96)}</div>${sowie(['Sprich das Wort deutlich.','Kurzer Selbstlaut: Punkt darunter. Langer Selbstlaut: Strich darunter.','Nach einem kurzen Selbstlaut hörst du oft nur einen Mitlaut – dann schreibst du ihn doppelt.'])}`),
  `<div class="prompt">Beim Schwingen hörst du es</div>${silbenBild(['Son','ne'],110)}<div class="sub" style="margin:0">Das n gehört zu beiden Silben: Son – ne. Darum schreibst du nn.</div>`,
  `<div class="merk"><span class="lbl">MERKE</span>Kurzer Selbstlaut – oft zwei Mitlaute.<small>So·nne, Ba·ll, Be·tt · aber: Ro–se, Na–me, Hu–t</small></div>`,
  {mehr:true,html:`<div class="merk"><span class="lbl">KLASSE 3–4</span>Statt kk schreibt man ck, statt zz schreibt man tz.<small>De·cke, Ka·tze · nach l, n, r: nie ck, nie tz (Wolke, Bank, Kerze)<br>ss nach kurzem Selbstlaut (Flu·ss), ß nach langem (Fu–ß)</small></div>`}],
 mit:[{q:'Wir hören gemeinsam.',fig:gap('die Ka_e',90),steps:['Sprecht das Wort: Kanne.','Ist das a kurz oder lang? – kurz (Punkt).','Schwingt: Kan – ne. Das n hört man in beiden Silben.','Also schreiben wir nn: die Kanne.']}],
 ex:[
  {b:'Kurz oder lang?',type:'sort',icon:'sort',txt:'Sortieren · Lehrkraft spricht vor',gen:m=>[{q:'Sprecht das Wort. Ist der Selbstlaut kurz oder lang?',cats:[{k:'k',n:'kurz •',c:SC.kurz},{k:'l',n:'lang –',c:'#b8730a'}],items:take(W.hoer[ST(m)],10).map(([t,k])=>({t,k,h:'Sprich das Wort noch einmal ganz langsam.'}))}]},
  {b:'Ein oder zwei Mitlaute?',type:'choose',n:6,gen:m=>take(W.doppel[ST(m)],6).map(([f,l,alt,mk])=>lueckeAufg(f,l,[alt],`Richtig: ${fill(f,l)} – ${/\./.test(mk)?'kurzer Selbstlaut':'langer Selbstlaut'}`,'Ist der Selbstlaut kurz oder lang?','','Ein oder zwei Mitlaute?'))},
  {b:'ck oder k? tz oder z?',type:'choose',n:6,mehr:true,gen:m=>take(W.cktz,6).map(([f,l,alt])=>lueckeAufg(f,l,[alt],`Richtig: ${fill(f,l)}`,'Kurzer Selbstlaut? Dann ck oder tz. Nach l, n, r und nach langem Selbstlaut: k oder z.','',l.length>1?`${l} oder ${alt}?`:`${alt} oder ${l}?`))},
  {b:'ss oder ß?',type:'choose',n:6,mehr:true,gen:m=>take(W.sz,6).map(([f,l,alt])=>lueckeAufg(f,l,[alt],`Richtig: ${fill(f,l)} – ${l==='ss'?'kurzer':'langer'} Selbstlaut`,'Kurz: ss · lang: ß','','ss oder ß?'))},
  {b:'Kurz-oder-lang-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={k:{n:'kurz',c:SC.kurz,emo:'👇',bew:'schnell in die Hocke'},l:{n:'lang',c:'#b8730a',emo:'☝️',bew:'ganz lang strecken'}};
    const s={L,frage:'Sprecht das Wort: kurz oder lang? Macht die Bewegung!',items:[]};s.neu=()=>{const P=W.hoer[ST(m)];s.items=ohneDoppel(['k','l'],10).map(k=>({k,fig:`<b style="font-size:96px">${pick(P.filter(x=>x[1]===k))[0]}</b>`}));};s.neu();return [s];}}]},

/* ===== 5 Merkwörter ===== */
{t:'Merkwörter',kurz:'Das muss ich mir merken',c:SC.merk,sym:sym('merk',70),
 ziel:['Ich weiß: Merkwörter kann ich nicht hören – ich muss sie mir merken.','Ich übe Merkwörter: anschauen, abdecken, schreiben, vergleichen.'],zielMehr:['Ich kenne Merkwörter mit chs, ai und Wörter aus anderen Sprachen.'],
 impuls:{q:'Fogel oder Vogel?',fig:gap('der _ogel',130),sub:'Kannst du es hören? Kannst du es verlängern oder ableiten?'},
 info:[regel('merk','Manche Wörter muss man sich merken.',`<div class="vbsp"><div><b class="lf">V</b>ogel</div><div>U<b class="lf">h</b>r</div><div>B<b class="lf">oo</b>t</div></div>${sowie(['Schau dir das Wort genau an. Wo ist die Merkstelle?','Markiere die Merkstelle.','Decke das Wort ab und schreibe es auf.','Vergleiche Buchstabe für Buchstabe.'])}`),
  `<div class="prompt">Typische Merkwörter</div><div class="tbl vtab">${[['V / v','Vogel, Vater, vier, von'],['h','Uhr, Kuh, Zahn, Stuhl'],['aa · ee · oo','Haar, Meer, Boot, Zoo']].map(([a,b])=>`<div style="--k:${SC.merk}"><h3>${a}</h3><p class="bsp">${b}</p></div>`).join('')}</div>`,
  {mehr:true,html:`<div class="prompt">Klasse 3–4: noch mehr Merkwörter</div><div class="tbl vtab">${[['chs · x','Fuchs, sechs, Hexe, Taxi'],['ai','Mai, Kaiser, Hai'],['aus anderen Sprachen','Computer, Pizza, Clown']].map(([a,b])=>`<div style="--k:${SC.merk}"><h3>${a}</h3><p class="bsp">${b}</p></div>`).join('')}</div>`}],
 mit:[{q:'Wir üben ein Merkwort: Vogel',fig:`<div class="lw" style="font-size:100px"><b class="mkw">V</b>ogel</div>`,steps:['Anschauen: Vogel.','Merkstelle: Das V klingt wie f.','Abdecken – und aufschreiben.','Aufdecken und vergleichen: Stimmt jeder Buchstabe?']}],
 ex:[
  {b:'Welches Wort ist richtig?',type:'choose',n:6,gen:m=>take(W.merk[ST(m)],6).map(([r,...f])=>{const o=shuffle([r,...f.map(x=>x.trim())]);return {type:'choose',q:'Welches Wort ist richtig geschrieben?',opts:o,ok:o.indexOf(r),lob:`Richtig: ${r}`,tipp:'Schau genau: Wo ist die Merkstelle?'};})},
  {b:'Merkwörter sortieren',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>{const G=W.merkGr[ST(m)];return [{q:'Wo ist die Merkstelle?',cats:G.map((g,i)=>({k:g.k,n:g.n,c:['#c2407e','#7b4fc4','#1f5fbf'][i]})),items:shuffle(G.flatMap(g=>take(g.w,3).map(t=>({t,k:g.k,h:'Schau, welcher Buchstabe besonders ist.'}))))}];}},
  {b:'Merkwort-Blitz',type:'merkblitz',icon:'uhr',txt:'Anschauen – abdecken – schreiben',gen:m=>{const s={};s.neu=()=>{s.items=take(W.merkBlitz[ST(m)],8);};s.neu();return [s];}}]},

/* ===== 6 Großschreibung ===== */
{t:'Großschreibung',kurz:'Nomen und Satzanfang groß',c:SC.gross,sym:sym('gross',70),
 ziel:['Ich kann Nomen mit der Artikelprobe finden.','Ich schreibe Nomen, Namen und Satzanfänge groß.'],zielMehr:['Ich erkenne Nomen an -ung, -heit, -keit, -nis und -schaft.'],
 impuls:{q:'der hund oder der Hund?',fig:`<div class="lw" style="font-size:120px">der <span class="lk"></span>und</div>`,sub:'Woran erkennst du, dass ein Wort groß geschrieben wird?'},
 info:[regel('gross','Nomen schreibt man groß.',`<div class="vbsp"><div><b class="lf">der</b> Hund</div><div><b class="lf">die</b> Blume</div><div><b class="lf">das</b> Haus</div></div>${sowie(['Artikelprobe: Passt der, die oder das davor? Dann ist es ein Nomen.','Nomen schreibst du groß.','Auch Namen und der Anfang eines Satzes werden groß geschrieben.'])}`),
  `<div class="merk"><span class="lbl">MERKE</span>Groß schreibe ich:<small>Nomen (der Hund) · Namen (Lea) · den Satzanfang (Heute regnet es.)</small></div>`,
  {mehr:true,html:regel('gross','Diese Endungen zeigen ein Nomen.',`<div class="tbl vtab">${[['-ung','die Zeitung'],['-heit','die Freiheit'],['-keit','die Freundlichkeit'],['-nis','das Ergebnis'],['-schaft','die Freundschaft']].map(([a,b])=>`<div style="--k:${SC.gross};min-width:220px"><h3>${a}</h3><p class="bsp">${b}</p></div>`).join('')}</div>`)}],
 mit:[{q:'Wir machen die Artikelprobe.',fig:`<div class="lw" style="font-size:80px">hund · laufen · rot</div>`,steps:['der hund? – Ja, „der Hund“ passt. Nomen: groß!','der laufen? – Nein, das passt nicht. Klein.','das rot? – Nein. Klein.','Also: der Hund – laufen – rot.']}],
 ex:[
  {b:'Finde die Nomen',type:'tap',icon:'tap',n:5,txt:'5 Sätze · Nomen antippen',gen:m=>take(W.satz[ST(m)],5).map(ws=>({type:'tap',q:'Tippe die Nomen an – sie werden groß.',klein:true,toks:ws.map((w,i)=>{const p=/[.!?]$/.test(w)?w.slice(-1):'',b=p?w.slice(0,-1):w,low=b.toLowerCase();return {w:i===0?b:low.charAt(0).toUpperCase()+low.slice(1),k:p,hit:i>0&&W.nomenSet.includes(low)};}),lob:'Richtig – alle Nomen sind groß!'}))},
  {b:'Groß oder klein?',type:'choose',n:6,gen:m=>take(W.gk[ST(m)],6).map(([f,l,alt])=>{const o=shuffle([l,alt]);return {type:'choose',q:'Groß oder klein?',fig:gap(f,84),opts:o,ok:o.indexOf(l),lob:`Richtig: ${fill(f,l)}`,tipp:'Mach die Artikelprobe: Passt der, die oder das davor?'};})},
  {b:'Artikelprobe',type:'sort',icon:'sort',txt:'Sortieren · immer neu',gen:m=>[{q:'Passt der, die oder das davor?',cats:[{k:'n',n:'Nomen – groß',c:SC.gross},{k:'x',n:'kein Nomen – klein',c:'#56657a'}],items:take(W.artikel[ST(m)],10).map(([t,k])=>({t,k,h:'Sag der, die oder das davor. Klingt das richtig?'}))}]},
  {b:'Groß-oder-klein-Blitz',type:'bblitz',icon:'stern',game:true,gen:m=>{const L={n:{n:'Nomen – groß',c:SC.gross,emo:'🙆',bew:'aufstehen und groß machen'},x:{n:'klein',c:'#56657a',emo:'🧎',bew:'klein machen'}};
    const s={L,frage:'Nomen? Dann macht euch groß!',items:[]};s.neu=()=>{const P=W.artikel[ST(m)];s.items=ohneDoppel(['n','x'],10).map(k=>({k,fig:`<b style="font-size:96px;letter-spacing:.04em">${pick(P.filter(x=>x[1]===k))[0].toUpperCase()}</b>`}));};s.neu();return [s];}}]},

/* ===== 7 Welche Strategie hilft? ===== */
{t:'Welche Strategie hilft?',kurz:'Alle Strategien gemischt',c:SC.mix,sym:`<span class="emo">🔎</span>`,
 ziel:['Ich kann die passende Strategie auswählen.'],
 impuls:{q:'Welcher Detektiv hilft dir?',fig:`<div class="symreihe">${Object.keys(SN).map(k=>sym(k,110)).join('')}</div>`,sub:'Schau dir die Lücke genau an.'},
 info:[`<div class="prompt">Die Strategien im Überblick</div><div class="uebers">${[['schw','Ich höre nicht alle Buchstaben.','Schwinge in Silben.'],['verl','d/t, b/p oder g/k am Ende?','Mach das Wort länger.'],['abl','ä oder e? äu oder eu?','Suche ein verwandtes Wort.'],['kurz','Einer oder zwei Mitlaute?','Hör: kurz oder lang?'],['merk','Kann ich nicht hören.','Präg dir das Wort ein.'],['gross','Groß oder klein?','Mach die Artikelprobe.']].map(([k,a,b])=>`<div style="--k:${SC[k]}">${sym(k,64)}<p><b>${SN[k]}</b>${a}<br><i>${b}</i></p></div>`).join('')}</div>`],
 ex:[
  {b:'Welche Strategie hilft?',type:'choose',n:8,gen:m=>take(W.mix[ST(m)],8).map(it=>{const ks=Object.keys(SN);return {type:'choose',q:'Welche Strategie hilft hier?',fig:gap(it.w,it.w.length>16?76:100),opts:ks.map(k=>`<span class="sopt">${sym(k,46)}${SN[k]}</span>`),ok:ks.indexOf(it.s),lob:`Richtig: ${fill(it.w,it.l)} – ${it.why}`,tipp:'Schau genau: Wo ist die Lücke? Am Ende, in der Mitte, am Anfang?'};})},
  {b:'Strategie-Detektive',type:'detektive',icon:'stern',game:true,gen:m=>{const s={};s.neu=()=>{s.items=take(W.mix[ST(m)],12);};s.neu();return [s];}}]}
];
const PR={titel:'Rechtschreib-Strategien',untertitel:'Deutsch · Klasse 1–4 · FRESCH',farbe:'#5a4bb0',key:'fresch',wahl:[],wahlText:'Wörter für:',
 stufen:['Klasse 1–2','Klasse 3–4'],mehrTag:'📗 Klasse 3–4',mehrKurz:'Kl. 3–4',
 mehrHinweis:'Der Schalter tauscht die Wörter in allen Übungen. „Klasse 3–4“ zeigt außerdem Zusatzseiten und -übungen.',themen:FTHEMEN};
