import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/spiele/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/spiele/pausenspiele.html','w').write(t)
open('/home/claude/spiele/test.html','w').write(t.replace("route();\n}","route();\nwindow.__g={get blasen(){return blasen},get geplatzt(){return geplatzt},get V(){return V},setze,pcZug,vNeu,get fische(){return fische},get futter(){return futter},get liedPos(){return liedPos},get lied(){return lied},M};\n}"))
open('/tmp/sp.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
