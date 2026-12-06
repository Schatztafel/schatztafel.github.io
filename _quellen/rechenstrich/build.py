import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/rechenstrich/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/rechenstrich/rechenstrich.html','w').write(t)
open('/home/claude/rechenstrich/test.html','w').write(t.replace("bauen();malen();sprKnoepfe();neu();\n}","bauen();malen();sprKnoepfe();neu();\nwindow.__r={get S(){return S},get A(){return A},get P(){return P},zufall,spruenge,neu,set:o=>{Object.assign(S,o);save();malen();}};\n}"))
open('/tmp/rs.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
