import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/schuettel/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/schuettel/schuettelbox.html','w').write(t)
open('/home/claude/schuettel/test.html','w').write(t.replace("chipsBauen();setN(S.n);malen();\n}","chipsBauen();setN(S.n);malen();\nwindow.__b={get S(){return S},get l(){return l},get r(){return r},get gefunden(){return [...gefunden]},get deck(){return deck},get phase(){return phase},set:o=>{Object.assign(S,o);save();malen();}};\n}"))
open('/tmp/sb.js','w').write(re.search(r'<script>(.*)</script>',t,re.S).group(1))
