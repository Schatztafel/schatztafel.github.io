import re
g=open('/home/claude/geld/orig.html').read()
faces='\n'.join(re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",g))
t=open('/home/claude/su/template.html').read()
for name,titel in [('zaehne','Zähne'),('fresch','Rechtschreib-Strategien'),('merk','Merkwörter'),('endungen','Nomen mit Endungen'),('einladung','Einladung'),('bildfolge','Bildfolge')]:
    c=open(f'/home/claude/su/{name}.js').read()
    import os
    if os.path.exists(f'/home/claude/su/{name}_kacheln.js'):c=c.replace('/*KACHELN*/',open(f'/home/claude/su/{name}_kacheln.js').read())
    c=c.replace('/*BASIS*/',open('/home/claude/su/deutsch_basis.js').read())
    out=t.replace('/*FONTS*/',faces).replace('/*TITEL*/',titel).replace('/*CONTENT*/',c)
    open(f'/home/claude/su/{name}.html','w').write(out.replace('/*HOOK*/',''))
    open(f'/home/claude/su/test_{name}.html','w').write(out.replace('/*HOOK*/','window.__p={PR,T,showThema,openPop,showMenu,get SET(){return SET},setMehr};'))
    open(f'/tmp/{name}.js','w').write(re.search(r'<script>(.*)</script>',out,re.S).group(1).replace('/*HOOK*/',''))
print('ok')
