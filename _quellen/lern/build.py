import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
assert len(faces)==2
t=open('/home/claude/lern/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/lern/lernwoerter.html','w').write(t)
open('/home/claude/lern/test_lern.html','w').write(t.replace("buildOpts();baueListen();paint();\n}","buildOpts();baueListen();paint();\nwindow.__l={get S(){return S},pool,parseListe,wortHTML,set:o=>Object.assign(S,o),get deck(){return deck},get phase(){return phase}};\n}"))
open('/tmp/lern.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
