import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/satz/template.html').read()
for k,c in {'schw':'#7b4fc4','verl':'#d4880f','abl':'#1f8f84','merk':'#c2407e'}.items():t=t.replace(f'"var(--{k})"',f'"{c}"')
t=t.replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/satz/satz.html','w').write(t)
open('/home/claude/satz/test_satz.html','w').write(t.replace("buildSet();neuerSatz();\n}","buildSet();neuerSatz();\nwindow.__s={get S(){return S},get SATZ(){return SATZ},neuerSatz,satzText,vorschlag,set:o=>{Object.assign(S,o);}};\n}"))
open('/tmp/satz.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
