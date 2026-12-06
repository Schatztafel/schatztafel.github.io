import re,json
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
w=json.load(open('/home/claude/silben_woerter.json'))
t=open('/home/claude/silben/template.html').read().replace('/*FONTS*/','\n'.join(faces)).replace('/*WOERTER*/[]',json.dumps(w,ensure_ascii=False,separators=(',',':')))
open('/home/claude/silben/silben-blitz.html','w').write(t)
open('/home/claude/silben/test.html','w').write(t.replace("bauen();malen();if(S.tab==='teppich')teppichNeu();\n}","bauen();malen();if(S.tab==='teppich')teppichNeu();\nwindow.__s={get S(){return S},vorrat,karten,grapheme,get deck(){return deck},get phase(){return phase},get tep(){return tep},set:o=>{Object.assign(S,o);save();malen();}};\n}"))
open('/tmp/sil.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
