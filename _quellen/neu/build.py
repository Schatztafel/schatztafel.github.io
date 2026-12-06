import re,sys,base64
g=open('/home/claude/geld/orig.html').read()
faces='\n'.join(re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",g))
css=open('/home/claude/neu/common.css').read();js=open('/home/claude/neu/common.js').read()
def sas():
    out=[]
    for fam,f in [('PWSAS','/tmp/fonts/fontsource-playwrite-de-sas-5.3.0/package/files/playwrite-de-sas-latin-300-normal.woff2')]:
        out.append("@font-face{font-family:%s;src:url(data:font/woff2;base64,%s) format('woff2')}"%(fam,base64.b64encode(open(f,'rb').read()).decode()))
    return "/* Playwrite DE SAS – Copyright 2023 The Playwrite Project Authors (https://github.com/TypeTogether/Playwrite), SIL Open Font License 1.1 (https://openfontlicense.org) */\n"+'\n'.join(out)
names=sys.argv[1:] or ['ziffern']
for n in names:
    t=open(f'/home/claude/neu/{n}.html').read()
    extra=open(f'/home/claude/neu/{n}.data.js').read() if __import__('os').path.exists(f'/home/claude/neu/{n}.data.js') else ''
    t=t.replace('/*DATA*/',extra).replace('/*WL*/',open('/tmp/wl.json').read().replace(',"F",',',"F",') and __import__('json').dumps([w[0] for w in __import__('json').load(open('/tmp/wl.json'))],ensure_ascii=False)).replace('/*FONTS*/',faces+('\n'+sas() if '/*SAS*/' in t else '')).replace('/*SAS*/','').replace('/*COMMON_CSS*/',css).replace('/*UEBUNG_CSS*/',open('/home/claude/neu/uebung.css').read()).replace('/*UEBUNG_JS*/',open('/home/claude/neu/uebung.js').read()).replace('/*COMMON_JS*/',js).replace('/*DATA*/',extra)
    open(f'/home/claude/neu/out/{n}.html','w').write(t.replace('/*HOOK*/',''))
    open(f'/home/claude/neu/out/test_{n}.html','w').write(t.replace('/*HOOK*/','window.__t={get S(){return typeof S!=="undefined"?S:null}};'))
    open(f'/tmp/{n}.js','w').write('\n'.join(re.findall(r'<script>(.*?)</script>',t,re.S)).replace('/*HOOK*/',''))
    print('ok',n)
