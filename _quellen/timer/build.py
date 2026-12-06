import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/timer/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/timer/timer.html','w').write(t)
open('/home/claude/timer/test.html','w').write(t.replace("zeichneZeit();zeichnePhase();passe();\n}","zeichneZeit();zeichnePhase();\nwindow.__t={get S(){return S},get rest(){return rest},get laeuft(){return laeuft},get abIdx(){return abIdx},kurz:s=>{dauer=s;rest=s;zeichneZeit();},ablaufKurz:()=>{S.ablauf=S.ablauf.map(a=>({p:a.p,m:a.m/60}));}};\n}"))
open('/tmp/tim.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
