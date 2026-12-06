import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/uhr/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/uhr/uhr.html','w').write(t)
open('/home/claude/uhr/test_uhr.html','w').write(t.replace("chipsBauen();alleUhren();uTafel.stelle(S.t,true);neueAufgabe();malen();\n}","chipsBauen();alleUhren();uTafel.stelle(S.t,true);neueAufgabe();malen();\nwindow.__u={get S(){return S},sprech,digital,zufall,uTafel,uStellen,uLesen,get ziel(){return ziel},get deck(){return deck},get phase(){return phase},set:o=>{Object.assign(S,o);save();}};\n}"))
open('/tmp/uhr.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
