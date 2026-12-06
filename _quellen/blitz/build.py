"""Baut Blitzlesen und Blitzrechnen aus template.html (gleiche Vorlage, MODE lesen/rechnen)."""
t=open('/home/claude/blitz/template.html').read()
for m,ti in [('lesen','Blitzlesen'),('rechnen','Blitzrechnen')]:
    o=t.replace('__TITLE__',ti).replace('__MODE__',m)
    open(f'/home/claude/blitz/blitz{m}.html','w').write(o)
    open(f'/home/claude/blitz/test_blitz{m}.html','w').write(o.replace("buildOpts();paint();","buildOpts();paint();window.__b={get S(){return S},get deck(){return deck},set deck(d){deck=d},get phase(){return phase},rechenweg,show,start,loesung,get pos(){return pos},set pos(v){pos=v}};",1))
    print('ok',m)
import re
for m in ['lesen','rechnen']:
    open(f'/tmp/blitz{m}.js','w').write(re.search(r'<script>(.*)</script>',open(f'/home/claude/blitz/blitz{m}.html').read(),re.S).group(1))
