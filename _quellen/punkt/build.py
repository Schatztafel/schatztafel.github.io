import re
s=open('/home/claude/geld/orig.html').read()
faces=re.findall(r"@font-face\{font-family:AndikaL;src:url\(data:font/ttf;base64,[A-Za-z0-9+/=]+\) format\('truetype'\);font-weight:\d+\}",s)
t=open('/home/claude/punkt/template.html').read().replace('/*FONTS*/','\n'.join(faces))
open('/home/claude/punkt/punktfeld-blitz.html','w').write(t)
open('/home/claude/punkt/test.html','w').write(t.replace("bauen();malen();\n}","bauen();malen();\nwindow.__p={get S(){return S},get WK(){return WK},deckBauen,get deck(){return deck},get phase(){return phase},setDeck(d){deck=d;pos=0;paused=false;$('setup').hidden=true;$('play').hidden=false;zeige();},loesung};\n}"))
