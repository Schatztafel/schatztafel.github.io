import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/mengen/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/mengen/mengen-blitz.html','w').write(t)
open('/home/claude/mengen/test.html','w').write(t.replace("bauen();malen();\n}","bauen();malen();\nwindow.__m={get S(){return S},deckBauen,zeichne,zerlegung,karte,get deck(){return deck},get phase(){return phase},set:o=>{Object.assign(S,o);save();malen();}};\n}"))
open('/tmp/mb.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
