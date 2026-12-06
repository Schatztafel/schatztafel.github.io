import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/stw/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/stw/stellenwerttafel.html','w').write(t)
open('/home/claude/stw/test.html','w').write(t.replace("chipsBauen();tA=Array(anzSt()).fill(0);malen();gNeu();\n}","chipsBauen();tA=Array(anzSt()).fill(0);malen();gNeu();\nwindow.__s={get S(){return S},zufall,zahlwort,ziffern,wert,get tA(){return tA},get gA(){return gA},get gZiel(){return gZiel},get deck(){return deck},get phase(){return phase},set:o=>{Object.assign(S,o);save();malen();}};\n}"))
open('/tmp/stw.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
