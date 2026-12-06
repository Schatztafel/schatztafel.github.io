import re
g=open('/home/claude/geld/orig.html').read()
faces='\n'.join(re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",g))
bank=re.search(r"const BANK=(\[.*?\n\]);",open('/home/claude/satz/template.html').read(),re.S).group(1)
t=open('/home/claude/praesi/template.html').read()
for name,titel in [('satzarten','Satzarten'),('wortarten','Wortarten')]:
    c=open(f'/home/claude/praesi/{name}.js').read().replace('/*BANK*/',bank)
    out=t.replace('/*FONTS*/',faces).replace('/*TITEL*/',titel).replace('/*CONTENT*/',c)
    open(f'/home/claude/praesi/{name}.html','w').write(out.replace('/*HOOK*/',''))
    open(f'/home/claude/praesi/test_{name}.html','w').write(out.replace('/*HOOK*/','window.__p={PR,T,gewaehlt,showThema,openPop,get SET(){return SET},get WAHL(){return WAHL},setWahl:w=>{WAHL=w;saveWahl();}};'))
    open(f'/tmp/{name}.js','w').write(re.search(r'<script>(.*)</script>',out,re.S).group(1).replace('/*HOOK*/',''))
print('ok')
