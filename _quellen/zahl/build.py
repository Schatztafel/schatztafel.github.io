import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/zahl/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/zahl/zahlenstrahl.html','w').write(t)
open('/home/claude/zahl/test_zahl.html','w').write(t.replace("chipsBauen();ausBauen();chipsMalen();tafel();woNeu();\n}","chipsBauen();ausBauen();chipsMalen();tafel();woNeu();\nwindow.__z={get S(){return S},ansicht,zufZahl,fmt,get deck(){return deck},get phase(){return phase},get tPf(){return tPf},get wZiel(){return wZiel},get wTipp(){return wTipp},get wA(){return wA},xVon,set:o=>{Object.assign(S,o);save();allesNeu();}};\n}"))
open('/tmp/zahl.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
